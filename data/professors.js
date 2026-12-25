// Indian Scientists & Professors Data
// Curated profiles covering all 23 institutions in data/institutions.js
// plus Nobel Laureates and Fields Medalists of Indian origin.
// Note: Only verified DOIs/links are included. Add Google Scholar, ORCID, and
// additional publication links via the Admin Panel (admin.html).

window.PROFESSORS_DATA = [
  // ── Historical Pioneers & Nobel / Fields Laureates ────────────────────────
  {
    id: "cv-raman",
    name: "C.V. Raman",
    institution: "iacs",
    department: "Physics",
    designation: "Nobel Laureate & Former Director, IISc / Founder, RRI",
    photo: "",
    born: "1888–1970",
    bio: "Sir Chandrasekhara Venkata Raman discovered the inelastic scattering of light (the Raman Effect) in 1928 while working at IACS Kolkata. He won the 1930 Nobel Prize in Physics—the first Asian to receive a Nobel Prize in any branch of science—and later served as Director of IISc and founded the Raman Research Institute.",
    researchAreas: ["Light Scattering", "Raman Spectroscopy", "Acoustics", "Optics"],
    awards: [
      { name: "Nobel Prize in Physics", year: 1930 },
      { name: "Bharat Ratna", year: 1954 },
      { name: "Fellow of the Royal Society (FRS)", year: 1924 },
      { name: "Lenin Peace Prize", year: 1957 }
    ],
    keyPapers: [
      {
        title: "A New Type of Secondary Radiation (with K.S. Krishnan)",
        journal: "Nature, Vol. 121, pp. 501–502",
        year: 1928,
        link: "https://doi.org/10.1038/121501c0"
      }
    ],
    googleScholar: "",
    institutionalPage: "https://www.iacs.res.in",
    orcid: "",
    education: ["M.A., Presidency College, Madras, 1907", "B.A., Presidency College, Madras, 1904"]
  },
  {
    id: "subrahmanyan-chandrasekhar",
    name: "Subrahmanyan Chandrasekhar",
    institution: "iisc",
    department: "Astrophysics",
    designation: "Nobel Laureate (Indian-American Astrophysicist)",
    photo: "",
    born: "1910–1995",
    bio: "Indian-American astrophysicist who determined the maximum mass of a stable white dwarf star—now known as the Chandrasekhar Limit—and conducted seminal studies of stellar structure, black holes, and radiative transfer. He shared the 1983 Nobel Prize in Physics.",
    researchAreas: ["Stellar Evolution", "White Dwarfs", "Black Holes", "Radiative Transfer"],
    awards: [
      { name: "Nobel Prize in Physics", year: 1983 },
      { name: "Padma Vibhushan", year: 1968 },
      { name: "National Medal of Science (USA)", year: 1966 },
      { name: "Copley Medal", year: 1984 }
    ],
    keyPapers: [
      {
        title: "The Maximum Mass of Ideal White Dwarfs",
        journal: "The Astrophysical Journal, Vol. 74",
        year: 1931,
        link: ""
      }
    ],
    googleScholar: "",
    institutionalPage: "",
    orcid: "",
    education: ["Ph.D., University of Cambridge, 1933", "B.Sc. (Hons), Presidency College, Madras, 1930"]
  },
  {
    id: "har-gobind-khorana",
    name: "Har Gobind Khorana",
    institution: "iisc",
    department: "Biological Sciences",
    designation: "Nobel Laureate (Indian-American Biochemist)",
    photo: "",
    born: "1922–2011",
    bio: "Indian-American biochemist who shared the 1968 Nobel Prize in Physiology or Medicine with Marshall W. Nirenberg and Robert W. Holley for research showing how the order of nucleotides in nucleic acids governs the synthesis of cellular proteins. He also constructed the first synthetic gene.",
    researchAreas: ["Molecular Biology", "Genetic Code", "Nucleic Acid Synthesis", "Biochemistry"],
    awards: [
      { name: "Nobel Prize in Physiology or Medicine", year: 1968 },
      { name: "Padma Vibhushan", year: 1969 },
      { name: "Albert Lasker Basic Medical Research Award", year: 1968 },
      { name: "National Medal of Science (USA)", year: 1987 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "",
    orcid: "",
    education: ["Ph.D., University of Liverpool, 1948", "M.Sc., University of the Punjab, 1945"]
  },
  {
    id: "venkatraman-ramakrishnan",
    name: "Venkatraman Ramakrishnan",
    institution: "iisc",
    department: "Biological Sciences",
    designation: "Nobel Laureate & Former President, Royal Society",
    photo: "",
    born: "1952",
    bio: "Indian-born British-American structural biologist who shared the 2009 Nobel Prize in Chemistry for determining the atomic structure and function of the ribosome. He served as President of the Royal Society from 2015 to 2020.",
    researchAreas: ["Structural Biology", "Ribosome", "X-ray Crystallography", "Cryo-EM"],
    awards: [
      { name: "Nobel Prize in Chemistry", year: 2009 },
      { name: "Padma Vibhushan", year: 2010 },
      { name: "Fellow of the Royal Society (FRS)", year: 2003 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "",
    orcid: "",
    education: ["Ph.D., Ohio University, 1976", "B.Sc., Maharaja Sayajirao University of Baroda, 1971"]
  },
  {
    id: "manjul-bhargava",
    name: "Manjul Bhargava",
    institution: "tifr",
    department: "Mathematics",
    designation: "Fields Medalist & R. Brandon Fradd Professor, Princeton",
    photo: "",
    born: "1974",
    bio: "Canadian-American mathematician of Indian origin awarded the 2014 Fields Medal for developing powerful new methods in the geometry of numbers, including higher composition laws for quadratic forms. He has maintained close academic ties with Indian mathematical institutions including TIFR.",
    researchAreas: ["Number Theory", "Geometry of Numbers", "Arithmetic Geometry", "Elliptic Curves"],
    awards: [
      { name: "Fields Medal", year: 2014 },
      { name: "Padma Bhushan", year: 2015 },
      { name: "Infosys Prize in Mathematical Sciences", year: 2012 },
      { name: "Fellow of the Royal Society (FRS)", year: 2019 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "",
    orcid: "",
    education: ["Ph.D., Princeton University, 2001", "B.A., Harvard University, 1996"]
  },
  {
    id: "akshay-venkatesh",
    name: "Akshay Venkatesh",
    institution: "tifr",
    department: "Mathematics",
    designation: "Fields Medalist & Professor, IAS Princeton",
    photo: "",
    born: "1981",
    bio: "Indian-Australian mathematician awarded the 2018 Fields Medal for his synthesis of analytic number theory, homogeneous dynamics, topology, and representation theory. He is a professor at the Institute for Advanced Study in Princeton.",
    researchAreas: ["Analytic Number Theory", "Homogeneous Dynamics", "Topology", "Representation Theory"],
    awards: [
      { name: "Fields Medal", year: 2018 },
      { name: "Infosys Prize in Mathematical Sciences", year: 2016 },
      { name: "Ostrowski Prize", year: 2017 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "",
    orcid: "",
    education: ["Ph.D., Princeton University, 2002", "B.Sc. (Hons), University of Western Australia, 1997"]
  },
  {
    id: "satyendra-nath-bose",
    name: "Satyendra Nath Bose",
    institution: "iacs",
    department: "Physics",
    designation: "Theoretical Physicist (Pioneer of Bose-Einstein Statistics)",
    photo: "",
    born: "1894–1974",
    bio: "Indian theoretical physicist best known for his 1924 derivation of Planck's black-body radiation law treating photons as indistinguishable particles. Albert Einstein translated and extended the work, laying the foundation for Bose-Einstein statistics and the class of particles named bosons.",
    researchAreas: ["Quantum Statistics", "Theoretical Physics", "Mathematical Physics"],
    awards: [
      { name: "Padma Vibhushan", year: 1954 },
      { name: "Fellow of the Royal Society (FRS)", year: 1958 }
    ],
    keyPapers: [
      {
        title: "Plancks Gesetz und Lichtquantenhypothese",
        journal: "Zeitschrift für Physik, Vol. 26",
        year: 1924,
        link: ""
      }
    ],
    googleScholar: "",
    institutionalPage: "",
    orcid: "",
    education: ["M.Sc., University of Calcutta, 1915", "B.Sc., Presidency College, Calcutta, 1913"]
  },
  {
    id: "meghnad-saha",
    name: "Meghnad Saha",
    institution: "iacs",
    department: "Physics",
    designation: "Astrophysicist (Creator of the Saha Ionization Equation)",
    photo: "",
    born: "1893–1956",
    bio: "Indian astrophysicist who formulated the Saha ionization equation in 1920, relating the ionization state of a gas to temperature and pressure and transforming stellar spectroscopy. He later founded the Institute of Nuclear Physics in Kolkata and led IACS modernization.",
    researchAreas: ["Astrophysics", "Thermal Ionization", "Stellar Spectroscopy", "Nuclear Physics"],
    awards: [
      { name: "Fellow of the Royal Society (FRS)", year: 1927 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "",
    orcid: "",
    education: ["D.Sc., University of Calcutta, 1919", "M.Sc., Presidency College, Calcutta, 1915"]
  },
  {
    id: "homi-j-bhabha",
    name: "Homi J. Bhabha",
    institution: "tifr",
    department: "Theoretical Physics",
    designation: "Founder-Director, TIFR & Father of India's Nuclear Programme",
    photo: "",
    born: "1909–1966",
    bio: "Theoretical physicist who described electron-positron scattering (Bhabha scattering) and cascade theory of cosmic rays. He founded both the Tata Institute of Fundamental Research (1945) and the Atomic Energy Establishment at Trombay (later BARC).",
    researchAreas: ["Quantum Electrodynamics", "Cosmic Rays", "Nuclear Physics"],
    awards: [
      { name: "Padma Bhushan", year: 1954 },
      { name: "Fellow of the Royal Society (FRS)", year: 1941 },
      { name: "Adams Prize", year: 1942 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.tifr.res.in",
    orcid: "",
    education: ["Ph.D., University of Cambridge, 1935", "B.A., Gonville and Caius College, Cambridge, 1930"]
  },
  {
    id: "vikram-sarabhai",
    name: "Vikram Sarabhai",
    institution: "prl",
    department: "Space & Atmospheric Sciences",
    designation: "Founder, PRL & Father of the Indian Space Programme",
    photo: "",
    born: "1919–1971",
    bio: "Physicist and visionary institution builder who founded the Physical Research Laboratory (1947) in Ahmedabad and led the establishment of the Indian National Committee for Space Research, which evolved into ISRO.",
    researchAreas: ["Cosmic Rays", "Space Science", "Atmospheric Physics"],
    awards: [
      { name: "Padma Vibhushan (Posthumous)", year: 1972 },
      { name: "Padma Bhushan", year: 1966 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 1962 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.prl.res.in",
    orcid: "",
    education: ["Ph.D., University of Cambridge, 1947"]
  },
  {
    id: "apj-abdul-kalam",
    name: "A.P.J. Abdul Kalam",
    institution: "iisc",
    department: "Aerospace Engineering",
    designation: "Aerospace Scientist & 11th President of India",
    photo: "",
    born: "1931–2015",
    bio: "Aerospace scientist who led the development of India's SLV-III satellite launch vehicle at ISRO and the Integrated Guided Missile Development Programme at DRDO before serving as the 11th President of India (2002–2007).",
    researchAreas: ["Aerospace Engineering", "Launch Vehicles", "Missile Systems"],
    awards: [
      { name: "Bharat Ratna", year: 1997 },
      { name: "Padma Vibhushan", year: 1990 },
      { name: "Padma Bhushan", year: 1981 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "",
    orcid: "",
    education: ["Aerospace Engineering, Madras Institute of Technology, 1960", "B.Sc., St. Joseph's College, Tiruchirappalli, 1954"]
  },
  {
    id: "ms-swaminathan",
    name: "M.S. Swaminathan",
    institution: "iisc",
    department: "Biological Sciences",
    designation: "Agricultural Scientist (Architect of India's Green Revolution)",
    photo: "",
    born: "1925–2023",
    bio: "Geneticist and agronomist widely hailed as the principal architect of India's Green Revolution, whose work developing and introducing high-yielding wheat and rice varieties transformed Indian food security. He was posthumously conferred the Bharat Ratna in 2024.",
    researchAreas: ["Genetics", "Agronomy", "Crop Improvement", "Sustainable Agriculture"],
    awards: [
      { name: "Bharat Ratna (Posthumous)", year: 2024 },
      { name: "Padma Vibhushan", year: 1989 },
      { name: "World Food Prize", year: 1987 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 1961 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "",
    orcid: "",
    education: ["Ph.D., University of Cambridge, 1952", "M.Sc., Indian Agricultural Research Institute"]
  },
  {
    id: "pc-mahalanobis",
    name: "P.C. Mahalanobis",
    institution: "isi",
    department: "Statistics",
    designation: "Founder, Indian Statistical Institute",
    photo: "",
    born: "1893–1972",
    bio: "Prasanta Chandra Mahalanobis founded the Indian Statistical Institute (1931) and introduced the Mahalanobis distance, large-scale sample survey methodology, and statistical foundations for national economic planning.",
    researchAreas: ["Statistics", "Multivariate Analysis", "Sample Surveys", "Econometrics"],
    awards: [
      { name: "Padma Vibhushan", year: 1968 },
      { name: "Fellow of the Royal Society (FRS)", year: 1945 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.isical.ac.in",
    orcid: "",
    education: ["M.A., King's College, Cambridge", "B.Sc., Presidency College, Calcutta, 1912"]
  },
  {
    id: "cr-rao",
    name: "C.R. Rao",
    institution: "isi",
    department: "Statistics",
    designation: "Statistician & Former Director, ISI",
    photo: "",
    born: "1920–2023",
    bio: "Calyampudi Radhakrishna Rao was a foundational figure in modern statistics, celebrated for the Cramér–Rao bound, the Rao–Blackwell theorem, orthogonal arrays, and score tests. He received the 2023 International Prize in Statistics.",
    researchAreas: ["Mathematical Statistics", "Multivariate Analysis", "Design of Experiments", "Information Geometry"],
    awards: [
      { name: "International Prize in Statistics", year: 2023 },
      { name: "Padma Vibhushan", year: 2001 },
      { name: "National Medal of Science (USA)", year: 2002 },
      { name: "Padma Bhushan", year: 1968 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.isical.ac.in",
    orcid: "",
    education: ["Ph.D., University of Cambridge, 1948", "M.A., University of Calcutta, 1943"]
  },
  {
    id: "jayant-narlikar",
    name: "Jayant Vishnu Narlikar",
    institution: "tifr",
    department: "Astronomy & Astrophysics",
    designation: "Cosmologist & Founding Director, IUCAA",
    photo: "",
    born: "1938–2025",
    bio: "Renowned astrophysicist and cosmologist who co-developed the Hoyle–Narlikar conformal gravity theory and founded the Inter-University Centre for Astronomy and Astrophysics (IUCAA) in Pune after serving at TIFR. He was posthumously honored with the Rashtriya Vigyan Puraskar Vigyan Ratna in 2025.",
    researchAreas: ["Cosmology", "Astrophysics", "Gravitation", "Science Communication"],
    awards: [
      { name: "Rashtriya Vigyan Puraskar (Vigyan Ratna, Posthumous)", year: 2025 },
      { name: "Padma Vibhushan", year: 2004 },
      { name: "Padma Bhushan", year: 1965 },
      { name: "UNESCO Kalinga Prize", year: 1996 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "",
    orcid: "",
    education: ["Ph.D., University of Cambridge, 1963", "B.Sc., Banaras Hindu University, 1957"]
  },
  {
    id: "govindarajan-padmanabhan",
    name: "Govindarajan Padmanabhan",
    institution: "iisc",
    department: "Molecular Biophysics",
    designation: "Former Director, IISc & Biochemist",
    photo: "",
    born: "1938",
    bio: "Pioneering Indian biochemist and former Director of the Indian Institute of Science, recognized for his foundational work on eukaryotic gene regulation and the malaria parasite heme biosynthetic pathway. He received the inaugural Rashtriya Vigyan Puraskar Vigyan Ratna in 2024.",
    researchAreas: ["Molecular Biology", "Biochemistry", "Malaria Research", "Biotechnology"],
    awards: [
      { name: "Rashtriya Vigyan Puraskar (Vigyan Ratna)", year: 2024 },
      { name: "Padma Bhushan", year: 2003 },
      { name: "Padma Shri", year: 1991 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 1983 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://iisc.ac.in",
    orcid: "",
    education: ["Ph.D., Indian Institute of Science, 1966"]
  },
  {
    id: "gagandeep-kang",
    name: "Gagandeep Kang",
    institution: "iisc",
    department: "Microbiology & Cell Biology",
    designation: "Virologist & Public Health Researcher",
    photo: "",
    born: "1962",
    bio: "Physician-scientist and virologist renowned for her research on enteric infections, rotavirus vaccines, and public health in India. In 2019 she became the first Indian woman elected a Fellow of the Royal Society (FRS).",
    researchAreas: ["Virology", "Vaccines", "Enteric Infections", "Public Health"],
    awards: [
      { name: "Fellow of the Royal Society (FRS)", year: 2019 },
      { name: "Infosys Prize in Life Sciences", year: 2016 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "",
    orcid: "",
    education: ["Ph.D., Christian Medical College, Vellore", "M.D., Christian Medical College, Vellore", "M.B.B.S., CMC Vellore"]
  },

  // ── IISc Bangalore ────────────────────────────────────────────────────────
  {
    id: "govindan-rangarajan",
    name: "Govindan Rangarajan",
    institution: "iisc",
    department: "Mathematics",
    designation: "Director, Indian Institute of Science",
    photo: "",
    born: "",
    bio: "Mathematician serving as the Director of the Indian Institute of Science (IISc), Bengaluru. His research spans nonlinear dynamics, chaos theory, and time series analysis with applications to neuroscience and geophysics.",
    researchAreas: ["Nonlinear Dynamics", "Chaos Theory", "Time Series Analysis", "Mathematical Neuroscience"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://iisc.ac.in",
    orcid: "",
    education: ["Ph.D., University of Maryland, College Park", "M.Sc. (Hons), BITS Pilani"]
  },
  {
    id: "rahul-pandit",
    name: "Rahul Pandit",
    institution: "iisc",
    department: "Physics",
    designation: "Professor, Department of Physics",
    photo: "",
    born: "",
    bio: "Theoretical condensed matter and statistical physicist at IISc Bengaluru, widely recognized for computational and theoretical studies of fluid turbulence, nonlinear dynamics, and phase transitions.",
    researchAreas: ["Statistical Mechanics", "Turbulence", "Nonlinear Dynamics", "Condensed Matter Physics"],
    awards: [
      { name: "Shanti Swarup Bhatnagar Prize", year: 2001 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://iisc.ac.in",
    orcid: "",
    education: ["Ph.D., University of Illinois Urbana-Champaign"]
  },

  // ── JNCASR Bangalore ──────────────────────────────────────────────────────
  {
    id: "cnr-rao",
    name: "C.N.R. Rao",
    institution: "jncasr",
    department: "Chemistry & Physics of Materials",
    designation: "Honorary President & Linus Pauling Research Professor",
    photo: "",
    born: "1934",
    bio: "Chintamani Nagesa Ramachandra Rao is one of the world's foremost solid-state and materials chemists, founding Honorary President of JNCASR and former Director of IISc. He was awarded the Bharat Ratna in 2014 for his decades of contributions to chemistry and Indian science.",
    researchAreas: ["Solid State Chemistry", "Materials Science", "Nanomaterials", "2D Materials"],
    awards: [
      { name: "Bharat Ratna", year: 2014 },
      { name: "Padma Vibhushan", year: 1985 },
      { name: "Padma Shri", year: 1974 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 1968 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.jncasr.ac.in",
    orcid: "",
    education: ["D.Sc., University of Mysore, 1961", "Ph.D., Purdue University, 1958", "M.Sc., Banaras Hindu University, 1953"]
  },
  {
    id: "shobhana-narasimhan",
    name: "Shobhana Narasimhan",
    institution: "jncasr",
    department: "Theoretical Sciences",
    designation: "Professor, Theoretical Sciences Unit",
    photo: "",
    born: "",
    bio: "Computational condensed matter physicist at JNCASR Bengaluru specializing in density functional theory studies of metal surfaces, nanostructures, and rational catalyst design. She is a strong advocate for women in science.",
    researchAreas: ["Computational Nanoscience", "Density Functional Theory", "Surface Physics", "Catalysis"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.jncasr.ac.in",
    orcid: "",
    education: ["Ph.D., Harvard University", "M.Sc., IIT Bombay"]
  },
  {
    id: "jayant-udgaonkar",
    name: "Jayant B. Udgaonkar",
    institution: "jncasr",
    department: "Molecular Biology & Genetics",
    designation: "Molecular Biophysicist & Former Director, IISER Pune",
    photo: "",
    born: "",
    bio: "Biophysicist renowned for studies of protein folding, unfolding, and aggregation using rapid kinetics and spectroscopy. Previously at NCBS-TIFR and Director of IISER Pune, he received the Rashtriya Vigyan Puraskar Vigyan Shri in 2024.",
    researchAreas: ["Protein Folding", "Molecular Biophysics", "Aggregation Dynamics"],
    awards: [
      { name: "Rashtriya Vigyan Puraskar (Vigyan Shri)", year: 2024 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 2000 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.jncasr.ac.in",
    orcid: "",
    education: ["Ph.D., Cornell University"]
  },

  // ── TIFR (Mumbai, ICTS & NCBS Bengaluru) ──────────────────────────────────
  {
    id: "ashoke-sen",
    name: "Ashoke Sen",
    institution: "tifr",
    department: "Theoretical Physics",
    designation: "ICTS-Infosys Madhava Chair Professor, ICTS-TIFR",
    photo: "",
    born: "1956",
    bio: "Renowned theoretical physicist known for pioneering contributions to string theory, including strong–weak duality (S-duality), tachyon condensation, and black hole entropy. Formerly at HRI Prayagraj, he serves at ICTS-TIFR Bengaluru and became the first Indian recipient of the Oskar Klein Medal in 2026.",
    researchAreas: ["String Theory", "Quantum Field Theory", "Black Hole Physics", "S-Duality"],
    awards: [
      { name: "Oskar Klein Medal", year: 2026 },
      { name: "Padma Bhushan", year: 2013 },
      { name: "Breakthrough Prize in Fundamental Physics", year: 2012 },
      { name: "Infosys Prize in Mathematical Sciences", year: 2009 },
      { name: "Fellow of the Royal Society (FRS)", year: 1998 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.icts.res.in",
    orcid: "",
    education: ["Ph.D., Stony Brook University, 1982", "M.Sc., IIT Kanpur, 1978", "B.Sc., Presidency College, Calcutta, 1975"]
  },
  {
    id: "sandip-trivedi",
    name: "Sandip Trivedi",
    institution: "tifr",
    department: "Theoretical Physics",
    designation: "Professor & Former Director, TIFR Mumbai",
    photo: "",
    born: "1963",
    bio: "Theoretical physicist and former Director of the Tata Institute of Fundamental Research, Mumbai. His research explores string theory, cosmology, black hole physics, and the KKLT construction of de Sitter vacua.",
    researchAreas: ["String Theory", "Cosmology", "Quantum Gravity", "Particle Physics"],
    awards: [
      { name: "Infosys Prize in Physical Sciences", year: 2010 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 2005 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.tifr.res.in",
    orcid: "",
    education: ["Ph.D., California Institute of Technology, 1990", "M.Sc., IIT Kanpur, 1985"]
  },
  {
    id: "rajesh-gopakumar",
    name: "Rajesh Gopakumar",
    institution: "tifr",
    department: "Theoretical Physics",
    designation: "Director, ICTS-TIFR Bengaluru",
    photo: "",
    born: "1968",
    bio: "String theorist and Director of the International Centre for Theoretical Sciences (ICTS-TIFR) in Bengaluru. He is known for topological string theory and the Gopakumar–Vafa invariants.",
    researchAreas: ["String Theory", "Topological Field Theory", "AdS/CFT Correspondence"],
    awards: [
      { name: "Shanti Swarup Bhatnagar Prize", year: 2009 },
      { name: "TWAS Prize in Physics", year: 2013 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.icts.res.in",
    orcid: "",
    education: ["Ph.D., Princeton University, 1997", "M.Sc., IIT Kanpur, 1992"]
  },
  {
    id: "mahan-mj",
    name: "Mahan Mj",
    institution: "tifr",
    department: "Mathematics",
    designation: "Professor, School of Mathematics, TIFR Mumbai",
    photo: "",
    born: "1968",
    bio: "Mathematician (Swami Vidyanathananda) at TIFR Mumbai celebrated for proving the Cannon–Thurston conjecture and advancing hyperbolic geometry, geometric group theory, and low-dimensional topology. He received the Rashtriya Vigyan Puraskar Vigyan Shri in 2025.",
    researchAreas: ["Hyperbolic Geometry", "Geometric Group Theory", "Low-Dimensional Topology"],
    awards: [
      { name: "Rashtriya Vigyan Puraskar (Vigyan Shri)", year: 2025 },
      { name: "Infosys Prize in Mathematical Sciences", year: 2015 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 2011 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.tifr.res.in",
    orcid: "",
    education: ["Ph.D., University of California, Berkeley, 1997", "M.Sc., IIT Kanpur, 1992"]
  },
  {
    id: "sabyasachi-mukherjee",
    name: "Sabyasachi Mukherjee",
    institution: "tifr",
    department: "Mathematics",
    designation: "Associate Professor, School of Mathematics, TIFR Mumbai",
    photo: "",
    born: "",
    bio: "Mathematician at TIFR Mumbai awarded the Infosys Prize 2025 in Mathematical Sciences and the 2025 Vigyan Yuva-Shanti Swarup Bhatnagar award for deep work linking complex dynamics with Kleinian group theory.",
    researchAreas: ["Complex Dynamics", "Kleinian Groups", "Conformal Geometry"],
    awards: [
      { name: "Infosys Prize in Mathematical Sciences", year: 2025 },
      { name: "Rashtriya Vigyan Puraskar (Vigyan Yuva-SSB)", year: 2025 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.tifr.res.in",
    orcid: "",
    education: []
  },
  {
    id: "anjana-badrinarayanan",
    name: "Anjana Badrinarayanan",
    institution: "tifr",
    department: "Biological Sciences",
    designation: "Associate Professor, NCBS-TIFR Bengaluru",
    photo: "",
    born: "",
    bio: "Cell biologist at the National Centre for Biological Sciences (NCBS-TIFR) awarded the Infosys Prize 2025 in Life Sciences for pioneering discoveries into genome maintenance, DNA repair mechanisms, and cellular stability.",
    researchAreas: ["DNA Repair", "Genome Maintenance", "Cell Biology", "Live-Cell Imaging"],
    awards: [
      { name: "Infosys Prize in Life Sciences", year: 2025 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.tifr.res.in",
    orcid: "",
    education: []
  },
  {
    id: "riddhipratim-basu",
    name: "Riddhipratim Basu",
    institution: "tifr",
    department: "Mathematics",
    designation: "Associate Professor, ICTS-TIFR Bengaluru",
    photo: "",
    born: "",
    bio: "Probability theorist at ICTS-TIFR Bengaluru awarded the Infosys Prize 2026 in Mathematical Sciences for exceptional contributions to probability theory, stochastic processes, and statistical physics, including resolving the slow-bond problem.",
    researchAreas: ["Probability Theory", "Stochastic Processes", "Statistical Physics", "Last Passage Percolation"],
    awards: [
      { name: "Infosys Prize in Mathematical Sciences", year: 2026 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.icts.res.in",
    orcid: "",
    education: ["Ph.D., University of California, Berkeley"]
  },

  // ── IISERs (All 7) ────────────────────────────────────────────────────────
  {
    id: "ls-shashidhara",
    name: "L.S. Shashidhara",
    institution: "iiser-pune",
    department: "Biology",
    designation: "Founding Faculty, IISER Pune & Director, NCBS-TIFR",
    photo: "",
    born: "",
    bio: "Developmental biologist and geneticist who helped establish the Biology program at IISER Pune before becoming Director of NCBS-TIFR. His work studies evolutionary developmental biology, limb/wing patterning in Drosophila, and cancer biology.",
    researchAreas: ["Developmental Biology", "Genetics", "Evolutionary Biology", "Cancer Biology"],
    awards: [
      { name: "Shanti Swarup Bhatnagar Prize", year: 2008 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iiserpune.ac.in",
    orcid: "",
    education: ["Ph.D., University of Cambridge, 1991"]
  },
  {
    id: "kn-ganesh",
    name: "K.N. Ganesh",
    institution: "iiser-tirupati",
    department: "Chemistry",
    designation: "Founding Director, IISER Pune & IISER Tirupati",
    photo: "",
    born: "",
    bio: "Organic and bio-organic chemist renowned for pioneering studies on peptide nucleic acids (PNAs) and the chemical biology of nucleic acids. He served as the founding Director of both IISER Pune and IISER Tirupati.",
    researchAreas: ["Bio-organic Chemistry", "Peptide Nucleic Acids", "Nucleic Acid Chemistry"],
    awards: [
      { name: "Padma Shri", year: 2023 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 1998 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iisertirupati.ac.in",
    orcid: "",
    education: ["Ph.D., University of Cambridge", "Ph.D., University of Delhi"]
  },
  {
    id: "rahul-banerjee",
    name: "Rahul Banerjee",
    institution: "iiser-kolkata",
    department: "Chemical Sciences",
    designation: "Professor, Department of Chemical Sciences",
    photo: "",
    born: "",
    bio: "Materials chemist at IISER Kolkata internationally recognized for pioneering research on covalent organic frameworks (COFs), metal–organic frameworks (MOFs), and porous crystalline materials for clean energy and gas storage.",
    researchAreas: ["Covalent Organic Frameworks", "Metal-Organic Frameworks", "Porous Materials", "Clean Energy"],
    awards: [
      { name: "Shanti Swarup Bhatnagar Prize", year: 2018 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iiserkol.ac.in",
    orcid: "",
    education: ["Ph.D., University of Hyderabad"]
  },
  {
    id: "dibyendu-nandi",
    name: "Dibyendu Nandi",
    institution: "iiser-kolkata",
    department: "Physical Sciences",
    designation: "Professor, Department of Physical Sciences",
    photo: "",
    born: "",
    bio: "Astrophysicist and solar physicist at IISER Kolkata known internationally for research on the solar dynamo, magnetic activity cycles, and space weather forecasting.",
    researchAreas: ["Solar Physics", "Space Weather", "Astrophysics", "Magnetohydrodynamics"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iiserkol.ac.in",
    orcid: "",
    education: ["Ph.D., Indian Institute of Science"]
  },
  {
    id: "goutam-sheet",
    name: "Goutam Sheet",
    institution: "iiser-mohali",
    department: "Physical Sciences",
    designation: "Professor, Department of Physical Sciences",
    photo: "",
    born: "",
    bio: "Experimental condensed matter physicist at IISER Mohali specializing in superconductivity, topological quantum materials, and point-contact spectroscopy.",
    researchAreas: ["Superconductivity", "Quantum Materials", "Point-Contact Spectroscopy", "Topological Matter"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iisermohali.ac.in",
    orcid: "",
    education: ["Ph.D., Tata Institute of Fundamental Research"]
  },
  {
    id: "kavita-dorai",
    name: "Kavita Dorai",
    institution: "iiser-mohali",
    department: "Physical Sciences",
    designation: "Professor, Department of Physical Sciences",
    photo: "",
    born: "",
    bio: "Physicist at IISER Mohali specializing in nuclear magnetic resonance (NMR) spectroscopy, experimental quantum computing, and quantum information processing using nuclear spins.",
    researchAreas: ["Quantum Computing", "Quantum Information", "NMR Spectroscopy"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iisermohali.ac.in",
    orcid: "",
    education: ["Ph.D., Indian Institute of Science"]
  },
  {
    id: "ravi-prakash-singh",
    name: "Ravi Prakash Singh",
    institution: "iiser-bhopal",
    department: "Physics",
    designation: "Professor, Department of Physics",
    photo: "",
    born: "",
    bio: "Experimental condensed matter physicist at IISER Bhopal leading research in unconventional superconductivity, topological insulators, and crystal growth of novel quantum materials.",
    researchAreas: ["Superconductivity", "Topological Insulators", "Quantum Materials", "Crystal Growth"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iiserb.ac.in",
    orcid: "",
    education: ["Ph.D., Tata Institute of Fundamental Research"]
  },
  {
    id: "k-george-thomas",
    name: "K. George Thomas",
    institution: "iiser-tvm",
    department: "Chemistry",
    designation: "Emeritus Professor, School of Chemistry",
    photo: "",
    born: "",
    bio: "Photochemist at IISER Thiruvananthapuram internationally acclaimed for work on photophysics, hybrid plasmonic nanomaterials, and light–matter interactions at the nanoscale.",
    researchAreas: ["Photochemistry", "Nanomaterials", "Light-Matter Interaction", "Plasmonics"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iisertvm.ac.in",
    orcid: "",
    education: []
  },
  {
    id: "ashok-kumar-ganguli",
    name: "Ashok Kumar Ganguli",
    institution: "iiser-berhampur",
    department: "Chemical Sciences",
    designation: "Director & Professor, Chemical Sciences",
    photo: "",
    born: "",
    bio: "Materials chemist serving as Director of IISER Berhampur, known for research in nanostructured oxides, solar energy conversion materials, photocatalysis, and superconductivity. Previously faculty at IIT Delhi and founding Director of INST Mohali.",
    researchAreas: ["Materials Chemistry", "Nanostructured Oxides", "Superconductors", "Photocatalysis"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iiserbpr.ac.in",
    orcid: "",
    education: ["Ph.D., Indian Institute of Science"]
  },

  // ── NISER & CEBS ──────────────────────────────────────────────────────────
  {
    id: "bedangadas-mohanty",
    name: "Bedangadas Mohanty",
    institution: "niser",
    department: "Physics",
    designation: "Professor, School of Physical Sciences",
    photo: "",
    born: "1973",
    bio: "Experimental high-energy nuclear physicist at NISER Bhubaneswar recognized for leading research on the Quark–Gluon Plasma and QCD phase diagram in heavy-ion collision experiments at RHIC and CERN.",
    researchAreas: ["High-Energy Nuclear Physics", "Quark-Gluon Plasma", "Heavy-Ion Collisions"],
    awards: [
      { name: "Shanti Swarup Bhatnagar Prize", year: 2015 },
      { name: "Infosys Prize in Physical Sciences", year: 2021 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.niser.ac.in",
    orcid: "",
    education: ["Ph.D., Institute of Physics, Bhubaneswar"]
  },
  {
    id: "ms-raghunathan",
    name: "M.S. Raghunathan",
    institution: "cebs",
    department: "Mathematics",
    designation: "Distinguished Honorary Professor",
    photo: "",
    born: "1941",
    bio: "Eminent Indian mathematician renowned for work on discrete subgroups of Lie groups, algebraic groups, and rigidity theory. Formerly Professor of Eminence at TIFR, he has played a key leadership role at UM-DAE CEBS, Mumbai.",
    researchAreas: ["Algebraic Groups", "Lie Groups", "Lattices", "Geometry"],
    awards: [
      { name: "Padma Bhushan", year: 2012 },
      { name: "Fellow of the Royal Society (FRS)", year: 2000 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 1977 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.cbs.ac.in",
    orcid: "",
    education: ["Ph.D., University of Mumbai (TIFR), 1966"]
  },
  {
    id: "sangita-bose",
    name: "Sangita Bose",
    institution: "cebs",
    department: "Physics",
    designation: "Faculty, School of Physical Sciences",
    photo: "",
    born: "",
    bio: "Experimental condensed matter physicist at UM-DAE CEBS Mumbai researching mesoscopic superconductivity and low-temperature quantum transport phenomena.",
    researchAreas: ["Superconductivity", "Low-Temperature Physics", "Condensed Matter Physics"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.cbs.ac.in",
    orcid: "",
    education: []
  },

  // ── ISI Kolkata ───────────────────────────────────────────────────────────
  {
    id: "neena-gupta",
    name: "Neena Gupta",
    institution: "isi",
    department: "Mathematics",
    designation: "Professor, Theoretical Statistics & Mathematics Unit",
    photo: "",
    born: "1984",
    bio: "Mathematician at the Indian Statistical Institute, Kolkata, celebrated for solving the long-standing Zariski Cancellation Problem in positive characteristic. She received the Infosys Prize in Mathematical Sciences in 2024 and the Shanti Swarup Bhatnagar Prize in 2019.",
    researchAreas: ["Commutative Algebra", "Affine Algebraic Geometry", "Zariski Cancellation Problem"],
    awards: [
      { name: "Infosys Prize in Mathematical Sciences", year: 2024 },
      { name: "Ramanujan Prize (ICTP)", year: 2021 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 2019 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.isical.ac.in",
    orcid: "",
    education: ["Ph.D., Indian Statistical Institute, Kolkata, 2011"]
  },

  // ── IMSc Chennai ──────────────────────────────────────────────────────────
  {
    id: "saket-saurabh",
    name: "Saket Saurabh",
    institution: "imsc",
    department: "Theoretical Computer Science",
    designation: "Professor, Theoretical Computer Science Group",
    photo: "",
    born: "",
    bio: "Theoretical computer scientist at IMSc Chennai recognized internationally for foundational contributions to parameterized complexity, kernelization, and graph algorithms. He won the Shanti Swarup Bhatnagar Prize in Mathematical Sciences in 2021.",
    researchAreas: ["Parameterized Complexity", "Graph Algorithms", "Theoretical Computer Science"],
    awards: [
      { name: "Shanti Swarup Bhatnagar Prize", year: 2021 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.imsc.res.in",
    orcid: "",
    education: ["Ph.D., Institute of Mathematical Sciences, Chennai"]
  },
  {
    id: "dishant-pancholi",
    name: "Dishant Mayurbhai Pancholi",
    institution: "imsc",
    department: "Mathematics",
    designation: "Professor, Mathematics",
    photo: "",
    born: "",
    bio: "Mathematician at IMSc Chennai awarded the 2019 Shanti Swarup Bhatnagar Prize in Mathematical Sciences for deep contributions to differential topology, specifically contact structures and symplectic geometry.",
    researchAreas: ["Contact Geometry", "Symplectic Topology", "Differential Topology"],
    awards: [
      { name: "Shanti Swarup Bhatnagar Prize", year: 2019 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.imsc.res.in",
    orcid: "",
    education: []
  },

  // ── IITs (Kanpur, Madras, Bombay, Delhi, Kharagpur) ───────────────────────
  {
    id: "manindra-agrawal",
    name: "Manindra Agrawal",
    institution: "iit-kanpur",
    department: "Mathematics & Statistics",
    designation: "Director & Professor, IIT Kanpur",
    photo: "",
    born: "1966",
    bio: "Computer scientist and Director of IIT Kanpur, best known worldwide as co-creator (with Neeraj Kayal and Nitin Saxena) of the AKS primality test, the first unconditional deterministic polynomial-time algorithm for testing primality.",
    researchAreas: ["Computational Complexity", "Number Theory", "Primality Testing", "Cryptography"],
    awards: [
      { name: "Padma Shri", year: 2013 },
      { name: "Infosys Prize in Mathematics", year: 2008 },
      { name: "Gödel Prize", year: 2006 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 2003 }
    ],
    keyPapers: [
      {
        title: "PRIMES is in P (with Neeraj Kayal and Nitin Saxena)",
        journal: "Annals of Mathematics, Vol. 160, pp. 781–793",
        year: 2004,
        link: "https://doi.org/10.4007/annals.2004.160.781"
      }
    ],
    googleScholar: "",
    institutionalPage: "https://www.iitk.ac.in",
    orcid: "",
    education: ["Ph.D., IIT Kanpur, 1991", "B.Tech., IIT Kanpur, 1986"]
  },
  {
    id: "hc-verma",
    name: "H.C. Verma",
    institution: "iit-kanpur",
    department: "Physics",
    designation: "Retired Professor of Physics & Educator",
    photo: "",
    born: "1952",
    bio: "Harish Chandra Verma is an experimental physicist and retired professor from IIT Kanpur, widely celebrated across India for authoring the two-volume textbook 'Concepts of Physics' and advancing hands-on physics education. He was awarded the Padma Shri in 2020.",
    researchAreas: ["Experimental Nuclear Physics", "Mössbauer Spectroscopy", "Physics Education"],
    awards: [
      { name: "Padma Shri", year: 2020 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iitk.ac.in",
    orcid: "",
    education: ["Ph.D., IIT Kanpur, 1980", "M.Sc., IIT Kanpur, 1977", "B.Sc., Patna Science College"]
  },
  {
    id: "thalappil-pradeep",
    name: "Thalappil Pradeep",
    institution: "iit-madras",
    department: "Chemistry",
    designation: "Institute Professor, Department of Chemistry",
    photo: "",
    born: "1963",
    bio: "Chemist at IIT Madras renowned for pioneering nanochemistry-based affordable water purification systems removing arsenic and heavy metals at scale. His honors include the Padma Shri (2020), VinFuture Prize (2022), and Rashtriya Vigyan Puraskar Vigyan Shri (2025).",
    researchAreas: ["Nanochemistry", "Clean Water Technology", "Molecular Surfaces", "Atomically Precise Clusters"],
    awards: [
      { name: "Rashtriya Vigyan Puraskar (Vigyan Shri)", year: 2025 },
      { name: "VinFuture Prize", year: 2022 },
      { name: "Padma Shri", year: 2020 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 2008 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iitm.ac.in",
    orcid: "",
    education: ["Ph.D., Indian Institute of Science, 1991"]
  },
  {
    id: "arul-lakshminarayan",
    name: "Arul Lakshminarayan",
    institution: "iit-madras",
    department: "Physics",
    designation: "Professor, Department of Physics",
    photo: "",
    born: "",
    bio: "Theoretical physicist at IIT Madras specializing in quantum information theory, quantum chaos, entanglement in many-body systems, and complex systems.",
    researchAreas: ["Quantum Information Theory", "Quantum Chaos", "Entanglement", "Complex Systems"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iitm.ac.in",
    orcid: "",
    education: ["Ph.D., Stony Brook University"]
  },
  {
    id: "k-ramasubramanian",
    name: "K. Ramasubramanian",
    institution: "iit-bombay",
    department: "Mathematics",
    designation: "Professor, Cell for Indian Science and Technology in Sanskrit",
    photo: "",
    born: "",
    bio: "Scholar at IIT Bombay widely recognized for research in the history of Indian mathematics and astronomy, bridging classical Sanskrit mathematical treatises with modern analysis.",
    researchAreas: ["History of Indian Mathematics", "History of Astronomy", "Theoretical Physics"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iitb.ac.in",
    orcid: "",
    education: ["Ph.D., University of Madras"]
  },
  {
    id: "amita-das",
    name: "Amita Das",
    institution: "iit-delhi",
    department: "Physics",
    designation: "Professor, Department of Physics",
    photo: "",
    born: "",
    bio: "Theoretical and computational physicist at IIT Delhi recognized for research in plasma physics, nonlinear dynamics, laser–plasma interactions, and collective phenomena.",
    researchAreas: ["Plasma Physics", "Nonlinear Dynamics", "Laser-Plasma Interactions"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://home.iitd.ac.in",
    orcid: "",
    education: []
  },
  {
    id: "iit-kgp-suman-chakraborty",
    name: "Suman Chakraborty",
    institution: "iit-kharagpur",
    department: "Mechanical Engineering",
    designation: "Institute Chair Professor, IIT Kharagpur",
    photo: "",
    born: "1973",
    bio: "Researcher at IIT Kharagpur recognized for pioneering work in microfluidics, nanofluidics, and affordable point-of-care medical diagnostics.",
    researchAreas: ["Microfluidics", "Nanofluidics", "Point-of-Care Diagnostics"],
    awards: [
      { name: "Infosys Prize in Engineering & Computer Science", year: 2022 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 2013 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iitkgp.ac.in",
    orcid: "",
    education: ["Ph.D., Indian Institute of Science"]
  },

  // ── HRI, RRI, IACS, PRL ───────────────────────────────────────────────────
  {
    id: "ujjwal-sen",
    name: "Ujjwal Sen",
    institution: "hri",
    department: "Physics",
    designation: "Professor, Quantum Information & Computation Group",
    photo: "",
    born: "",
    bio: "Theoretical physicist at the Harish-Chandra Research Institute (HRI), Prayagraj, internationally recognized for work in quantum information theory, entanglement, and quantum thermodynamics.",
    researchAreas: ["Quantum Information", "Quantum Entanglement", "Quantum Thermodynamics"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.hri.res.in",
    orcid: "",
    education: []
  },
  {
    id: "biswajit-paul",
    name: "Biswajit Paul",
    institution: "rri",
    department: "Astronomy & Astrophysics",
    designation: "Professor, Astronomy & Astrophysics",
    photo: "",
    born: "",
    bio: "Astrophysicist at the Raman Research Institute, Bengaluru, known for observational and analytical work in X-ray astronomy, neutron stars, and X-ray binary pulsar systems.",
    researchAreas: ["X-Ray Astronomy", "Neutron Stars", "Binary Pulsars"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.rri.res.in",
    orcid: "",
    education: []
  },
  {
    id: "kalobaran-maiti",
    name: "Kalobaran Maiti",
    institution: "iacs",
    department: "Condensed Matter Physics",
    designation: "Director, IACS (on leave from TIFR Mumbai)",
    photo: "",
    born: "",
    bio: "Experimental condensed matter physicist serving as Director of the Indian Association for the Cultivation of Science (IACS), Kolkata since March 2025 (on leave from TIFR Mumbai), noted for high-resolution photoelectron spectroscopy studies of strongly correlated electron systems and superconductivity.",
    researchAreas: ["Strongly Correlated Electrons", "Photoelectron Spectroscopy", "Superconductivity"],
    awards: [],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.iacs.res.in",
    orcid: "",
    education: ["Ph.D., Indian Institute of Science"]
  },
  {
    id: "anil-bhardwaj",
    name: "Anil Bhardwaj",
    institution: "prl",
    department: "Planetary Sciences",
    designation: "Director, Physical Research Laboratory",
    photo: "",
    born: "1967",
    bio: "Distinguished planetary scientist serving as the Director of the Physical Research Laboratory (PRL), Ahmedabad. He has played key scientific roles in India's planetary exploration missions and received the Shanti Swarup Bhatnagar Prize in 2007.",
    researchAreas: ["Planetary Sciences", "Space Physics", "Solar System Exploration", "X-Ray Emission from Planets"],
    awards: [
      { name: "Infosys Prize in Physical Sciences", year: 2016 },
      { name: "Shanti Swarup Bhatnagar Prize", year: 2007 }
    ],
    keyPapers: [],
    googleScholar: "",
    institutionalPage: "https://www.prl.res.in",
    orcid: "",
    education: ["Ph.D., Banaras Hindu University"]
  }
];
