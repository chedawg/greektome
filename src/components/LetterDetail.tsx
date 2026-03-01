import { useState, useRef, useCallback } from "react";
import { type GreekLetter, getDomainColor } from "@/data/greekLetters";

interface DomainTagProps {
  tag: string;
}

export function DomainTag({ tag }: DomainTagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-foreground/90 ${getDomainColor(tag)} bg-opacity-20`}
    >
      {tag}
    </span>
  );
}

interface FormulaBlockProps {
  formula: string;
}

export function FormulaBlock({ formula }: FormulaBlockProps) {
  return (
    <div className="bg-formula rounded-md px-3 py-2 font-glyph text-sm">
      {formula}
    </div>
  );
}

interface AudioButtonProps {
  letter: GreekLetter;
}

export function AudioButton({ letter }: AudioButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handlePlay = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/elevenlabs-tts`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({ text: letter.audioText }),
        }
      );

      if (!response.ok) {
        const errData = await response.json().catch(() => null);
        throw new Error(errData?.error || `Request failed (${response.status})`);
      }

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);

      // Clean up previous audio
      if (audioRef.current) {
        audioRef.current.pause();
        URL.revokeObjectURL(audioRef.current.src);
      }

      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      audio.onended = () => URL.revokeObjectURL(audioUrl);
      await audio.play();
    } catch (err) {
      console.error("TTS playback error:", err);
      setError(err instanceof Error ? err.message : "Playback failed");
    } finally {
      setLoading(false);
    }
  }, [letter.audioText]);

  return (
    <div className="flex flex-col items-center gap-1">
      <button
        className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 active:scale-95 disabled:opacity-60"
        onClick={handlePlay}
        disabled={loading}
      >
        {loading ? (
          <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        )}
        {loading ? "Generating…" : "Play pronunciation"}
      </button>
      {error && (
        <span className="text-xs text-destructive">{error}</span>
      )}
    </div>
  );
}
