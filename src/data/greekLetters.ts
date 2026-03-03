export interface LatinEquivalent {
  char: string;
  name: string;
  stemUses: string[];
}

export interface EquationBreakdown {
  equation: string;
  description: string;
  symbols: { symbol: string; meaning: string }[];
}

export interface GreekLetter {
  slug: string;
  upperChar: string;
  lowerChar: string;
  variants?: string;
  cursiveForm?: string;
  nameEn: string;
  ipa: string;
  phoneticHint: string;
  description: string;
  typicalUses: string[];
  domainTags: string[];
  formulaExamples: string[];
  audioText: string;
  latinEquivalents: LatinEquivalent[];
  equationBreakdowns: EquationBreakdown[];
  confusionWarning?: string;
  historicalNote?: string;
}

export const greekLetters: GreekLetter[] = [
  {
    slug: "alpha",
    upperChar: "Α",
    lowerChar: "α",
    cursiveForm: "𝛼",
    nameEn: "Alpha",
    ipa: "ˈælfə",
    phoneticHint: "AL-fuh",
    description: "The first letter of the Greek alphabet. In STEM, α is ubiquitous — it marks angles in geometry, significance thresholds in statistics, learning rates in machine learning, and angular acceleration in physics. Its uppercase Α is rarely used since it's identical to Latin A.",
    typicalUses: [
      "Angles in geometry/trigonometry",
      "Angular acceleration (α = dω/dt)",
      "Alpha particles in nuclear physics (⁴₂He)",
      "Significance level in hypothesis testing",
      "Type I error rate (P(reject H₀ | H₀ true))",
      "Learning rate in gradient descent (ML)",
      "Fine-structure constant (α ≈ 1/137)",
      "Alpha decay in radioactivity"
    ],
    domainTags: ["physics", "stats/ML", "math"],
    formulaExamples: ["α = dω/dt", "P(reject H₀ | H₀ true) = α", "θ = α + βx", "α ≈ 1/137.036"],
    audioText: "Alpha. Used for angles, angular acceleration, and significance levels in statistics.",
    latinEquivalents: [
      { char: "a", name: "a (lowercase)", stemUses: ["Acceleration (a = F/m)", "Semi-major axis in orbital mechanics", "Lattice parameter in crystallography"] },
      { char: "A", name: "A (uppercase)", stemUses: ["Area (A = πr²)", "Ampere (unit of current)", "Helmholtz free energy", "Mass number in nuclear physics"] }
    ],
    equationBreakdowns: [
      {
        equation: "w ← w − α∇L(w)",
        description: "Gradient descent update rule in machine learning — weights are adjusted by stepping opposite to the gradient of the loss.",
        symbols: [
          { symbol: "w", meaning: "Weight vector (model parameters)" },
          { symbol: "α", meaning: "Learning rate — controls step size" },
          { symbol: "∇L", meaning: "Gradient of loss function L" },
          { symbol: "←", meaning: "Assignment (update in place)" }
        ]
      }
    ],
    confusionWarning: "Uppercase Α looks identical to Latin A. Always use context to distinguish.",
    historicalNote: "From Phoenician 'aleph' (ox). The word 'alphabet' itself comes from alpha + beta."
  },
  {
    slug: "beta",
    upperChar: "Β",
    lowerChar: "β",
    cursiveForm: "𝛽",
    nameEn: "Beta",
    ipa: "ˈbeɪtə",
    phoneticHint: "BAY-tuh",
    description: "The second Greek letter. In statistics, β represents regression coefficients and the probability of Type II error. In physics, β = v/c is the velocity ratio in special relativity. Beta particles (electrons/positrons from nuclear decay) are named after this letter.",
    typicalUses: [
      "Beta decay / beta particles (β⁺, β⁻)",
      "Regression coefficients (slope parameters)",
      "Type II error probability (P(fail to reject H₀ | H₀ false))",
      "Velocity ratio v/c in special relativity",
      "Beta distribution & beta function B(a,b)",
      "Inverse temperature β = 1/(k_BT) in statistical mechanics",
      "Beta (systematic risk) in finance (CAPM)"
    ],
    domainTags: ["physics", "stats/ML", "math"],
    formulaExamples: ["β = v/c", "y = α + βx + ε", "1 − β = power", "β = 1/(k_BT)"],
    audioText: "Beta. Used for regression coefficients, beta particles, and the ratio v over c in relativity.",
    latinEquivalents: [
      { char: "b", name: "b (lowercase)", stemUses: ["Impact parameter in scattering", "Lattice parameter (b-axis)", "Wingspan in aerodynamics"] },
      { char: "B", name: "B (uppercase)", stemUses: ["Magnetic field (B-field)", "Bulk modulus", "Beta function B(a,b)", "Bandwidth"] }
    ],
    equationBreakdowns: [
      {
        equation: "y = β₀ + β₁x₁ + β₂x₂ + ε",
        description: "Multiple linear regression — the response y is modeled as a linear combination of predictors plus random error.",
        symbols: [
          { symbol: "y", meaning: "Response / dependent variable" },
          { symbol: "β₀", meaning: "Intercept (value when all xᵢ = 0)" },
          { symbol: "β₁, β₂", meaning: "Regression coefficients — effect per unit change in predictor" },
          { symbol: "x₁, x₂", meaning: "Predictor / independent variables" },
          { symbol: "ε", meaning: "Random error term ~ N(0, σ²)" }
        ]
      }
    ],
    confusionWarning: "Uppercase Β looks like Latin B. Lowercase β has a distinctive descender — don't confuse with the German eszett ß.",
    historicalNote: "From Phoenician 'beth' (house). Combined with alpha, it gives us 'alphabet'."
  },
  {
    slug: "gamma",
    upperChar: "Γ",
    lowerChar: "γ",
    cursiveForm: "𝛾",
    nameEn: "Gamma",
    ipa: "ˈɡæmə",
    phoneticHint: "GAM-uh",
    description: "Gamma is a workhorse in physics and mathematics. The Lorentz factor γ governs time dilation and length contraction in relativity. The Gamma function Γ(n) generalizes factorials to all complex numbers. Gamma rays are the highest-energy electromagnetic radiation.",
    typicalUses: [
      "Lorentz factor γ = 1/√(1−β²) in special relativity",
      "Gamma function Γ(n) = (n−1)! for integers",
      "Surface tension (γ or σ)",
      "Gamma rays (highest-energy photons)",
      "Euler–Mascheroni constant γ ≈ 0.5772",
      "Heat capacity ratio γ = Cₚ/Cᵥ",
      "Photon symbol in Feynman diagrams",
      "Gamma distribution in statistics"
    ],
    domainTags: ["physics", "math", "chemistry"],
    formulaExamples: ["γ = 1/√(1 − β²)", "Γ(n) = (n−1)!", "γ = Cₚ/Cᵥ", "E = γmc²"],
    audioText: "Gamma. Used for the Lorentz factor in relativity, the gamma function, and gamma radiation.",
    latinEquivalents: [
      { char: "c", name: "c (lowercase)", stemUses: ["Speed of light (c ≈ 3×10⁸ m/s)", "Specific heat capacity", "Concentration in chemistry"] },
      { char: "C", name: "C (uppercase)", stemUses: ["Capacitance", "Coulomb (unit of charge)", "Heat capacity", "Carbon (element)"] }
    ],
    equationBreakdowns: [
      {
        equation: "E = γmc²",
        description: "Relativistic energy — the total energy of a moving body, where γ accounts for relativistic effects at speeds approaching c.",
        symbols: [
          { symbol: "E", meaning: "Total relativistic energy" },
          { symbol: "γ", meaning: "Lorentz factor = 1/√(1−v²/c²)" },
          { symbol: "m", meaning: "Rest mass of the object" },
          { symbol: "c", meaning: "Speed of light in vacuum" }
        ]
      }
    ],
    historicalNote: "From Phoenician 'gimel' (camel). The uppercase Γ is used extensively in mathematics for the Gamma function."
  },
  {
    slug: "delta",
    upperChar: "Δ",
    lowerChar: "δ",
    cursiveForm: "𝛿",
    nameEn: "Delta",
    ipa: "ˈdɛltə",
    phoneticHint: "DEL-tuh",
    description: "One of the most recognizable symbols in science. Capital Δ universally means 'change in' a quantity (ΔT = change in temperature). Lowercase δ appears as the Dirac delta function (a spike of infinite height and zero width), the Kronecker delta, and small variations in calculus of variations.",
    typicalUses: [
      "Change or difference (Δx = x₂ − x₁)",
      "Dirac delta function δ(x) — generalized function",
      "Kronecker delta δᵢⱼ (1 if i=j, else 0)",
      "Small perturbation / variation in variational calculus",
      "Discriminant of quadratic (Δ = b² − 4ac)",
      "Laplacian operator (Δ or ∇²)",
      "Finite difference operator"
    ],
    domainTags: ["physics", "math", "engineering"],
    formulaExamples: ["Δx = x₂ − x₁", "∫δ(x)dx = 1", "Δ = b² − 4ac", "δᵢⱼ = {1 if i=j, 0 otherwise}"],
    audioText: "Delta. Capital delta means change or difference. Lowercase delta is the Dirac delta function or Kronecker delta.",
    latinEquivalents: [
      { char: "d", name: "d (lowercase)", stemUses: ["Differential operator (dy/dx)", "Distance", "Diameter", "Deuterium in chemistry"] },
      { char: "D", name: "D (uppercase)", stemUses: ["Diffusion coefficient", "Electric displacement field", "Dimension", "Dose in pharmacology"] }
    ],
    equationBreakdowns: [
      {
        equation: "∂C/∂T / [½K²∂²C/∂K²]",
        description: "A ratio involving partial derivatives — common in financial mathematics (related to option pricing Greeks). Shows the rate of change of C w.r.t. T relative to its convexity w.r.t. K.",
        symbols: [
          { symbol: "∂", meaning: "Partial derivative operator — differentiates with respect to one variable, holding others constant" },
          { symbol: "C", meaning: "A function (e.g., option price, concentration)" },
          { symbol: "T", meaning: "Variable (temperature, time, or maturity)" },
          { symbol: "K", meaning: "Variable (strike price, capital, or constant)" },
          { symbol: "∂²C/∂K²", meaning: "Second partial derivative — curvature of C with respect to K" }
        ]
      }
    ],
    confusionWarning: "Don't confuse Δ (Greek delta) with ∇ (nabla/del) or ∂ (partial derivative symbol, also called 'curly d').",
    historicalNote: "From Phoenician 'daleth' (door). The triangular shape of uppercase Δ inspired the name for river deltas."
  },
  {
    slug: "epsilon",
    upperChar: "Ε",
    lowerChar: "ε",
    variants: "ε / ϵ",
    cursiveForm: "𝜀",
    nameEn: "Epsilon",
    ipa: "ˈɛpsɪlɒn",
    phoneticHint: "EP-sih-lon",
    description: "The quintessential 'small quantity' in mathematics. The ε-δ definition of limits is foundational to real analysis. In physics, ε₀ is the permittivity of free space (how easily electric fields permeate vacuum). In mechanics, ε denotes strain.",
    typicalUses: [
      "Arbitrarily small quantity in ε-δ proofs (analysis)",
      "Permittivity of free space (ε₀ ≈ 8.854×10⁻¹² F/m)",
      "Strain in solid mechanics (ε = ΔL/L₀)",
      "Levi-Civita symbol εᵢⱼₖ (antisymmetric tensor)",
      "Error term in regression models",
      "Emissivity in thermal radiation",
      "Machine epsilon in numerical computing"
    ],
    domainTags: ["math", "physics", "EM", "stats/ML"],
    formulaExamples: ["∀ε > 0, ∃δ > 0 ...", "D = ε₀E + P", "σ = Eε", "εᵢⱼₖ = ±1, 0"],
    audioText: "Epsilon. Used for arbitrarily small quantities in analysis, permittivity in electromagnetism, and strain in mechanics.",
    latinEquivalents: [
      { char: "e", name: "e (lowercase)", stemUses: ["Euler's number (e ≈ 2.71828)", "Elementary charge (e ≈ 1.602×10⁻¹⁹ C)", "Eccentricity of an orbit"] },
      { char: "E", name: "E (uppercase)", stemUses: ["Energy (E = mc²)", "Electric field", "Expected value E[X] in probability", "Young's modulus (elasticity)"] }
    ],
    equationBreakdowns: [
      {
        equation: "∀ε > 0, ∃δ > 0 : |x − a| < δ ⟹ |f(x) − L| < ε",
        description: "The ε-δ definition of a limit — for every tolerance ε around L, there exists a neighborhood δ around a where f stays within ε of L.",
        symbols: [
          { symbol: "ε", meaning: "An arbitrarily small positive number (desired precision)" },
          { symbol: "δ", meaning: "A small positive number (input neighborhood size)" },
          { symbol: "f(x)", meaning: "The function being evaluated" },
          { symbol: "L", meaning: "The limit value as x approaches a" },
          { symbol: "∀, ∃", meaning: "Universal ('for all') and existential ('there exists') quantifiers" }
        ]
      }
    ],
    confusionWarning: "Two variant forms exist: lunate ε and reversed-3 ϵ. Some fields use them interchangeably, others assign different meanings.",
    historicalNote: "The use of ε for 'arbitrarily small' was established by Weierstrass in the 1800s, formalizing calculus."
  },
  {
    slug: "zeta",
    upperChar: "Ζ",
    lowerChar: "ζ",
    cursiveForm: "𝜁",
    nameEn: "Zeta",
    ipa: "ˈziːtə",
    phoneticHint: "ZEE-tuh",
    description: "Most famous for the Riemann zeta function ζ(s), one of the deepest objects in mathematics — its non-trivial zeros are conjectured to all lie on the critical line (the Riemann Hypothesis, still unproven). In engineering, ζ is the damping ratio.",
    typicalUses: [
      "Riemann zeta function ζ(s) — number theory",
      "Damping ratio in control theory & vibrations",
      "Electrokinetic (zeta) potential in colloid science",
      "Weierstrass zeta function in complex analysis"
    ],
    domainTags: ["math", "engineering", "chemistry"],
    formulaExamples: ["ζ(s) = Σₙ₌₁^∞ 1/nˢ", "ζ = c/(2√(mk))", "ζ(2) = π²/6"],
    audioText: "Zeta. Used for the Riemann zeta function and damping ratio in engineering.",
    latinEquivalents: [
      { char: "z", name: "z (lowercase)", stemUses: ["z-score in statistics ((x−μ)/σ)", "Complex variable z = x + iy", "Altitude or height coordinate"] },
      { char: "Z", name: "Z (uppercase)", stemUses: ["Atomic number", "Impedance in electrical circuits", "Partition function in statistical mechanics"] }
    ],
    equationBreakdowns: [
      {
        equation: "ζ(s) = Σₙ₌₁^∞ 1/nˢ, Re(s) > 1",
        description: "The Riemann zeta function — an infinite series converging for Re(s)>1, analytically continued to the whole complex plane. The Riemann Hypothesis concerns its zeros.",
        symbols: [
          { symbol: "ζ(s)", meaning: "Riemann zeta function evaluated at complex number s" },
          { symbol: "Σ", meaning: "Summation over all positive integers n" },
          { symbol: "nˢ", meaning: "n raised to the complex power s" },
          { symbol: "Re(s)", meaning: "Real part of the complex number s" }
        ]
      }
    ],
    historicalNote: "The Riemann Hypothesis (1859) is one of the seven Millennium Prize Problems with a $1M bounty."
  },
  {
    slug: "eta",
    upperChar: "Η",
    lowerChar: "η",
    cursiveForm: "𝜂",
    nameEn: "Eta",
    ipa: "ˈiːtə",
    phoneticHint: "EE-tuh",
    description: "Eta commonly represents efficiency in thermodynamics (η = useful output / total input), dynamic viscosity in fluid mechanics, and learning rate in machine learning optimization. Its uppercase Η is rarely used since it resembles Latin H.",
    typicalUses: [
      "Efficiency (η = W_out / W_in)",
      "Dynamic (shear) viscosity (Pa·s)",
      "Learning rate in ML optimization",
      "Dielectric constant (sometimes)",
      "Eta meson in particle physics",
      "Dedekind eta function in number theory"
    ],
    domainTags: ["physics", "engineering", "stats/ML"],
    formulaExamples: ["η = W_out / W_in", "F = ηA(dv/dy)", "w ← w − η∇L", "η_Carnot = 1 − T_C/T_H"],
    audioText: "Eta. Used for efficiency, dynamic viscosity, and learning rate in machine learning.",
    latinEquivalents: [
      { char: "h", name: "h (lowercase)", stemUses: ["Planck's constant (h ≈ 6.626×10⁻³⁴ J·s)", "Height", "Enthalpy per unit mass"] },
      { char: "H", name: "H (uppercase)", stemUses: ["Enthalpy", "Hamiltonian operator Ĥ", "Magnetic field intensity", "Hydrogen (element)", "Shannon entropy H(X)"] }
    ],
    equationBreakdowns: [
      {
        equation: "η_Carnot = 1 − T_C / T_H",
        description: "The Carnot efficiency — the theoretical maximum efficiency of a heat engine operating between two temperatures.",
        symbols: [
          { symbol: "η_Carnot", meaning: "Maximum possible thermodynamic efficiency" },
          { symbol: "T_C", meaning: "Temperature of the cold reservoir (in Kelvin)" },
          { symbol: "T_H", meaning: "Temperature of the hot reservoir (in Kelvin)" }
        ]
      }
    ],
    confusionWarning: "Uppercase Η is identical to Latin H. Lowercase η can be confused with lowercase n in messy handwriting."
  },
  {
    slug: "theta",
    upperChar: "Θ",
    lowerChar: "θ",
    variants: "θ / ϑ",
    cursiveForm: "𝜃",
    nameEn: "Theta",
    ipa: "ˈθeɪtə",
    phoneticHint: "THAY-tuh",
    description: "The go-to letter for angles throughout mathematics and physics. In ML and Bayesian statistics, θ represents model parameters. The Heaviside step function Θ(x) is a discontinuous function that jumps from 0 to 1. In finance, Theta measures time decay of options.",
    typicalUses: [
      "Angles — the default choice in trigonometry",
      "Model parameters in ML (argmax_θ P(D|θ))",
      "Heaviside step function Θ(x)",
      "Angular displacement & polar coordinates",
      "Bragg angle in X-ray diffraction",
      "Theta (time decay) in options pricing",
      "Jacobi theta functions in number theory"
    ],
    domainTags: ["math", "physics", "stats/ML"],
    formulaExamples: ["sin θ", "2d sin θ = nλ", "argmax_θ P(D|θ)", "Θ(x) = {0 if x<0, 1 if x≥0}"],
    audioText: "Theta. The most common letter for angles. Also used for model parameters in machine learning.",
    latinEquivalents: [
      { char: "t", name: "t (lowercase)", stemUses: ["Time", "Student's t-distribution", "Thickness"] },
      { char: "T", name: "T (uppercase)", stemUses: ["Temperature", "Period of oscillation (T = 1/f)", "Tesla (unit of magnetic flux density)", "Kinetic energy (sometimes)"] }
    ],
    equationBreakdowns: [
      {
        equation: "2d sin θ = nλ",
        description: "Bragg's law — constructive interference occurs when the path difference between X-rays scattered by crystal planes equals whole wavelengths.",
        symbols: [
          { symbol: "d", meaning: "Distance between crystal lattice planes" },
          { symbol: "θ", meaning: "Angle of incidence (Bragg angle)" },
          { symbol: "n", meaning: "Integer (order of diffraction)" },
          { symbol: "λ", meaning: "Wavelength of incident X-rays" }
        ]
      }
    ],
    confusionWarning: "The variant ϑ (script theta) is sometimes used for different quantities than θ in thermodynamics."
  },
  {
    slug: "iota",
    upperChar: "Ι",
    lowerChar: "ι",
    cursiveForm: "𝜄",
    nameEn: "Iota",
    ipa: "aɪˈoʊtə",
    phoneticHint: "eye-OH-tuh",
    description: "Rarely used in STEM notation because it resembles Latin i and the numeral 1. When it does appear, it usually denotes inclusion maps in abstract algebra. The phrase 'not one iota' comes from it being the smallest Greek letter.",
    typicalUses: [
      "Inclusion map in algebra (ι: A ↪ B)",
      "Index in some notations",
      "Rarely used in STEM due to resemblance to i/1"
    ],
    domainTags: ["math"],
    formulaExamples: ["ι: A ↪ B (inclusion)"],
    audioText: "Iota. Rarely used in STEM but sometimes denotes an inclusion map in abstract algebra.",
    latinEquivalents: [
      { char: "i", name: "i (lowercase)", stemUses: ["Imaginary unit (i² = −1)", "Index variable in summations", "Current in electrical circuits (I)", "Unit vector î"] },
      { char: "I", name: "I (uppercase)", stemUses: ["Electric current", "Moment of inertia", "Identity matrix", "Intensity of light"] }
    ],
    equationBreakdowns: [],
    historicalNote: "The phrase 'not one iota of difference' reflects iota's status as the smallest letter — a tiny mark."
  },
  {
    slug: "kappa",
    upperChar: "Κ",
    lowerChar: "κ",
    cursiveForm: "𝜅",
    nameEn: "Kappa",
    ipa: "ˈkæpə",
    phoneticHint: "KAP-uh",
    description: "Kappa measures curvature in differential geometry (κ = 1/R), thermal conductivity in heat transfer, and appears as the dielectric constant in electromagnetism. Cohen's kappa (κ) quantifies inter-rater agreement in statistics.",
    typicalUses: [
      "Curvature κ = 1/R in differential geometry",
      "Thermal conductivity (Fourier's law: q = −κ∇T)",
      "Condition number of a matrix",
      "Dielectric constant (relative permittivity)",
      "Cohen's kappa (inter-rater agreement)",
      "Von Kármán constant in turbulence (~0.41)"
    ],
    domainTags: ["math", "physics", "stats/ML"],
    formulaExamples: ["κ = 1/R", "q = −κ∇T", "κ(A) = ‖A‖·‖A⁻¹‖"],
    audioText: "Kappa. Used for curvature, thermal conductivity, and the condition number of a matrix.",
    latinEquivalents: [
      { char: "k", name: "k (lowercase)", stemUses: ["Boltzmann constant (k_B ≈ 1.381×10⁻²³ J/K)", "Spring constant (F = −kx)", "Wave number (k = 2π/λ)", "Rate constant in chemistry"] },
      { char: "K", name: "K (uppercase)", stemUses: ["Kelvin (temperature unit)", "Equilibrium constant in chemistry", "Stiffness matrix in FEM", "Kinetic energy (sometimes)"] }
    ],
    equationBreakdowns: [
      {
        equation: "q = −κ∇T",
        description: "Fourier's law of heat conduction — heat flux is proportional to the negative temperature gradient.",
        symbols: [
          { symbol: "q", meaning: "Heat flux vector (W/m²)" },
          { symbol: "κ", meaning: "Thermal conductivity (W/(m·K))" },
          { symbol: "∇T", meaning: "Temperature gradient (K/m)" },
          { symbol: "−", meaning: "Heat flows from hot to cold (opposite to gradient)" }
        ]
      }
    ]
  },
  {
    slug: "lambda",
    upperChar: "Λ",
    lowerChar: "λ",
    cursiveForm: "𝜆",
    nameEn: "Lambda",
    ipa: "ˈlæmdə",
    phoneticHint: "LAM-duh",
    description: "One of the most versatile Greek letters. λ denotes wavelength in wave physics, eigenvalues in linear algebra, decay constants in nuclear physics, Poisson rate parameters in statistics, and Lagrange multipliers in constrained optimization. Λ is Einstein's cosmological constant.",
    typicalUses: [
      "Wavelength (c = λf)",
      "Eigenvalues (Av = λv)",
      "Decay constant (N(t) = N₀e⁻ᵏᵗ)",
      "Poisson rate parameter",
      "Lagrange multiplier in constrained optimization",
      "Cosmological constant Λ",
      "Lambda calculus in CS (foundation of functional programming)",
      "Thermal wavelength in statistical mechanics"
    ],
    domainTags: ["physics", "math", "stats/ML", "CS"],
    formulaExamples: ["c = λf", "Av = λv", "N(t) = N₀e^(−λt)", "P(X=k) = λᵏe^(−λ)/k!"],
    audioText: "Lambda. Used for wavelength, eigenvalues, decay constants, and the Poisson rate parameter.",
    latinEquivalents: [
      { char: "l", name: "l (lowercase)", stemUses: ["Length", "Angular momentum quantum number", "Mean free path (sometimes)"] },
      { char: "L", name: "L (uppercase)", stemUses: ["Angular momentum (L = r × p)", "Inductance", "Lagrangian", "Length", "Luminosity"] }
    ],
    equationBreakdowns: [
      {
        equation: "Av = λv",
        description: "The eigenvalue equation — when a matrix A acts on vector v, it merely scales it by factor λ. Finding eigenvalues reveals the fundamental modes of a system.",
        symbols: [
          { symbol: "A", meaning: "Square matrix (linear transformation)" },
          { symbol: "v", meaning: "Eigenvector — direction unchanged by A" },
          { symbol: "λ", meaning: "Eigenvalue — scaling factor along v" }
        ]
      }
    ],
    historicalNote: "AWS Lambda, Python lambda functions, and lambda calculus are all named after this letter."
  },
  {
    slug: "mu",
    upperChar: "Μ",
    lowerChar: "μ",
    cursiveForm: "𝜇",
    nameEn: "Mu",
    ipa: "mjuː",
    phoneticHint: "MYOO",
    description: "A high-frequency letter in STEM. μ denotes the population mean in statistics, the coefficient of friction in mechanics, the micro- prefix (10⁻⁶), magnetic permeability in EM, reduced mass, and chemical potential in thermodynamics.",
    typicalUses: [
      "Population mean in statistics (X̄ → μ)",
      "Coefficient of friction (f = μN)",
      "Micro- prefix (μ = 10⁻⁶): μm, μs, μF",
      "Permeability of free space (μ₀ = 4π×10⁻⁷ H/m)",
      "Reduced mass in two-body problems",
      "Chemical potential (∂G/∂n)_T,P",
      "Muon (elementary particle)"
    ],
    domainTags: ["stats/ML", "physics", "mechanics", "chemistry"],
    formulaExamples: ["f = μN", "X̄ → μ (as n→∞)", "μ₀ = 4π×10⁻⁷ T·m/A", "1 μm = 10⁻⁶ m"],
    audioText: "Mu. Used for population mean in statistics, coefficient of friction, and the micro prefix.",
    latinEquivalents: [
      { char: "m", name: "m (lowercase)", stemUses: ["Mass", "Meter (unit)", "Magnetic quantum number"] },
      { char: "M", name: "M (uppercase)", stemUses: ["Molar mass", "Magnetization", "Moment (torque)", "Mega- prefix (10⁶)"] }
    ],
    equationBreakdowns: [
      {
        equation: "f = μₛN vs f = μₖN",
        description: "Static vs kinetic friction — the friction force is the product of the coefficient (μ) and normal force (N).",
        symbols: [
          { symbol: "f", meaning: "Friction force" },
          { symbol: "μₛ", meaning: "Coefficient of static friction (before motion)" },
          { symbol: "μₖ", meaning: "Coefficient of kinetic friction (during motion)" },
          { symbol: "N", meaning: "Normal force (perpendicular to surface)" }
        ]
      }
    ],
    confusionWarning: "μ (Greek mu) and u (Latin u) look similar in many fonts. In handwriting, add a tail to μ."
  },
  {
    slug: "nu",
    upperChar: "Ν",
    lowerChar: "ν",
    cursiveForm: "𝜈",
    nameEn: "Nu",
    ipa: "njuː",
    phoneticHint: "NYOO",
    description: "Nu represents frequency (especially in spectroscopy where E = hν), kinematic viscosity in fluid dynamics, and Poisson's ratio in solid mechanics. It's notoriously hard to distinguish from lowercase v (Latin) in handwriting.",
    typicalUses: [
      "Frequency (E = hν in spectroscopy)",
      "Kinematic viscosity (ν = μ/ρ)",
      "Poisson's ratio in solid mechanics",
      "Neutrino symbol (νₑ, νμ, ντ)",
      "Degrees of freedom in chi-squared distribution"
    ],
    domainTags: ["physics", "engineering"],
    formulaExamples: ["E = hν", "ν = μ/ρ", "ε_lateral = −ν·ε_axial", "Re = vL/ν"],
    audioText: "Nu. Used for frequency, kinematic viscosity, and Poisson's ratio. Looks like a v, don't confuse them.",
    latinEquivalents: [
      { char: "v", name: "v (lowercase)", stemUses: ["Velocity", "Volume (sometimes)", "Specific volume (v = V/m)"] },
      { char: "V", name: "V (uppercase)", stemUses: ["Volume", "Voltage / electric potential", "Volt (unit)", "Potential energy (sometimes)"] }
    ],
    equationBreakdowns: [
      {
        equation: "E = hν",
        description: "Planck-Einstein relation — the energy of a photon is proportional to its frequency, with Planck's constant as the proportionality factor.",
        symbols: [
          { symbol: "E", meaning: "Energy of a photon" },
          { symbol: "h", meaning: "Planck's constant (≈ 6.626×10⁻³⁴ J·s)" },
          { symbol: "ν", meaning: "Frequency of the electromagnetic wave" }
        ]
      }
    ],
    confusionWarning: "ν (nu) and v (Latin v) are nearly indistinguishable in print. Many physicists write ν with a curly leading stroke."
  },
  {
    slug: "xi",
    upperChar: "Ξ",
    lowerChar: "ξ",
    cursiveForm: "𝜉",
    nameEn: "Xi",
    ipa: "zaɪ / ksaɪ",
    phoneticHint: "ZYE or KSYE",
    description: "Xi is used as a dummy variable of integration, a random variable in probability, and the extent of reaction in chemistry. The uppercase Ξ is the grand partition function in statistical mechanics. Notoriously difficult to write by hand.",
    typicalUses: [
      "Dummy integration variable",
      "Random variable in probability",
      "Extent of reaction in chemistry (ξ)",
      "Grand partition function Ξ",
      "Correlation length in statistical physics",
      "Coherence length in superconductivity"
    ],
    domainTags: ["math", "physics", "chemistry"],
    formulaExamples: ["∫₀ˣ f(ξ)dξ", "Ξ = Σ e^(−β(Eᵢ−μNᵢ))"],
    audioText: "Xi. Used as a dummy variable of integration and for the extent of reaction in chemistry.",
    latinEquivalents: [
      { char: "x", name: "x (lowercase)", stemUses: ["Position / displacement", "Independent variable", "Unknown in algebra", "Mole fraction in chemistry"] },
      { char: "X", name: "X (uppercase)", stemUses: ["Random variable in probability", "Reactance in electrical engineering", "Mole fraction (sometimes)"] }
    ],
    equationBreakdowns: [],
    confusionWarning: "ξ is one of the hardest Greek letters to draw. Practice: start at top, squiggle down in three strokes."
  },
  {
    slug: "omicron",
    upperChar: "Ο",
    lowerChar: "ο",
    cursiveForm: "𝜊",
    nameEn: "Omicron",
    ipa: "ˈɒmɪkrɒn",
    phoneticHint: "OM-ih-kron",
    description: "The least used Greek letter in STEM because it is indistinguishable from Latin O and the numeral 0. Big-O notation O(n) uses the Latin letter O, not omicron. It gained fame as a COVID-19 variant name (WHO skipped xi to avoid confusion with the common surname Xi).",
    typicalUses: [
      "Rarely used — identical to Latin O and numeral 0",
      "Big-O notation uses Latin O, not omicron",
      "COVID-19 variant naming (WHO)"
    ],
    domainTags: ["math"],
    formulaExamples: ["O(n log n) — uses Latin O, not ο"],
    audioText: "Omicron. Rarely used in STEM because it looks identical to the Latin letter O.",
    latinEquivalents: [
      { char: "o", name: "o (lowercase)", stemUses: ["Little-o notation in analysis (asymptotic behavior)", "Orbitals in chemistry (rarely)"] },
      { char: "O", name: "O (uppercase)", stemUses: ["Big-O notation O(n²) for algorithmic complexity", "Oxygen (element)", "Origin of coordinate system"] }
    ],
    equationBreakdowns: [],
    historicalNote: "Omicron means 'small o' (o-mikron) as opposed to omega which means 'big o' (o-mega)."
  },
  {
    slug: "pi",
    upperChar: "Π",
    lowerChar: "π",
    variants: "π / ϖ",
    cursiveForm: "𝜋",
    nameEn: "Pi",
    ipa: "paɪ",
    phoneticHint: "PIE",
    description: "The most famous mathematical constant. π ≈ 3.14159 is the ratio of a circle's circumference to its diameter — irrational, transcendental, and appearing across all of mathematics. Capital Π denotes products, just as Σ denotes sums. Also used for osmotic pressure.",
    typicalUses: [
      "Circle constant π ≈ 3.14159...",
      "Product notation Π (analogous to Σ for sums)",
      "Osmotic pressure (π = MRT, van 't Hoff equation)",
      "Profit in economics",
      "Pion (π⁺, π⁰, π⁻) in particle physics",
      "Projection operator in linear algebra"
    ],
    domainTags: ["math", "physics", "chemistry"],
    formulaExamples: ["C = 2πr", "A = πr²", "∏ᵢ₌₁ⁿ aᵢ", "e^(iπ) + 1 = 0 (Euler's identity)"],
    audioText: "Pi. The famous circle constant, approximately 3.14159. Capital pi denotes a product.",
    latinEquivalents: [
      { char: "p", name: "p (lowercase)", stemUses: ["Momentum (p = mv)", "Pressure", "Probability (p-value)", "Proton"] },
      { char: "P", name: "P (uppercase)", stemUses: ["Pressure", "Power", "Probability P(A)", "Polarization"] }
    ],
    equationBreakdowns: [
      {
        equation: "e^(iπ) + 1 = 0",
        description: "Euler's identity — called 'the most beautiful equation in mathematics,' it unites five fundamental constants in a single, elegant relationship.",
        symbols: [
          { symbol: "e", meaning: "Euler's number ≈ 2.71828 (base of natural logarithm)" },
          { symbol: "i", meaning: "Imaginary unit (i² = −1)" },
          { symbol: "π", meaning: "Pi ≈ 3.14159 (ratio of circumference to diameter)" },
          { symbol: "1", meaning: "Multiplicative identity" },
          { symbol: "0", meaning: "Additive identity" }
        ]
      }
    ],
    historicalNote: "π was first used by Welsh mathematician William Jones in 1706, popularized by Euler."
  },
  {
    slug: "rho",
    upperChar: "Ρ",
    lowerChar: "ρ",
    variants: "ρ / ϱ",
    cursiveForm: "𝜌",
    nameEn: "Rho",
    ipa: "roʊ",
    phoneticHint: "ROH",
    description: "Rho primarily represents density in physics (mass per volume), electrical resistivity, and the Pearson correlation coefficient in statistics. It's essential in fluid dynamics (ρ appears in Bernoulli's equation, Navier-Stokes, etc.).",
    typicalUses: [
      "Density (ρ = m/V)",
      "Electrical resistivity (R = ρL/A)",
      "Pearson correlation coefficient",
      "Charge density (∇·E = ρ/ε₀)",
      "Spectral radius of a matrix",
      "Rho meson in particle physics"
    ],
    domainTags: ["physics", "stats/ML", "EM"],
    formulaExamples: ["ρ = m/V", "R = ρL/A", "∇·E = ρ/ε₀", "−1 ≤ ρ ≤ 1"],
    audioText: "Rho. Used for density, electrical resistivity, and correlation coefficient in statistics.",
    latinEquivalents: [
      { char: "r", name: "r (lowercase)", stemUses: ["Radius", "Distance from origin (polar coords)", "Sample correlation coefficient", "Rate"] },
      { char: "R", name: "R (uppercase)", stemUses: ["Resistance (V = IR)", "Gas constant (R ≈ 8.314 J/(mol·K))", "Radius of curvature", "Ricci scalar in GR"] }
    ],
    equationBreakdowns: [
      {
        equation: "∇·E = ρ/ε₀",
        description: "Gauss's law in differential form — electric charge density is the source of electric field divergence.",
        symbols: [
          { symbol: "∇·E", meaning: "Divergence of electric field (how much field 'spreads out')" },
          { symbol: "ρ", meaning: "Volume charge density (C/m³)" },
          { symbol: "ε₀", meaning: "Permittivity of free space" }
        ]
      }
    ],
    confusionWarning: "Lowercase ρ looks like Latin p in many fonts. The variant ϱ (curly rho) is sometimes used to avoid confusion."
  },
  {
    slug: "sigma",
    upperChar: "Σ",
    lowerChar: "σ",
    variants: "σ / ς (final sigma)",
    cursiveForm: "𝜎",
    nameEn: "Sigma",
    ipa: "ˈsɪɡmə",
    phoneticHint: "SIG-muh",
    description: "One of the most important Greek letters in STEM. Capital Σ is the universal symbol for summation. Lowercase σ denotes standard deviation in statistics, stress in mechanics, conductivity in physics, and the sigmoid/logistic function σ(x) = 1/(1+e⁻ˣ) in ML.",
    typicalUses: [
      "Summation (Σᵢ₌₁ⁿ xᵢ)",
      "Standard deviation σ = √(Var(X))",
      "Normal/tensile stress (σ = F/A)",
      "Stefan-Boltzmann constant (σ ≈ 5.67×10⁻⁸ W/(m²·K⁴))",
      "Cross-section in particle/nuclear physics",
      "Sigmoid function σ(x) = 1/(1+e⁻ˣ) in neural networks",
      "Electrical conductivity (σ = 1/ρ)",
      "Sigma bonds in chemistry"
    ],
    domainTags: ["math", "stats/ML", "physics", "mechanics"],
    formulaExamples: ["Σᵢ₌₁ⁿ xᵢ", "σ = √(Var(X))", "σ = F/A", "σ(x) = 1/(1+e⁻ˣ)"],
    audioText: "Sigma. Capital sigma means summation. Lowercase sigma is standard deviation or stress.",
    latinEquivalents: [
      { char: "s", name: "s (lowercase)", stemUses: ["Displacement / arc length", "Second (unit)", "Entropy (sometimes)", "Laplace variable s"] },
      { char: "S", name: "S (uppercase)", stemUses: ["Entropy (S)", "Action integral", "Surface area", "Spin quantum number", "Siemens (unit)"] }
    ],
    equationBreakdowns: [
      {
        equation: "σ(x) = 1 / (1 + e⁻ˣ)",
        description: "The sigmoid (logistic) function — squashes any real number into (0,1), making it fundamental for neural network activations and logistic regression.",
        symbols: [
          { symbol: "σ(x)", meaning: "Sigmoid output: probability-like value in (0,1)" },
          { symbol: "e", meaning: "Euler's number ≈ 2.718" },
          { symbol: "x", meaning: "Input (can be any real number)" }
        ]
      }
    ],
    historicalNote: "Six Sigma methodology uses σ as a statistical measure of quality — 6σ means 3.4 defects per million."
  },
  {
    slug: "tau",
    upperChar: "Τ",
    lowerChar: "τ",
    cursiveForm: "𝜏",
    nameEn: "Tau",
    ipa: "taʊ / tɔː",
    phoneticHint: "TOW (rhymes with cow)",
    description: "Tau represents torque (τ = r × F), shear stress in mechanics, time constants in RC circuits (τ = RC), and proper time in general relativity. Some mathematicians advocate using τ = 2π as a more natural circle constant.",
    typicalUses: [
      "Torque (τ = r × F)",
      "Shear stress in mechanics",
      "Time constant in RC/RL circuits (τ = RC)",
      "Proper time in special/general relativity",
      "Tau lepton (heaviest charged lepton)",
      "Kendall's tau (rank correlation)",
      "τ = 2π (the tau manifesto's proposed circle constant)"
    ],
    domainTags: ["physics", "mechanics", "EM", "stats/ML"],
    formulaExamples: ["τ = r × F", "τ = RC", "V(t) = V₀e^(−t/τ)", "dτ² = dt² − dx²/c²"],
    audioText: "Tau. Used for torque, shear stress, and the time constant in RC circuits.",
    latinEquivalents: [
      { char: "t", name: "t (lowercase)", stemUses: ["Time", "Student's t-statistic", "Thickness", "Temperature (sometimes)"] },
      { char: "T", name: "T (uppercase)", stemUses: ["Temperature", "Period (T = 2π/ω)", "Tesla (magnetic unit)", "Tension"] }
    ],
    equationBreakdowns: [
      {
        equation: "V(t) = V₀e^(−t/τ)",
        description: "Exponential decay of voltage in an RC circuit — the capacitor discharges with time constant τ = RC.",
        symbols: [
          { symbol: "V(t)", meaning: "Voltage across the capacitor at time t" },
          { symbol: "V₀", meaning: "Initial voltage" },
          { symbol: "τ", meaning: "Time constant (τ = RC, seconds)" },
          { symbol: "e", meaning: "Euler's number (base of natural exponential)" }
        ]
      }
    ],
    historicalNote: "The Tau Manifesto (2010) argues τ = 2π ≈ 6.283 is more fundamental than π for circles."
  },
  {
    slug: "upsilon",
    upperChar: "Υ",
    lowerChar: "υ",
    cursiveForm: "𝜐",
    nameEn: "Upsilon",
    ipa: "ˈʌpsɪlɒn",
    phoneticHint: "OOP-sih-lon",
    description: "Mainly seen in particle physics for the upsilon meson (Υ), a bound state of bottom quark and antiquark. Its discovery in 1977 at Fermilab confirmed the existence of the bottom quark. Rarely used elsewhere due to similarity with Latin u, v, and ν.",
    typicalUses: [
      "Upsilon meson Υ(bb̄) in particle physics",
      "Rarely used elsewhere in STEM",
      "Sometimes for specific volume in older thermodynamics texts"
    ],
    domainTags: ["physics"],
    formulaExamples: ["Υ(1S): mass ≈ 9.46 GeV/c²"],
    audioText: "Upsilon. Mainly seen in particle physics for the upsilon meson.",
    latinEquivalents: [
      { char: "u", name: "u (lowercase)", stemUses: ["Velocity component (x-direction, in fluid dynamics)", "Atomic mass unit (u ≈ 1.661×10⁻²⁷ kg)", "Internal energy per unit mass"] },
      { char: "U", name: "U (uppercase)", stemUses: ["Internal energy (thermodynamics)", "Potential energy", "Uranium (element)", "Unitary matrix"] }
    ],
    equationBreakdowns: [],
    confusionWarning: "υ (upsilon) is easily confused with ν (nu), v (Latin v), and u (Latin u). Context is essential."
  },
  {
    slug: "phi",
    upperChar: "Φ",
    lowerChar: "φ",
    variants: "φ / ϕ",
    cursiveForm: "𝜑",
    nameEn: "Phi",
    ipa: "faɪ",
    phoneticHint: "FYE",
    description: "Phi is deeply embedded in physics and math. Φ represents electric/magnetic flux through a surface. Lowercase φ is the azimuthal angle in spherical coordinates, the golden ratio (≈1.618), Euler's totient function, work function in the photoelectric effect, and phase angles.",
    typicalUses: [
      "Electric / magnetic flux (Φ = ∫B·dA)",
      "Azimuthal angle in spherical coordinates",
      "Golden ratio φ = (1+√5)/2 ≈ 1.618",
      "Euler's totient function φ(n)",
      "Work function in photoelectric effect (Eₖ = hν − φ)",
      "Phase angle in oscillations & AC circuits",
      "Scalar potential in electrostatics"
    ],
    domainTags: ["physics", "math", "EM"],
    formulaExamples: ["Φ = ∫B·dA", "φ = (1+√5)/2", "Eₖ = hν − φ", "V = −dΦ/dt (Faraday's law)"],
    audioText: "Phi. Used for electric flux, the azimuthal angle, and the golden ratio.",
    latinEquivalents: [
      { char: "f", name: "f (lowercase)", stemUses: ["Frequency (f = 1/T)", "Function notation f(x)", "Focal length in optics", "Friction coefficient (sometimes)"] },
      { char: "F", name: "F (uppercase)", stemUses: ["Force (F = ma)", "Farad (unit of capacitance)", "Helmholtz free energy", "Faraday's constant (F ≈ 96485 C/mol)"] }
    ],
    equationBreakdowns: [
      {
        equation: "Eₖ = hν − φ",
        description: "Einstein's photoelectric equation — a photon's energy (hν) ejects an electron if it exceeds the material's work function (φ). Excess becomes kinetic energy.",
        symbols: [
          { symbol: "Eₖ", meaning: "Maximum kinetic energy of ejected electron" },
          { symbol: "h", meaning: "Planck's constant" },
          { symbol: "ν", meaning: "Frequency of incident photon" },
          { symbol: "φ", meaning: "Work function — minimum energy to free an electron" }
        ]
      }
    ],
    historicalNote: "The golden ratio φ has fascinated mathematicians since antiquity. It appears in the Fibonacci sequence: F(n+1)/F(n) → φ."
  },
  {
    slug: "chi",
    upperChar: "Χ",
    lowerChar: "χ",
    cursiveForm: "𝜒",
    nameEn: "Chi",
    ipa: "kaɪ",
    phoneticHint: "KYE (like 'sky' without the s)",
    description: "Most commonly encountered in the chi-squared (χ²) statistical test, used to assess goodness of fit and independence in contingency tables. In physics, χ denotes electric or magnetic susceptibility. The Euler characteristic χ is a topological invariant.",
    typicalUses: [
      "Chi-squared test (χ² = Σ(O−E)²/E)",
      "Electric susceptibility (P = ε₀χE)",
      "Magnetic susceptibility",
      "Euler characteristic in topology",
      "Electronegativity (Pauling scale, sometimes)"
    ],
    domainTags: ["stats/ML", "physics", "math"],
    formulaExamples: ["χ² = Σ(O−E)²/E", "P = ε₀χE", "χ = V − E + F (Euler)"],
    audioText: "Chi. Most commonly seen in the chi-squared statistical test.",
    latinEquivalents: [
      { char: "x", name: "x (lowercase)", stemUses: ["Position / displacement", "Unknown variable", "Mole fraction"] },
      { char: "X", name: "X (uppercase)", stemUses: ["Random variable", "Reactance", "Chi (Χ) resembles Latin X"] }
    ],
    equationBreakdowns: [
      {
        equation: "χ² = Σᵢ (Oᵢ − Eᵢ)² / Eᵢ",
        description: "The chi-squared test statistic — measures the discrepancy between observed (O) and expected (E) frequencies. Large values suggest the data doesn't fit the null hypothesis.",
        symbols: [
          { symbol: "χ²", meaning: "Chi-squared statistic" },
          { symbol: "Oᵢ", meaning: "Observed frequency in category i" },
          { symbol: "Eᵢ", meaning: "Expected frequency under the null hypothesis" },
          { symbol: "Σ", meaning: "Sum over all categories" }
        ]
      }
    ],
    confusionWarning: "Uppercase Χ looks like Latin X. Pronounced 'KYE', not 'CHEE' — a common mispronunciation."
  },
  {
    slug: "psi",
    upperChar: "Ψ",
    lowerChar: "ψ",
    cursiveForm: "𝜓",
    nameEn: "Psi",
    ipa: "saɪ",
    phoneticHint: "SIGH",
    description: "The wavefunction in quantum mechanics — ψ encodes everything knowable about a quantum system. |ψ|² gives the probability density of finding a particle at a given position. Also used for stream functions in fluid dynamics and the digamma function in mathematics.",
    typicalUses: [
      "Wavefunction in quantum mechanics (Ĥψ = Eψ)",
      "Probability amplitude (|ψ|² = probability density)",
      "Stream function in fluid dynamics",
      "Digamma function ψ(x) = Γ'(x)/Γ(x)",
      "Angles (secondary, when θ and φ are taken)",
      "Water potential in plant biology"
    ],
    domainTags: ["physics", "math"],
    formulaExamples: ["Ĥψ = Eψ", "|ψ(x)|² dx = probability", "∇²ψ + (2m/ℏ²)(E−V)ψ = 0"],
    audioText: "Psi. The wavefunction in quantum mechanics. H-hat psi equals E psi.",
    latinEquivalents: [
      { char: "w", name: "w (lowercase)", stemUses: ["Angular velocity component", "Displacement (sometimes)", "Weight density"] },
      { char: "W", name: "W (uppercase)", stemUses: ["Work (W = F·d)", "Watt (unit of power)", "Lambert W function"] }
    ],
    equationBreakdowns: [
      {
        equation: "iℏ ∂ψ/∂t = Ĥψ",
        description: "The time-dependent Schrödinger equation — the fundamental equation of non-relativistic quantum mechanics governing how the wavefunction evolves.",
        symbols: [
          { symbol: "i", meaning: "Imaginary unit" },
          { symbol: "ℏ", meaning: "Reduced Planck constant (h/2π)" },
          { symbol: "∂ψ/∂t", meaning: "Time derivative of the wavefunction" },
          { symbol: "Ĥ", meaning: "Hamiltonian operator (total energy operator)" },
          { symbol: "ψ", meaning: "Wavefunction — encodes the quantum state" }
        ]
      }
    ],
    historicalNote: "Schrödinger chose ψ (psi) for the wavefunction in his landmark 1926 paper, and it has been standard ever since."
  },
  {
    slug: "omega",
    upperChar: "Ω",
    lowerChar: "ω",
    cursiveForm: "𝜔",
    nameEn: "Omega",
    ipa: "oʊˈmeɪɡə",
    phoneticHint: "oh-MAY-guh",
    description: "The final letter of the Greek alphabet. Lowercase ω is angular velocity/frequency (ω = 2πf). Uppercase Ω is the unit of electrical resistance (Ohm), solid angle, and the sample space in probability. It symbolically represents 'the end' — the ultimate, the last.",
    typicalUses: [
      "Angular velocity (ω = dθ/dt)",
      "Angular frequency (ω = 2πf)",
      "Ohm (Ω) — SI unit of resistance",
      "Solid angle (steradians)",
      "Sample space in probability theory",
      "Big-Omega Ω(n) in CS (lower bound)",
      "Density parameter Ω in cosmology",
      "Vorticity in fluid dynamics"
    ],
    domainTags: ["physics", "math", "EM", "CS"],
    formulaExamples: ["ω = 2πf", "V = IR (R in Ω)", "Ω = A/r²", "Ω_total = 1 (flat universe)"],
    audioText: "Omega. Used for angular velocity, the Ohm unit of resistance, and sample space in probability.",
    latinEquivalents: [
      { char: "w", name: "w (lowercase)", stemUses: ["Angular velocity component", "Width", "Work per unit (sometimes)"] },
      { char: "W", name: "W (uppercase)", stemUses: ["Work", "Watt", "Number of microstates (S = k_B ln W)"] }
    ],
    equationBreakdowns: [
      {
        equation: "V = IR, R measured in Ω",
        description: "Ohm's law — voltage equals current times resistance. The unit Ohm (Ω) honors Georg Simon Ohm.",
        symbols: [
          { symbol: "V", meaning: "Voltage / electric potential difference (Volts)" },
          { symbol: "I", meaning: "Electric current (Amperes)" },
          { symbol: "R", meaning: "Resistance (Ohms, Ω)" },
          { symbol: "Ω", meaning: "Ohm — unit: 1 Ω = 1 V/A" }
        ]
      }
    ],
    historicalNote: "Omega means 'great O' (o-mega) — the long o sound, complementing omicron ('small o'). It symbolizes finality ('I am the Alpha and the Omega')."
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
