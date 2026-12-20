/* ==========================================================================
   Editable Portfolio Content — Zeenat Mayoon
   Updated with verified details from Zeenat Mayoon's CV (PDF).
   Replace placeholder profile/repository URLs and certificate images anytime.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  // Optional: Paste a Formspree endpoint (e.g. "https://formspree.io/f/xxxxxxxx")
  // to receive real emails from the static contact form.
  formspreeEndpoint: "",

  profile: {
    name: "Zeenat Mayoon",
    initials: "ZM",
    headline:
      "Physics Graduate | Aspiring Researcher | Quantum Computing Enthusiast | Educator",
    heroTagline:
      "Exploring the Universe Through Physics, Mathematics & Computation.",
    heroSubtitle:
      "Physics graduate from NUST, Islamabad, bridging theoretical physics, quantum computing, probability for AI, and STEM education — alongside international mentorship and community leadership.",
    location: "Islamabad / Rawalpindi, Pakistan",
    email: "zeenatmynsnsnust@gmail.com",
    emailIsPlaceholder: false,
    phone: "+92 316 0970960",
    // TODO: Paste your actual URLs from your CV hyperlinks below.
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/your-linkedin-username",
      handle: "linkedin.com/in/your-linkedin-username",
    },
    github: {
      label: "GitHub",
      href: "https://github.com/your-github-username",
      handle: "github.com/your-github-username",
    },
    // Optional extra profile links from your CV (paste real URLs to show them)
    leetcodeUrl: "",
    duolingoUrl: "",
    // Replace with your own photo (e.g. "images/profile.jpg")
    profileImage: "images/profile-placeholder.svg",
    profileImageAlt: "Profile portrait of Zeenat Mayoon",
    aboutParagraphs: [
      "My academic journey began with a lasting curiosity about how the laws of nature can be expressed with precision through mathematics. Studying Physics at the National University of Sciences and Technology (NUST) in Islamabad (2017–2021) grounded that curiosity in rigorous training across classical mechanics, quantum theory, electromagnetism, statistical mechanics, and mathematical physics.",
      "I enjoy working at the intersection where analytical thinking meets computation. Whether deriving Hawking temperature via the Hamilton–Jacobi tunneling method, designing a quantum tunneling calculator in an international hackathon, competing in BlueQubit and QHack, or applying machine learning and probability theory to real-world data, I focus on understanding fundamental principles first and building clear, practical models.",
      "Quantum mechanics, quantum computing, quantum information theory, and neutrino physics sit at the center of what I want to explore further as an aspiring researcher. I am drawn to problems where abstract mathematical structure reveals concrete physical behavior — and to computational tools that expand what scientists can investigate.",
      "Teaching and community leadership are just as central to my work. I founded and manage Tutot Tech Academy, served as a Section Leader for Stanford University's Code in Place, Code in Place X, and Probability for AI (2026), taught Machine Learning & Probability for AI with ICodeGuru, and lead long-term education and social welfare initiatives through the Aga Khan Social Welfare Board for Rawalpindi.",
    ],
    aboutHighlights: [
      {
        label: "Academic Foundation",
        value: "BS Physics",
        detail: "NUST, Islamabad · CGPA 3.03 (2017–2021)",
      },
      {
        label: "Quantum Hackathon",
        value: "13 / 549",
        detail: "BlueQubit 2026 · Yale University",
      },
      {
        label: "Stanford Mentorship",
        value: "3 Courses",
        detail: "Code in Place, Code in Place X & Probability for AI",
      },
      {
        label: "Community Impact",
        value: "100+ Cases",
        detail: "52 students supported · 50+ job placements",
      },
    ],
  },

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Research", href: "#research" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Achievements", href: "#achievements" },
    { label: "Contact", href: "#contact" },
  ],

  education: [
    {
      degree: "Bachelor of Science in Physics",
      institution: "National University of Sciences and Technology (NUST)",
      location: "Islamabad, Pakistan",
      graduationYear: "Sep 2017 – Jun 2021",
      summary:
        "Completed undergraduate training in theoretical physics, analytical mathematics, and computational problem-solving (CGPA: 3.03), culminating in a final-year research project investigating Hawking radiation via the quantum tunneling formalism in Schwarzschild and Reissner–Nordström black hole spacetimes.",
      coursework: [
        "Classical Mechanics",
        "Quantum Mechanics",
        "Electromagnetism",
        "Mathematical Physics",
        "Statistical Mechanics and Thermodynamics",
        "Differential Equations",
        "Linear Algebra",
        "Computational Physics",
      ],
    },
  ],

  researchInterests: [
    {
      index: "01",
      title: "Quantum Physics",
      equation: "iℏ ∂|ψ⟩/∂t = Ĥ|ψ⟩",
      description:
        "Studying the foundational principles of quantum mechanics—superposition, interference, tunneling, and measurement—that govern nature at microscopic scales.",
      visual: "wave",
    },
    {
      index: "02",
      title: "Quantum Computing",
      equation: "|ψ⟩ = α|0⟩ + β|1⟩",
      description:
        "Exploring quantum circuit models, gate-level programming, QASM, and PennyLane workflows to express physical and computational problems on quantum systems.",
      visual: "bloch",
    },
    {
      index: "03",
      title: "Quantum Information Theory",
      equation: "S(ρ) = −Tr(ρ ln ρ)",
      description:
        "Investigating how information is encoded, transmitted, and transformed in quantum systems through entanglement, density matrices, and entropy measures.",
      visual: "entanglement",
    },
    {
      index: "04",
      title: "Quantum Algorithms",
      equation: "U|x⟩|y⟩ = |x⟩|y ⊕ f(x)⟩",
      description:
        "Examining algorithmic primitives that harness phase kickback, amplitude amplification, and interference to achieve computational advantages.",
      visual: "circuit",
    },
    {
      index: "05",
      title: "Quantum Error Correction",
      equation: "S|ψ_L⟩ = +|ψ_L⟩",
      description:
        "Learning how stabilizer formalisms, redundant encodings, and fault-tolerant architectures safeguard fragile quantum states against environmental decoherence.",
      visual: "lattice",
    },
    {
      index: "06",
      title: "Neutrino Physics",
      equation: "|ν_α⟩ = Σᵢ U*_{αi}|νᵢ⟩",
      description:
        "Curious about weakly interacting particles, flavor oscillations, and how neutrino physics probes structure beyond the Standard Model.",
      visual: "neutrino",
    },
    {
      index: "07",
      title: "Theoretical Physics",
      equation: "δ ∫ L(q, q̇, t) dt = 0",
      description:
        "Tracing symmetries, Lagrangian and Hamiltonian field theory, conservation laws, and curved-spacetime phenomena in black hole physics.",
      visual: "spacetime",
    },
    {
      index: "08",
      title: "Mathematical Physics",
      equation: "∇²Φ = 0  ·  L(H)",
      description:
        "Connecting differential equations, linear algebra, probability theory, and operator theory directly to the rigorous formulation of physical laws.",
      visual: "manifold",
    },
    {
      index: "09",
      title: "Computational Physics",
      equation: "u_{n+1} = u_n + Δt · f(t_n, u_n)",
      description:
        "Using numerical simulation, scientific computing, and machine learning models to investigate physical systems where closed-form solutions are out of reach.",
      visual: "simulation",
    },
  ],

  skills: [
    {
      title: "Programming & Machine Learning",
      subtitle: "Scientific computing, supervised ML models, and web interfaces",
      icon: "code",
      items: [
        "Python",
        "C++",
        "NumPy",
        "Pandas",
        "Matplotlib",
        "Scikit-learn",
        "Linear Regression",
        "Logistic Regression",
        "K-Nearest Neighbors (KNN)",
        "Decision Trees",
        "Random Forest",
        "React",
        "Tailwind CSS",
      ],
    },
    {
      title: "Physics & Computational Research",
      subtitle: "Analytical foundations, quantum theory, and structured problem-solving",
      icon: "atom",
      items: [
        "Quantum Mechanics",
        "Mathematical Physics",
        "Lagrangian & Hamiltonian Field Theory",
        "Differential Equations",
        "Probability for AI",
        "Quantum Computing",
        "Quantum Circuit Programming (QASM)",
        "Computational Problem-Solving",
      ],
    },
    {
      title: "Tools & Platforms",
      subtitle: "Research documentation, coding environments, and remote collaboration",
      icon: "wrench",
      items: [
        "Visual Studio Code",
        "Jupyter Notebook",
        "Google Colab",
        "PyCharm",
        "Overleaf / LaTeX",
        "Microsoft Word",
        "Microsoft PowerPoint",
        "Microsoft Excel",
        "Apollo / CRM",
        "Zoom",
        "Google Meet",
        "Microsoft Teams",
        "Google Drive",
      ],
    },
  ],

  projects: [
    {
      id: "quantum-tunneling-black-holes",
      number: "01",
      category: "Undergraduate Final-Year Research Project",
      year: "2021",
      title: "Quantum Tunneling in Black Holes",
      subtitle: "Deriving Hawking radiation via semiclassical tunneling methods",
      summary:
        "Investigated Hawking radiation through the quantum tunneling picture, deriving the Hawking temperature of Schwarzschild black holes using the semi-classical Hamilton–Jacobi (WKB) method in Schwarzschild and Painlevé coordinates.",
      details: [
        "Developed the theoretical framework covering quantum tunneling, Lagrangian and Hamiltonian field theory, and the Euler–Lagrange equations.",
        "Explored black hole thermodynamics, the Bekenstein area-entropy relationship, and how Painlevé coordinates remove coordinate singularities at the event horizon.",
        "Extended the study to spin-1/2 particle (fermion) tunneling from Schwarzschild and Reissner–Nordström black hole spacetimes using the Klein–Gordon and Dirac equations.",
      ],
      topics: [
        "Quantum Tunneling",
        "Hawking Radiation",
        "Black Hole Thermodynamics",
        "Bekenstein Area-Entropy",
        "Schwarzschild & Painlevé Coordinates",
        "Hamilton–Jacobi (WKB) Method",
        "Lagrangian & Hamiltonian Field Theory",
        "Euler–Lagrange Equations",
        "Klein–Gordon & Dirac Equations",
        "Fermion Tunneling (Schwarzschild & Reissner–Nordström)",
      ],
      technologies: [
        "Theoretical Physics",
        "Field Theory",
        "Overleaf / LaTeX",
        "Mathematical Analysis",
      ],
      equation: "T_H = ℏc³ / (8πGMk_B)   ·   S_BH = k_B A / (4ℓ_P²)",
      equationLabel: "Hawking Temperature & Bekenstein–Hawking Entropy",
      image: "images/project-black-hole.jpg",
      imageAlt:
        "Minimalist illustration of curved spacetime warping toward a black hole event horizon with a quantum wave packet",
      repoUrl: "https://github.com/your-github-username/quantum-tunneling-black-holes",
      demoUrl: "https://github.com/your-github-username/quantum-tunneling-black-holes#readme",
      statusLabel: "Final-Year Thesis · NUST",
    },
    {
      id: "nasa-space-apps-rain-prediction",
      number: "02",
      category: "International Hackathon · Earth Observation",
      year: "2025 – 2026",
      title: "NASA Space Apps Challenge – Rain Prediction Project",
      subtitle: "Satellite environmental data combined with machine learning forecasting",
      summary:
        "Participated in the NASA International Space Apps Challenge in 2025 and 2026. Developed a rainfall prediction project combining open satellite-based Earth observation datasets with supervised machine learning.",
      details: [
        "Integrated environmental variables from NASA POWER and precipitation observations from GPM IMERG to build structured inputs for rainfall modeling.",
        "Trained and evaluated a Random Forest machine learning model to capture nonlinear atmospheric relationships.",
        "Presented predictions through a clean, responsive web interface built with React and Tailwind CSS.",
      ],
      topics: [
        "Earth Observation Data",
        "Precipitation Forecasting",
        "Supervised Machine Learning",
        "Environmental Data Analysis",
      ],
      technologies: [
        "NASA POWER",
        "GPM IMERG",
        "Random Forest",
        "Python",
        "React",
        "Tailwind CSS",
      ],
      image: "images/project-rain-prediction.jpg",
      imageAlt:
        "Minimalist illustration of orbital satellite arcs over a curved Earth horizon with precipitation contour waves",
      repoUrl: "https://github.com/your-github-username/nasa-rain-prediction",
      demoUrl: "https://your-demo-link.vercel.app",
      statusLabel: "NASA Space Apps 2025 & 2026",
    },
    {
      id: "quantum-computing-challenges",
      number: "03",
      category: "Quantum Computing & Hackathons",
      year: "2025 – 2026",
      title: "Quantum Computing Challenges & Tunneling Calculator",
      subtitle: "BlueQubit (Yale), QHack (PennyLane), DevLaunch 2026 & QASM",
      summary:
        "A collection of quantum programming projects and international competition work—including designing a quantum tunneling calculator at DevLaunch Hackathon 2026, competing in QHack 2026 (Xanadu / PennyLane), and ranking 13th/549 at BlueQubit 2026.",
      details: [
        "Designed a quantum tunneling calculator during the DevLaunch Hackathon 2026, organized by ICodeGuru and WPBrigade.",
        "Secured 13th position out of 549 teams at the BlueQubit Quantum Hackathon 2026, held at Yale University.",
        "Participated in QHack 2026 (October 16–23, 2026), powered by Xanadu and PennyLane, and earned 9/10 in a QASM programming challenge.",
      ],
      topics: [
        "Quantum Tunneling Calculator",
        "Quantum Circuit Design",
        "QASM Programming",
        "PennyLane & Quantum Algorithms",
      ],
      technologies: [
        "QASM",
        "PennyLane",
        "Python",
        "Jupyter Notebook",
        "Google Colab",
      ],
      equation: "H|0⟩ = (|0⟩ + |1⟩) / √2   ·   CNOT(|ψ⟩|0⟩)",
      equationLabel: "Superposition & Entanglement Primitives",
      image: "images/project-quantum-circuit.jpg",
      imageAlt:
        "Minimalist illustration of a wireframe Bloch sphere and quantum circuit lines with gate nodes",
      repoUrl: "https://github.com/your-github-username/quantum-computing-challenges",
      demoUrl: "https://github.com/your-github-username/quantum-computing-challenges#readme",
      statusLabel: "Quantum Hackathons · 2026",
    },
  ],

  experiences: [
    {
      role: "Section Leader (3 Courses)",
      organization: "Stanford University — Probability for AI, Code in Place & Code in Place X",
      period: "2026",
      type: "Mentorship",
      location: "Global (Remote)",
      summary:
        "Selected as a Section Leader across three Stanford University courses in 2026, guiding international students in Python programming, AI-integrated coding, and probability theory for modern AI.",
      highlights: [
        "Mentored as Section Leader for Probability for AI, 2026, helping learners worldwide understand the probability behind modern AI.",
        "Served as Section Leader for Code in Place 2026 (programming) and Code in Place X 2026 (AI-integrated programming).",
        "Guided international students through logical thinking, Python fundamentals, and collaborative problem-solving.",
      ],
    },
    {
      role: "Instructor — Introduction to ML & Probability for AI",
      organization: "ICodeGuru (Remote USA)",
      period: "October 2026",
      type: "Education",
      location: "Remote (USA)",
      summary:
        "Taught an Introduction to Machine Learning and Probability for AI course tailored specifically for natural science students.",
      highlights: [
        "Explained core machine learning and probability concepts alongside practical scientific applications.",
        "Designed hands-on assignments and guided students through training models.",
      ],
    },
    {
      role: "Founder & Educator",
      organization: "Tutot Tech Academy",
      period: "2022 – Present",
      type: "Education",
      location: "Pakistan / Online",
      summary:
        "Founded and manage Tutot Tech Academy, teaching quantitative and scientific subjects to school and college learners.",
      highlights: [
        "Teach Mathematics, Physics, Chemistry, Computer Science, and Statistics.",
        "Work with students from Grade 9 to Grade 12, including O Level and A Level.",
        "Focus on durable conceptual clarity through real-world examples and structured problem-solving.",
      ],
    },
    {
      role: "Leadership, Welfare & Udaan Camp Volunteer Teacher",
      organization: "Aga Khan Social Welfare Board for Rawalpindi",
      period: "2021 – Present",
      type: "Volunteering",
      location: "Rawalpindi, Pakistan",
      summary:
        "Long-term community welfare and educational leadership supporting families through education, healthcare, employment, and poverty alleviation.",
      highlights: [
        "Supported 52 out-of-school children, resolved 100+ medical cases, facilitated 50+ job placements, and currently work with 8 families on sustainable poverty elimination.",
        "Conduct ongoing household visits and socioeconomic assessments (100+ to date) to determine aid eligibility; maintain Beneficiary Tracking Sheets and present case updates to the Board.",
        "Volunteer as a teacher at Udaan Camp, supporting Grade 1–8 students from underprivileged households through lessons and interactive activities.",
      ],
    },
    {
      role: "Business Development Specialist",
      organization: "MediBills Health Partners",
      period: "Industry Experience",
      type: "Community",
      location: "US-based (Remote)",
      summary:
        "Supported client acquisition and onboarding operations for a US-based medical billing company.",
      highlights: [
        "Researched and generated prospective leads using tools such as Apollo.",
        "Maintained structured CRM records and assisted with onboarding doctors.",
      ],
    },
    {
      role: "Social Mobilizer Intern & Consultant",
      organization: "Aga Khan Rural Support Programme · Study Spot Consultancy",
      period: "Additional Roles",
      type: "Community",
      location: "Islamabad / Pakistan",
      summary:
        "Gained field experience in community development and academic consulting alongside core research and teaching pursuits.",
      highlights: [
        "Interned as a Social Mobilizer at the Aga Khan Rural Support Programme, engaging community members in initiatives improving quality of life.",
        "Served as a Consultant at Study Spot Consultancy, Islamabad.",
      ],
    },
    {
      role: "Volunteer Teacher & Community Volunteer",
      organization: "Qalam Moment (NUST) · World Without Waste",
      period: "Undergraduate Tenure · Mar 2021",
      type: "Volunteering",
      location: "Islamabad, Pakistan",
      summary:
        "Contributed to student-led educational outreach and environmental sustainability efforts during undergraduate years.",
      highlights: [
        "Qalam Moment – NUST: taught foundational lessons to underprivileged children in Grades 1–5.",
        "World Without Waste (March 2021): completed 40 hours of community service collecting plastic for recycling and designing awareness content.",
      ],
    },
  ],

  // To display a certificate image, place it in images/certificates/
  // and set certificateImage: "images/certificates/your-file.jpg".
  achievements: [
    {
      id: "bluequbit-2026",
      title: "BlueQubit Quantum Hackathon 2026",
      issuer: "BlueQubit · Yale University",
      date: "2026",
      highlight: "13th / 549 Teams",
      description:
        "Secured 13th position out of 549 participating teams at the BlueQubit Quantum Hackathon 2026, held at Yale University.",
      category: "Hackathon",
      certificateImage: null,
      certificatePlaceholderLabel: "BlueQubit 2026 (Yale) Certificate Placeholder",
    },
    {
      id: "stanford-probability-ai-2026",
      title: "Stanford University – Probability for AI",
      issuer: "Stanford University",
      date: "2026",
      highlight: "Section Leader",
      description:
        "Mentored international students as Section Leader, guiding learners to understand the probability behind modern AI.",
      category: "Mentorship",
      certificateImage: null,
      certificatePlaceholderLabel: "Stanford Probability for AI Certificate Placeholder",
    },
    {
      id: "stanford-cip-2026",
      title: "Stanford University – Code in Place & Code in Place X",
      issuer: "Stanford University",
      date: "2026",
      highlight: "Section Leader",
      description:
        "Served as Section Leader for both Code in Place 2026 and the AI-integrated Code in Place X 2026 programming courses.",
      category: "Mentorship",
      certificateImage: null,
      certificatePlaceholderLabel: "Code in Place / X 2026 Certificate Placeholder",
    },
    {
      id: "qhack-2026",
      title: "QHack 2026 Quantum Competition",
      issuer: "Xanadu & PennyLane",
      date: "Oct 16–23, 2026",
      highlight: "Participant",
      description:
        "Participated in QHack 2026, an international quantum computing competition powered by Xanadu and PennyLane.",
      category: "Hackathon",
      certificateImage: null,
      certificatePlaceholderLabel: "QHack 2026 Certificate Placeholder",
    },
    {
      id: "devlaunch-2026",
      title: "DevLaunch Hackathon 2026",
      issuer: "ICodeGuru & WPBrigade",
      date: "2026",
      highlight: "Quantum Tunneling Calc",
      description:
        "Designed and built a quantum tunneling calculator during the DevLaunch Hackathon 2026.",
      category: "Hackathon",
      certificateImage: null,
      certificatePlaceholderLabel: "DevLaunch Hackathon 2026 Certificate Placeholder",
    },
    {
      id: "nasa-space-apps-2025-2026",
      title: "NASA Space Apps Challenge",
      issuer: "NASA International Space Apps",
      date: "2025 & 2026",
      highlight: "Galactic Problem Solver",
      description:
        "Participated in both 2025 and 2026, earning the Galactic Problem Solver Certificate for Earth observation problem-solving.",
      category: "Hackathon",
      certificateImage: null,
      certificatePlaceholderLabel: "NASA Space Apps Certificate Placeholder",
    },
    {
      id: "harvard-cs50-puzzle-day",
      title: "Harvard CS50x Puzzle Day",
      issuer: "Harvard University (CS50)",
      date: "2024 · 2025 · 2026",
      highlight: "Team Lead (3×)",
      description:
        "Led teams in the Harvard CS50x Puzzle Day across 2024, 2025, and 2026, tackling collaborative logic puzzles.",
      category: "Challenge",
      certificateImage: null,
      certificatePlaceholderLabel: "CS50x Puzzle Day Certificates Placeholder",
    },
    {
      id: "qasm-challenge",
      title: "QASM Programming Challenge",
      issuer: "Quantum Computing Challenge",
      date: "2026",
      highlight: "Score: 9 / 10",
      description:
        "Achieved 9/10 in a QASM challenge testing quantum circuit construction, gate logic, and accurate execution.",
      category: "Challenge",
      certificateImage: null,
      certificatePlaceholderLabel: "QASM Challenge Result Placeholder",
    },
    {
      id: "qbronze-2026",
      title: "QBronze Quantum Workshop",
      issuer: "QWorld / QBronze",
      date: "March 2026",
      highlight: "Completed",
      description:
        "Completed hands-on introductory training in quantum programming, qubits, quantum gates, and foundational algorithms.",
      category: "School",
      certificateImage: null,
      certificatePlaceholderLabel: "QBronze March 2026 Certificate Placeholder",
    },
    {
      id: "iqm-winter-school-2025",
      title: "IQM Winter School",
      issuer: "IQM Quantum Computers",
      date: "December 2025",
      highlight: "Participant",
      description:
        "Participated in the IQM Winter School focused on contemporary quantum computing concepts, systems, and applications.",
      category: "School",
      certificateImage: null,
      certificatePlaceholderLabel: "IQM Winter School 2025 Certificate Placeholder",
    },
    {
      id: "aspire-leaders-program",
      title: "Aspire Leaders Program",
      issuer: "Aspire Institute",
      date: "September 2026",
      highlight: "40 Hours Completed",
      description:
        "Completed the 40-hour global leadership program focused on critical thinking, communication, and community impact.",
      category: "Leadership",
      certificateImage: null,
      certificatePlaceholderLabel: "Aspire Leaders Certificate Placeholder",
    },
    {
      id: "world-without-waste-2021",
      title: "World Without Waste",
      issuer: "Community Service Initiative",
      date: "March 2021",
      highlight: "40 Service Hours",
      description:
        "Completed 40 hours collecting plastic for recycling and designing awareness-raising content to engage the community.",
      category: "Leadership",
      certificateImage: null,
      certificatePlaceholderLabel: "World Without Waste Certificate Placeholder",
    },
  ],

  teachingPillars: [
    {
      title: "Global Programming & AI Mentorship",
      audience: "Stanford · ICodeGuru",
      description:
        "Mentoring international learners in Python, Code in Place X, and Probability for AI — and teaching ML foundations to natural science students.",
      icon: "code",
    },
    {
      title: "Tutot Tech Academy",
      audience: "Grades 9–12 · O & A Level",
      description:
        "Founded and managing an academy teaching Mathematics, Physics, Chemistry, Computer Science, and Statistics with intuition-first explanations.",
      icon: "book",
    },
    {
      title: "Volunteer Teaching",
      audience: "Udaan Camp · Qalam Moment",
      description:
        "Supporting young learners in Grades 1–8 from underserved households through interactive lessons and encouraging weekend classrooms.",
      icon: "heart",
    },
    {
      title: "Community Welfare & Outreach",
      audience: "Aga Khan Social Welfare Board",
      description:
        "Supported 52 out-of-school children, 100+ medical cases, 50+ job placements, 100+ household assessments, and 8 families on poverty elimination.",
      icon: "users",
    },
    {
      title: "International Collaboration",
      audience: "Hackathons & Learning Teams",
      description:
        "Leading teams in Harvard CS50x Puzzle Day (2024–2026) and collaborating across time zones in NASA Space Apps, BlueQubit, and QHack.",
      icon: "globe",
    },
  ],
};
