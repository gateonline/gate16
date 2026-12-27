const questions = [

  // Q1 — NAT — 1 MARK
  {
    question: "The diameter of a die of an extruder producing an extrudate of diameter 2.4 mm with a die-swell ratio of 2 is ______ mm. [GATE 2015]",
    options: [],
    answer: 1.2,
    answerUnit: "mm",
    type: "NAT",
    marks: 1,
    explanation: "Die swell ratio = Extrudate diameter / Die diameter. Therefore, Die diameter = 2.4 / 2 = 1.2 mm. Die swell occurs due to elastic recovery of polymer chains after exiting the die."
  },

  // Q2 — MCQ — 1 MARK
  {
    question: "The notched impact strength of a polymer decreases with:",
    options: [
      "Increase in notch tip radius",
      "Increase in notch depth",
      "Increase in temperature",
      "Decrease in notch depth"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Increasing notch depth increases stress concentration and makes crack initiation and propagation easier. This reduces the notched impact strength."
  },

  // Q3 — MCQ — 1 MARK
  {
    question: "Match the following characterization techniques with their respective applications:\n\nTechniques:\nP. XRD\nQ. DSC\nR. TGA\nS. DMA\n\nApplications:\n1. Melting temperature\n2. Crystallinity and crystal size\n3. Glass transition temperature\n4. Ash content",
    options: [
      "P-1, Q-2, R-3, S-4",
      "P-2, Q-3, R-1, S-4",
      "P-3, Q-1, R-4, S-2",
      "P-2, Q-1, R-4, S-3"
    ],
    answer: 3,
    type: "MCQ",
    marks: 1,
    explanation: "XRD is used to study crystallinity and crystal structure. DSC measures melting temperature. TGA can determine ash content from the residual mass. DMA is used to determine glass transition temperature through changes in mechanical properties."
  },

  // Q4 — MCQ — 1 MARK
  {
    question: "Match the following polymer processing techniques with their typical products:\n\nTechniques:\nP. Calendering\nQ. Extrusion\nR. Injection moulding\nS. Thermoforming\n\nProducts:\n1. Pipes\n2. Disposable cups\n3. Sheets\n4. Nylon gears",
    options: [
      "P-1, Q-3, R-2, S-4",
      "P-3, Q-4, R-1, S-2",
      "P-3, Q-1, R-4, S-2",
      "P-2, Q-1, R-4, S-3"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1,
    explanation: "Calendering is used to produce sheets. Extrusion is commonly used to manufacture pipes. Injection moulding is used for complex products such as nylon gears. Thermoforming is used to produce disposable cups."
  },

  // Q5 — MCQ — 1 MARK
  {
    question: "Which of the following is a biodegradable polymer?",
    options: [
      "Polylactic acid (PLA)",
      "Polyethylene",
      "Polypropylene",
      "Polystyrene"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "Polylactic acid (PLA) is a biodegradable polyester produced from renewable resources. It can undergo hydrolytic degradation and subsequent biodegradation under suitable conditions."
  },

  // Q6 — MCQ — 1 MARK
  {
    question: "Match the following elastomers with their respective curing agents:\n\nElastomers:\nP. Silicone rubber\nQ. Natural rubber\nR. Chloroprene rubber\nS. Acrylate elastomer\n\nCuring agents:\n1. Sulfur\n2. Dicumyl peroxide\n3. ZnO and ethylene thiourea\n4. Diamine",
    options: [
      "P-2, Q-1, R-3, S-4",
      "P-1, Q-2, R-4, S-3",
      "P-3, Q-1, R-2, S-4",
      "P-4, Q-3, R-1, S-2"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "Silicone rubber can be peroxide cured using dicumyl peroxide. Natural rubber is conventionally sulfur cured. Chloroprene rubber can be cured using ZnO and ethylene thiourea. Acrylate elastomers can use diamine curing systems."
  },

  // Q7 — NAT — 2 MARKS
  {
    question: "A polymer with a coefficient of thermal expansion of 80 × 10⁻⁶ K⁻¹ is constrained inside a steel mould having a coefficient of thermal expansion of 11 × 10⁻⁶ K⁻¹. If the temperature increases by 80 K, calculate the magnitude of the thermal strain (%) developed in the polymer relative to the steel mould.",
    options: [],
    answer: 0.552,
    answerUnit: "% compressive strain",
    type: "NAT",
    marks: 2,
    explanation: "The differential thermal strain is (αsteel − αpolymer) × ΔT. = (11 × 10⁻⁶ − 80 × 10⁻⁶) × 80 = −0.00552. The negative sign indicates compressive strain in the polymer relative to the steel mould. Magnitude = 0.552%."
  },

  // Q8 — MCQ — 1 MARK
  {
    question: "A plastic bucket is commonly manufactured using which of the following polymer processing techniques? [GATE 2018]",
    options: [
      "Extrusion",
      "Injection moulding",
      "Blow moulding",
      "Calendering"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Injection moulding is commonly used to manufacture plastic buckets. Molten polymer is injected into a mould cavity and cooled to obtain the required shape."
  },

  // Q9 — MCQ — 1 MARK
  {
    question: "Polystyrene coffee cups are commonly manufactured using:",
    options: [
      "Thermoforming",
      "Blow moulding",
      "Calendering",
      "Rotational moulding"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "Polystyrene sheets can be heated and formed over a mould using thermoforming. This process is commonly used to manufacture disposable cups and trays."
  },

  // Q10 — MCQ — 1 MARK
  {
    question: "The order of limiting oxygen index (LOI) for the following polymers is: (PP = Polypropylene; PTFE = Polytetrafluoroethylene; PVC = Polyvinyl chloride)",
    options: [
      "PP < PTFE < Nylon 6 < PVC",
      "PP < PVC < Nylon 6 < PTFE",
      "PP < Nylon 6 < PVC < PTFE",
      "PP < Nylon 6 < PTFE < PVC"
    ],
    answer: 1,
    type: "MCQ",
    marks: 1,
    explanation: "Limiting Oxygen Index is the minimum oxygen concentration in an oxygen-nitrogen atmosphere required to sustain combustion. Higher LOI indicates better resistance to burning. The expected order in this question is PP < PVC < Nylon 6 < PTFE. Therefore, option B."
  },

  // Q11 — NAT — 2 MARKS
  {
    question: "The glass transition temperature of a polymer is 10°C. At 28°C, its viscosity is 4 × 10⁸ poise. Using the Williams-Landel-Ferry (WLF) equation with C1 = 17.44 and C2 = 51.6, calculate the viscosity at the glass transition temperature. Express your answer in units of 10¹³ poise. [GATE 2019]",
    options: [],
    answer: 1.3,
    answerUnit: "× 10¹³ poise",
    type: "NAT",
    marks: 2,
    explanation: "Using the WLF equation: log₁₀(ηT/ηTg) = −C1(T − Tg)/(C2 + T − Tg). Here, T − Tg = 18°C. Substituting C1 = 17.44 and C2 = 51.6 gives log₁₀(ηT/ηTg) ≈ −4.73. Therefore, ηTg = ηT × 10⁴·⁷³ ≈ 1.3 × 10¹³ poise."
  },

  // Q12 — NAT — 2 MARKS
  {
    question: "A polypropylene bar is subjected to a compressive force of 140 N over a cross-sectional area of 100 mm². If the Young's modulus of polypropylene is 861 MPa, calculate the magnitude of the compressive strain in percentage.",
    options: [],
    answer: 0.16,
    answerUnit: "%",
    type: "NAT",
    marks: 2,
    explanation: "Stress = Force / Area = 140/100 = 1.4 N/mm² = 1.4 MPa. Strain = Stress / Young's modulus = 1.4/861 = 0.001626. Percentage strain = 0.001626 × 100 = 0.1626%, approximately 0.16%."
  },

  // Q13 — NAT — 2 MARKS
  {
    question: "A PMMA melt is sheared between two parallel plates separated by a distance of 3 mm. If the applied shear stress is 100 kPa and the viscosity of the melt is 3.9 × 10⁴ Pa·s, calculate the velocity of the moving plate in mm/s.",
    options: [],
    answer: 7.7,
    answerUnit: "mm/s",
    type: "NAT",
    marks: 2,
    explanation: "Shear stress τ = η × shear rate. For parallel plates, shear rate = V/h. Therefore, V = τh/η. Substituting τ = 100000 Pa, h = 0.003 m and η = 3.9 × 10⁴ Pa·s: V = (100000 × 0.003)/(39000) = 0.007692 m/s = 7.69 mm/s ≈ 7.7 mm/s."
  },

  // Q14 — NAT — 2 MARKS
  {
    question: "In a single-screw extruder, a solid polymer rod of diameter 0.5 cm is fed at a velocity of 2.5 cm/s. The density of the solid polymer is 1.14 g/cm³ and the density of the polymer melt is 0.790 g/cm³. Calculate the volumetric flow rate of the melt in cm³/s.",
    options: [],
    answer: 0.71,
    answerUnit: "cm³/s",
    type: "NAT",
    marks: 2,
    explanation: "Mass flow rate of the solid feed = ρsolid × A × velocity. The rod cross-sectional area is πd²/4 = π(0.5)²/4 = 0.19635 cm². Mass flow rate = 1.14 × 0.19635 × 2.5 = 0.5596 g/s. Melt volumetric flow rate = mass flow rate / melt density = 0.5596/0.790 = 0.708 cm³/s ≈ 0.71 cm³/s."
  },

  // Q15 — MCQ — 1 MARK
  {
    question: "Match the following polymer processing operations with their typical ranges of shear rate:\n\nProcessing operations:\nP. Compression moulding\nQ. Extrusion\nR. Calendering\nS. Injection moulding\n\nShear-rate ranges:\n1. 1000–10000 s⁻¹\n2. 100–1000 s⁻¹\n3. 1–10 s⁻¹\n4. 10–100 s⁻¹",
    options: [
      "P-3, Q-4, R-2, S-1",
      "P-1, Q-3, R-2, S-4",
      "P-2, Q-4, R-3, S-1",
      "P-3, Q-2, R-1, S-4"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "Compression moulding – 1–10 s⁻¹. Extrusion – 10–100 s⁻¹. Calendering – 100–1000 s⁻¹. Injection moulding – 1000–10000 s⁻¹."
  },

  // Q16 — MCQ — 1 MARK
  {
    question: "The notation ML(1+4) at 100°C in Mooney viscosity testing indicates:",
    options: [
      "Large rotor and 1 minute preheating",
      "Small rotor and 4 minutes preheating",
      "Large rotor, 1 minute preheating and 4 minutes running time",
      "Large rotor and 4 minutes running time after 1 minute preheating"
    ],
    answer: 3,
    type: "MCQ",
    marks: 1,
    explanation: "In Mooney viscosity notation, M indicates Mooney viscosity, L indicates the large rotor, 1 indicates the preheating time in minutes, and 4 indicates the rotor running time in minutes."
  },

  // Q17 — MCQ — 1 MARK
  {
    question: "Which of the following polymer processing techniques is a discontinuous process?",
    options: [
      "Extrusion",
      "Calendering",
      "Continuous casting",
      "Thermoforming"
    ],
    answer: 3,
    type: "MCQ",
    marks: 1,
    explanation: "Thermoforming is generally a discontinuous process in which a thermoplastic sheet is heated and formed over a mould. Extrusion and calendering are generally continuous processes."
  },

  // Q18 — MSQ — 2 MARKS
  {
    question: "Which of the following polymers can undergo enzymatic degradation by lipase due to the presence of ester bonds?",
    options: [
      "Polyethylene",
      "Polycaprolactone (PCL)",
      "Polypropylene",
      "Polyethylene terephthalate (PET)"
    ],
    correctAnswers: [1, 3],
    type: "MSQ",
    marks: 2,
    explanation: "Polycaprolactone (PCL) and polyethylene terephthalate (PET) contain ester linkages. Lipase can catalyse hydrolysis of susceptible ester bonds. Polyethylene and polypropylene have carbon-carbon backbones and do not contain ester bonds."
  },

  // Q19 — NAT — 2 MARKS
  {
    question: "An extruder processes a polymer melt having a density of 0.9 g/cm³. If the melt volume inside the extruder is 10 cm³ and the residence time is 100 seconds, calculate the mass output rate in kg/h.",
    options: [],
    answer: 0.324,
    answerUnit: "kg/h",
    type: "NAT",
    marks: 2,
    explanation: "Mass of polymer in the extruder = density × volume = 0.9 × 10 = 9 g. Mass flow rate = mass/residence time = 9/100 = 0.09 g/s. Converting to kg/h: 0.09 × 3600 / 1000 = 0.324 kg/h."
  },

  // Q20 — MCQ — 1 MARK
  {
    question: "Die swell in polymer extrusion occurs primarily due to:",
    options: [
      "Thermal expansion of the polymer",
      "Decrease in polymer density",
      "Viscous dissipation",
      "Elastic recovery of polymer chains"
    ],
    answer: 3,
    type: "MCQ",
    marks: 1,
    explanation: "During flow through the die, polymer chains become deformed and oriented. After leaving the die, they partially recover their original configuration due to elastic recovery, causing the extrudate to swell."
  },

  // Q21 — MCQ — 1 MARK
  {
    question: "During thermoforming of a semi-crystalline polymer, the forming temperature should generally be:",
    options: [
      "Between the glass transition temperature and melting temperature",
      "Below the glass transition temperature",
      "Above the melting temperature",
      "At the glass transition temperature only"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "For a semi-crystalline polymer, thermoforming is generally performed in the temperature range between Tg and Tm. The polymer is sufficiently softened to deform while retaining enough structure for forming."
  },

  // Q22 — MCQ — 1 MARK
  {
    question: "PET can be subjected to feedstock recycling by which of the following methods?",
    options: [
      "Mechanical grinding",
      "Incineration",
      "Hydrolysis",
      "Landfilling"
    ],
    answer: 2,
    type: "MCQ",
    marks: 1,
    explanation: "Hydrolysis is a chemical recycling method for PET. It breaks ester linkages in the polymer chain and produces chemical feedstocks that can be used for further processing."
  },

  // Q23 — MCQ — 2 MARKS
  {
    question: "Match the following mechanical testing methods with their corresponding units:\n\nTests:\nP. Notched Izod impact strength\nQ. Flexural strength\nR. Dielectric strength\nS. Complex viscosity\n\nUnits:\n1. Pa·s\n2. J/m\n3. MPa\n4. kV/cm",
    options: [
      "P-3, Q-2, R-1, S-4",
      "P-2, Q-4, R-3, S-1",
      "P-2, Q-3, R-4, S-1",
      "P-1, Q-3, R-2, S-4"
    ],
    answer: 2,
    type: "MCQ",
    marks: 2,
    explanation: "Notched Izod impact strength is expressed in J/m. Flexural strength is expressed in MPa. Dielectric strength is expressed in kV/cm. Complex viscosity is expressed in Pa·s."
  },

  // Q24 — MSQ — 1 MARK
  {
    question: "Which of the following statements about melt flow index (MFI) are correct?",
    options: [
      "MFI is generally inversely related to molecular weight",
      "MFI increases with increasing molecular weight",
      "MFI is generally inversely related to melt viscosity",
      "MFI is independent of temperature and applied load"
    ],
    correctAnswers: [0, 2],
    type: "MSQ",
    marks: 1,
    explanation: "MFI is generally inversely related to molecular weight and melt viscosity. Higher molecular weight polymers usually have higher melt viscosity and lower MFI under the same test conditions. MFI also depends on test temperature and applied load."
  },

  // Q25 — MSQ — 1 MARK
  {
    question: "The improved optical clarity of biaxially oriented polypropylene (BOPP) films can be attributed to which of the following?",
    options: [
      "Reduced variation in refractive index",
      "Reduced light scattering",
      "Increased surface roughness",
      "Increased void formation"
    ],
    correctAnswers: [0, 1],
    type: "MSQ",
    marks: 1,
    explanation: "Biaxial orientation can improve optical clarity by reducing refractive-index variations and light scattering. Increased surface roughness and void formation generally reduce transparency."
  },

  // Q26 — MCQ — 1 MARK
  {
    question: "The glass transition temperature (Tg) of a polymer generally increases with:",
    options: [
      "Increasing plasticizer content",
      "Increasing chain flexibility",
      "Decreasing molecular weight",
      "Increasing molecular weight and decreasing plasticizer content"
    ],
    answer: 3,
    type: "MCQ",
    marks: 1,
    explanation: "Increasing molecular weight generally increases Tg until it approaches a limiting value. Plasticizers increase chain mobility and generally reduce Tg. Therefore, increasing molecular weight and decreasing plasticizer content generally increase Tg."
  },

  // Q27 — MCQ — 1 MARK
  {
    question: "The major product obtained from the glycolysis of polyethylene terephthalate (PET) is:",
    options: [
      "Bis(2-hydroxyethyl) terephthalate (BHET)",
      "Terephthalic acid (TPA)",
      "Ethylene",
      "Polyethylene"
    ],
    answer: 0,
    type: "MCQ",
    marks: 1,
    explanation: "Glycolysis of PET using ethylene glycol breaks the ester linkages in the polymer chain. The major product is bis(2-hydroxyethyl) terephthalate (BHET), which can be used as a feedstock for PET production."
  }

];
