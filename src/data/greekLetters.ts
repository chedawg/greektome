export interface GreekLetter {
  slug: string;
  upperChar: string;
  lowerChar: string;
  variants?: string;
  nameEn: string;
  ipa: string;
  phoneticHint: string;
  typicalUses: string[];
  domainTags: string[];
  formulaExamples: string[];
  audioText: string;
}

export const greekLetters: GreekLetter[] = [
  {
    slug: "alpha",
    upperChar: "Α",
    lowerChar: "α",
    nameEn: "Alpha",
    ipa: "ˈælfə",
    phoneticHint: "AL-fuh",
    typicalUses: [
      "Angles in geometry/trig",
      "Angular acceleration",
      "Alpha particles in nuclear physics",
      "Significance level in statistics",
      "Type I error rate",
      "Learning rate in ML"
    ],
    domainTags: ["physics", "stats/ML", "math"],
    formulaExamples: ["α = dω/dt", "P(reject H₀ | H₀ true) = α", "θ = α + βx"],
    audioText: "Alpha. Used for angles, angular acceleration, and significance levels in statistics."
  },
  {
    slug: "beta",
    upperChar: "Β",
    lowerChar: "β",
    nameEn: "Beta",
    ipa: "ˈbeɪtə",
    phoneticHint: "BAY-tuh",
    typicalUses: [
      "Beta decay / beta particles",
      "Regression coefficients",
      "Type II error probability",
      "Velocity ratio v/c in relativity",
      "Beta distribution"
    ],
    domainTags: ["physics", "stats/ML", "math"],
    formulaExamples: ["β = v/c", "y = α + βx + ε", "1 − β = power"],
    audioText: "Beta. Used for regression coefficients, beta particles, and the ratio v over c in relativity."
  },
  {
    slug: "gamma",
    upperChar: "Γ",
    lowerChar: "γ",
    nameEn: "Gamma",
    ipa: "ˈɡæmə",
    phoneticHint: "GAM-uh",
    typicalUses: [
      "Lorentz factor in relativity",
      "Gamma function Γ(n)",
      "Surface tension",
      "Gamma rays",
      "Euler–Mascheroni constant"
    ],
    domainTags: ["physics", "math", "chemistry"],
    formulaExamples: ["γ = 1/√(1 − β²)", "Γ(n) = (n−1)!", "γ radiation"],
    audioText: "Gamma. Used for the Lorentz factor in relativity, the gamma function, and gamma radiation."
  },
  {
    slug: "delta",
    upperChar: "Δ",
    lowerChar: "δ",
    nameEn: "Delta",
    ipa: "ˈdɛltə",
    phoneticHint: "DEL-tuh",
    typicalUses: [
      "Change or difference (Δ)",
      "Dirac delta function δ(x)",
      "Kronecker delta δᵢⱼ",
      "Small perturbation",
      "Discriminant of quadratic"
    ],
    domainTags: ["physics", "math", "engineering"],
    formulaExamples: ["Δx = x₂ − x₁", "∫δ(x)dx = 1", "Δ = b² − 4ac"],
    audioText: "Delta. Capital delta means change or difference. Lowercase delta is the Dirac delta function or Kronecker delta."
  },
  {
    slug: "epsilon",
    upperChar: "Ε",
    lowerChar: "ε",
    variants: "ε / ϵ",
    nameEn: "Epsilon",
    ipa: "ˈɛpsɪlɒn",
    phoneticHint: "EP-sih-lon",
    typicalUses: [
      "Small positive quantity in analysis",
      "Permittivity (ε₀)",
      "Strain in mechanics",
      "Levi-Civita symbol εᵢⱼₖ",
      "Error term in regression"
    ],
    domainTags: ["math", "physics", "EM", "stats/ML"],
    formulaExamples: ["∀ε > 0, ∃δ ...", "D = ε₀E + P", "σ = Eε"],
    audioText: "Epsilon. Used for arbitrarily small quantities in analysis, permittivity in electromagnetism, and strain in mechanics."
  },
  {
    slug: "zeta",
    upperChar: "Ζ",
    lowerChar: "ζ",
    nameEn: "Zeta",
    ipa: "ˈziːtə",
    phoneticHint: "ZEE-tuh",
    typicalUses: [
      "Riemann zeta function ζ(s)",
      "Damping ratio",
      "Electrokinetic potential"
    ],
    domainTags: ["math", "engineering", "chemistry"],
    formulaExamples: ["ζ(s) = Σ 1/nˢ", "ζ = c/(2√(mk))"],
    audioText: "Zeta. Used for the Riemann zeta function and damping ratio in engineering."
  },
  {
    slug: "eta",
    upperChar: "Η",
    lowerChar: "η",
    nameEn: "Eta",
    ipa: "ˈiːtə",
    phoneticHint: "EE-tuh",
    typicalUses: [
      "Efficiency",
      "Dynamic viscosity",
      "Learning rate in ML",
      "Dielectric constant (sometimes)"
    ],
    domainTags: ["physics", "engineering", "stats/ML"],
    formulaExamples: ["η = W_out / W_in", "F = ηA(dv/dy)", "w ← w − η∇L"],
    audioText: "Eta. Used for efficiency, dynamic viscosity, and learning rate in machine learning."
  },
  {
    slug: "theta",
    upperChar: "Θ",
    lowerChar: "θ",
    variants: "θ / ϑ",
    nameEn: "Theta",
    ipa: "ˈθeɪtə",
    phoneticHint: "THAY-tuh",
    typicalUses: [
      "Angles (the go-to letter)",
      "Model parameters in ML",
      "Heaviside step function Θ(x)",
      "Angular displacement",
      "Bragg angle"
    ],
    domainTags: ["math", "physics", "stats/ML"],
    formulaExamples: ["sin θ", "2d sin θ = nλ (Bragg)", "argmax_θ P(D|θ)"],
    audioText: "Theta. The most common letter for angles. Also used for model parameters in machine learning."
  },
  {
    slug: "iota",
    upperChar: "Ι",
    lowerChar: "ι",
    nameEn: "Iota",
    ipa: "aɪˈoʊtə",
    phoneticHint: "eye-OH-tuh",
    typicalUses: [
      "Inclusion map in algebra",
      "Index in some notations",
      "Rarely used in STEM"
    ],
    domainTags: ["math"],
    formulaExamples: ["ι: A → B (inclusion)"],
    audioText: "Iota. Rarely used in STEM but sometimes denotes an inclusion map in abstract algebra."
  },
  {
    slug: "kappa",
    upperChar: "Κ",
    lowerChar: "κ",
    nameEn: "Kappa",
    ipa: "ˈkæpə",
    phoneticHint: "KAP-uh",
    typicalUses: [
      "Curvature",
      "Thermal conductivity",
      "Condition number",
      "Dielectric constant",
      "Cohen's kappa (inter-rater agreement)"
    ],
    domainTags: ["math", "physics", "stats/ML"],
    formulaExamples: ["κ = 1/R (curvature)", "q = −κ∇T"],
    audioText: "Kappa. Used for curvature, thermal conductivity, and the condition number of a matrix."
  },
  {
    slug: "lambda",
    upperChar: "Λ",
    lowerChar: "λ",
    nameEn: "Lambda",
    ipa: "ˈlæmdə",
    phoneticHint: "LAM-duh",
    typicalUses: [
      "Wavelength",
      "Eigenvalues",
      "Decay constant",
      "Poisson rate parameter",
      "Lagrange multiplier",
      "Cosmological constant Λ",
      "Lambda calculus"
    ],
    domainTags: ["physics", "math", "stats/ML", "CS"],
    formulaExamples: ["c = λf", "Av = λv", "N(t) = N₀e^(−λt)", "P(X=k) = λᵏe^(−λ)/k!"],
    audioText: "Lambda. Used for wavelength, eigenvalues, decay constants, and the Poisson rate parameter."
  },
  {
    slug: "mu",
    upperChar: "Μ",
    lowerChar: "μ",
    nameEn: "Mu",
    ipa: "mjuː",
    phoneticHint: "MYOO",
    typicalUses: [
      "Mean (population)",
      "Coefficient of friction",
      "Micro- prefix (μ = 10⁻⁶)",
      "Permeability (μ₀)",
      "Reduced mass",
      "Chemical potential"
    ],
    domainTags: ["stats/ML", "physics", "mechanics", "chemistry"],
    formulaExamples: ["f = μN", "X̄ → μ", "μ₀ = 4π×10⁻⁷ T·m/A"],
    audioText: "Mu. Used for population mean in statistics, coefficient of friction, and the micro prefix."
  },
  {
    slug: "nu",
    upperChar: "Ν",
    lowerChar: "ν",
    nameEn: "Nu",
    ipa: "njuː",
    phoneticHint: "NYOO",
    typicalUses: [
      "Frequency",
      "Kinematic viscosity",
      "Poisson's ratio",
      "Neutrino symbol"
    ],
    domainTags: ["physics", "engineering"],
    formulaExamples: ["E = hν", "ν = μ/ρ", "ε_lateral = −ν·ε_axial"],
    audioText: "Nu. Used for frequency, kinematic viscosity, and Poisson's ratio. Looks like a v, don't confuse them."
  },
  {
    slug: "xi",
    upperChar: "Ξ",
    lowerChar: "ξ",
    nameEn: "Xi",
    ipa: "zaɪ / ksaɪ",
    phoneticHint: "ZYE or KSYE",
    typicalUses: [
      "Dummy integration variable",
      "Random variable",
      "Damping ratio (sometimes)",
      "Extent of reaction in chemistry"
    ],
    domainTags: ["math", "physics", "chemistry"],
    formulaExamples: ["∫₀ˣ f(ξ)dξ", "Ξ (grand partition function)"],
    audioText: "Xi. Used as a dummy variable of integration and for the extent of reaction in chemistry."
  },
  {
    slug: "omicron",
    upperChar: "Ο",
    lowerChar: "ο",
    nameEn: "Omicron",
    ipa: "ˈɒmɪkrɒn",
    phoneticHint: "OM-ih-kron",
    typicalUses: [
      "Rarely used — looks like Latin O",
      "Big-O notation uses Latin O, not omicron"
    ],
    domainTags: ["math"],
    formulaExamples: ["O(n log n) — uses Latin O"],
    audioText: "Omicron. Rarely used in STEM because it looks identical to the Latin letter O."
  },
  {
    slug: "pi",
    upperChar: "Π",
    lowerChar: "π",
    variants: "π / ϖ",
    nameEn: "Pi",
    ipa: "paɪ",
    phoneticHint: "PIE",
    typicalUses: [
      "Circle constant π ≈ 3.14159",
      "Product notation Π",
      "Osmotic pressure",
      "Profit in economics"
    ],
    domainTags: ["math", "physics", "chemistry"],
    formulaExamples: ["C = 2πr", "∏ᵢ₌₁ⁿ aᵢ", "π = MRT (van 't Hoff)"],
    audioText: "Pi. The famous circle constant, approximately 3.14159. Capital pi denotes a product."
  },
  {
    slug: "rho",
    upperChar: "Ρ",
    lowerChar: "ρ",
    variants: "ρ / ϱ",
    nameEn: "Rho",
    ipa: "roʊ",
    phoneticHint: "ROH",
    typicalUses: [
      "Density",
      "Resistivity",
      "Correlation coefficient",
      "Charge density",
      "Spectral radius"
    ],
    domainTags: ["physics", "stats/ML", "EM"],
    formulaExamples: ["m = ρV", "R = ρL/A", "∇·E = ρ/ε₀"],
    audioText: "Rho. Used for density, electrical resistivity, and correlation coefficient in statistics."
  },
  {
    slug: "sigma",
    upperChar: "Σ",
    lowerChar: "σ",
    variants: "σ / ς (final sigma)",
    nameEn: "Sigma",
    ipa: "ˈsɪɡmə",
    phoneticHint: "SIG-muh",
    typicalUses: [
      "Summation (Σ)",
      "Standard deviation (σ)",
      "Stress in mechanics",
      "Stefan-Boltzmann constant",
      "Cross-section in particle physics",
      "Sigmoid function"
    ],
    domainTags: ["math", "stats/ML", "physics", "mechanics"],
    formulaExamples: ["Σᵢ₌₁ⁿ xᵢ", "σ = √(Var(X))", "σ = F/A"],
    audioText: "Sigma. Capital sigma means summation. Lowercase sigma is standard deviation or stress."
  },
  {
    slug: "tau",
    upperChar: "Τ",
    lowerChar: "τ",
    nameEn: "Tau",
    ipa: "taʊ / tɔː",
    phoneticHint: "TOW (rhymes with cow)",
    typicalUses: [
      "Torque",
      "Shear stress",
      "Time constant (RC circuits)",
      "Proper time in relativity",
      "Tau lepton",
      "Kendall's tau"
    ],
    domainTags: ["physics", "mechanics", "EM", "stats/ML"],
    formulaExamples: ["τ = r × F", "τ = RC", "V(t) = V₀e^(−t/τ)"],
    audioText: "Tau. Used for torque, shear stress, and the time constant in RC circuits."
  },
  {
    slug: "upsilon",
    upperChar: "Υ",
    lowerChar: "υ",
    nameEn: "Upsilon",
    ipa: "ˈʌpsɪlɒn",
    phoneticHint: "OOP-sih-lon",
    typicalUses: [
      "Upsilon meson in particle physics",
      "Rarely used elsewhere"
    ],
    domainTags: ["physics"],
    formulaExamples: ["Υ (upsilon meson, bb̄)"],
    audioText: "Upsilon. Mainly seen in particle physics for the upsilon meson."
  },
  {
    slug: "phi",
    upperChar: "Φ",
    lowerChar: "φ",
    variants: "φ / ϕ",
    nameEn: "Phi",
    ipa: "faɪ",
    phoneticHint: "FYE",
    typicalUses: [
      "Electric potential / flux (Φ)",
      "Azimuthal angle",
      "Golden ratio φ ≈ 1.618",
      "Euler's totient function",
      "Work function",
      "Phase angle"
    ],
    domainTags: ["physics", "math", "EM"],
    formulaExamples: ["Φ = ∫B·dA", "φ = (1+√5)/2", "E_k = hν − φ"],
    audioText: "Phi. Used for electric flux, the azimuthal angle, and the golden ratio."
  },
  {
    slug: "chi",
    upperChar: "Χ",
    lowerChar: "χ",
    nameEn: "Chi",
    ipa: "kaɪ",
    phoneticHint: "KYE",
    typicalUses: [
      "Chi-squared test (χ²)",
      "Electric susceptibility",
      "Euler characteristic"
    ],
    domainTags: ["stats/ML", "physics", "math"],
    formulaExamples: ["χ² = Σ(O−E)²/E", "P = ε₀χE"],
    audioText: "Chi. Most commonly seen in the chi-squared statistical test."
  },
  {
    slug: "psi",
    upperChar: "Ψ",
    lowerChar: "ψ",
    nameEn: "Psi",
    ipa: "saɪ",
    phoneticHint: "SIGH",
    typicalUses: [
      "Wavefunction in quantum mechanics",
      "Stream function in fluid dynamics",
      "Digamma function",
      "Angles (secondary)"
    ],
    domainTags: ["physics", "math"],
    formulaExamples: ["Ĥψ = Eψ (Schrödinger)", "|ψ|² = probability density"],
    audioText: "Psi. The wavefunction in quantum mechanics. H-hat psi equals E psi."
  },
  {
    slug: "omega",
    upperChar: "Ω",
    lowerChar: "ω",
    nameEn: "Omega",
    ipa: "oʊˈmeɪɡə",
    phoneticHint: "oh-MAY-guh",
    typicalUses: [
      "Angular velocity (ω)",
      "Ohm (Ω) — unit of resistance",
      "Solid angle",
      "Angular frequency ω = 2πf",
      "Sample space in probability",
      "Big-Omega in CS"
    ],
    domainTags: ["physics", "math", "EM", "CS"],
    formulaExamples: ["ω = 2πf", "V = IR (R in Ω)", "Ω = A/r²"],
    audioText: "Omega. Used for angular velocity, the Ohm unit of resistance, and sample space in probability."
  }
];

export const domainColors: Record<string, string> = {
  "physics": "bg-[hsl(var(--tag-physics))]",
  "math": "bg-[hsl(var(--tag-math))]",
  "stats/ML": "bg-[hsl(var(--tag-stats))]",
  "mechanics": "bg-[hsl(var(--tag-mechanics))]",
  "EM": "bg-[hsl(var(--tag-em))]",
  "thermo": "bg-[hsl(var(--tag-thermo))]",
  "chemistry": "bg-[hsl(var(--tag-chemistry))]",
  "CS": "bg-[hsl(var(--tag-cs))]",
  "engineering": "bg-[hsl(var(--tag-engineering))]",
};

export function getDomainColor(domain: string): string {
  return domainColors[domain] || "bg-muted";
}
