/* ==========================================================================
   SITE CONTENT
   --------------------------------------------------------------------------
   Everything that appears on the website lives in this one file.
   To update the site, edit the text below, save, then commit and push —
   GitHub Actions rebuilds and redeploys automatically.
   ========================================================================== */

export const profile = {
  name: "Amir Hossein Ansari",
  shortName: "A. H. Ansari", // used to highlight your name in author lists
  degree: "M.Sc. in Computer Engineering",
  role: "Graduate Research Assistant",
  institution: "Sharif University of Technology",
  institutionUrl: "https://en.sharif.ir/",
  department: "Department of Computer Engineering",
  location: "Tehran, Iran",
  email: "amirhosein.ansari79@gmail.com",
  cv: "/Academic_CV_AmirHossein_Ansari.pdf",
  photo: "/portrait.jpg",
  photoWebp: "/portrait.webp",
  links: {
    scholar: "https://scholar.google.com/citations?hl=en&user=TyUGU_AAAAAJ",
    linkedin: "https://www.linkedin.com/in/amir-hossein-ansari/",
    github: "https://github.com/Amirhossein-Ansari",
  },
  lastUpdated: "December 2026",
};

/* Short biography shown at the top of the page (one string per paragraph). */
export const bio = [
  "I received my M.Sc. in Computer Engineering from Sharif University of Technology, where I was advised by Dr. Alireza Ejlali. I am currently a graduate research assistant at the Embedded Systems Research Laboratory (ESRLab) and the Cyber-Physical Systems Laboratory (CPSLab) at Sharif.",
  "My research focuses on the design, optimization, and reliability of energy-efficient embedded and cyber-physical systems. I work on power-aware and fault-tolerant computing, real-time scheduling and task mapping, and learning-assisted optimization (graph neural networks, reinforcement learning) for multicore and heterogeneous platforms.",
];

export const researchInterests = [
  "Embedded Machine Learning",
  "Fault-Tolerant System Design",
  "Low-Power System Design",
  "Cyber-Physical Systems",
  "Real-Time Systems",
  "Internet of Things",
];

/* News: newest first. `highlight: true` adds a small accent marker. */
export const news = [
  { date: "Apr 2026", text: "Our paper GLEAM appeared in the proceedings of DATE 2026.", highlight: true },
  { date: "Mar 2026", text: "Our paper HAMLET was accepted in the IEEE Internet of Things Journal.", highlight: true },
  { date: "Feb 2026", text: "Our paper Pilot was accepted in IEEE Transactions on Parallel and Distributed Systems (TPDS).", highlight: true },
  { date: "Jan 2025", text: "Our paper on a two-state energy-efficient reliability-aware strategy was accepted in IEEE Embedded Systems Letters." },
  { date: "Dec 2024", text: "Graduated with an M.Sc. in Computer Engineering from Sharif University of Technology." },
  { date: "May 2024", text: "Our paper TAFT was accepted in IEEE Embedded Systems Letters." },
];

/* Publications: newest first.
   type: "journal" | "conference"   ·   tag: short venue label shown as a badge */
export const publications = [
  {
    title: "Pilot: Power-Aware Hybrid Fault Tolerance in Multi-core Embedded Systems",
    authors: "A. H. Ansari, M. Esnaashari, M. Ansari, S. Safari, A. Ejlali, and J. Henkel",
    venue: "IEEE Transactions on Parallel and Distributed Systems (TPDS)",
    year: 2026,
    type: "journal",
    tag: "TPDS",
    url: "https://ieeexplore.ieee.org/abstract/document/11359070",
  },
  {
    title: "HAMLET: Heterogeneous Adaptive Mapping and Low-Energy Task Scheduling for Multi-core Embedded Systems",
    authors: "A. H. Ansari, M. Ansari, A. Ejlali, and J. Henkel",
    venue: "IEEE Internet of Things Journal (IoT-J)",
    year: 2026,
    type: "journal",
    tag: "IoT-J",
    url: "https://ieeexplore.ieee.org/document/11488220",
  },
  {
    title: "GLEAM: A Graph-Learning Enhanced Adaptive Metaheuristic for Power-Aware Scheduling on Heterogeneous Cyber-Physical Systems",
    authors: "A. H. Ansari, M. Ansari, S. Safari, A. Ejlali, and J. Henkel",
    venue: "Design, Automation & Test in Europe Conference (DATE)",
    year: 2026,
    type: "conference",
    tag: "DATE",
    url: "https://past.date-conference.com/proceedings-archive/2026/DATA/1150.pdf",
  },
  {
    title: "A Two-State Energy-Efficient Reliability-Aware Strategy in Fault-Tolerant Embedded Systems",
    authors: "A. M. Rasouli, A. H. Ansari, M. Esnaashari, S. Safari, and M. Ansari",
    venue: "IEEE Embedded Systems Letters (ESL)",
    year: 2025,
    type: "journal",
    tag: "ESL",
    url: "https://ieeexplore.ieee.org/abstract/document/11289486",
  },
  {
    title: "TAFT: Thermal-Aware Hybrid Fault Tolerant Technique for Multicore Embedded Systems",
    authors: "A. H. Ansari, M. Ansari, and A. Ejlali",
    venue: "IEEE Embedded Systems Letters (ESL)",
    year: 2024,
    type: "journal",
    tag: "ESL",
    url: "https://ieeexplore.ieee.org/abstract/document/10516678",
  },
];

export const education = [
  {
    degree: "M.Sc. in Computer Engineering",
    school: "Sharif University of Technology",
    schoolUrl: "https://en.sharif.ir/",
    location: "Tehran, Iran",
    period: "Sep 2022 – Dec 2024",
    gpa: "18.80 / 20.00",
    thesis:
      "A hybrid fault-tolerance technique for improving the reliability of multicore embedded systems while reducing peak power consumption and satisfying timing constraints.",
    supervisor: "Dr. Alireza Ejlali",
    supervisorUrl: "https://sharif.edu/~ejlali/",
    courses:
      "Low Power System Design (20), Seminar (19.9), Cyber-Physical Systems (19.6), Advanced VLSI Design (19.5), System-on-Chip Design (19.2), Fault-Tolerant System Design (19)",
  },
  {
    degree: "B.Sc. in Electrical Engineering",
    school: "Shahed University",
    schoolUrl: "https://en.shahed.ac.ir/",
    location: "Tehran, Iran",
    period: "Sep 2018 – Sep 2022",
    gpa: "17.51 / 20.00",
    thesis: "Implementation of an ARM Cortex-M1 processor on FPGA with embedded-system applications.",
    supervisor: "Dr. Mohsen Jalali",
    courses:
      "Communication Systems (20), Electrical Engineering Co-Op (20), Electrical Engineering Project (19.75), Engineering Probability and Statistics (19.6), Digital Communication (19), Microprocessor (19)",
  },
];

export const experience = [
  {
    role: "Graduate Research Assistant",
    lab: "Cyber-Physical Systems Laboratory (CPSLab)",
    labUrl: "http://cpslab.ce.sharif.edu/",
    org: "Sharif University of Technology",
    period: "2024 – Present",
    bullets: [
      "Developing dependable, real-time task offloading and scheduling policies for vehicular fog/edge computing and distributed environments.",
      "Analyzing directed acyclic graph (DAG) workloads for task mapping on heterogeneous systems.",
      "Applying deep reinforcement learning to optimize edge-computing frameworks.",
    ],
  },
  {
    role: "Graduate Research Assistant",
    lab: "Embedded Systems Research Laboratory (ESRLab)",
    labUrl: "http://esrlab.ce.sharif.ir/",
    org: "Sharif University of Technology",
    period: "2022 – Present",
    bullets: [
      "Running full-system architectural simulations with gem5, McPAT, and HotSpot to evaluate power, thermal, and system-level overheads.",
      "Developing adaptive scheduling, task-mapping, and hybrid fault-tolerant frameworks for energy-efficient and reliable multicore systems.",
      "Applying LSTM networks and reinforcement learning to thermal management and run-time optimization.",
    ],
  },
  {
    role: "Undergraduate Research Assistant",
    lab: "Digital Systems Laboratory",
    org: "Shahed University",
    period: "2021 – 2022",
    bullets: [
      "Implemented and evaluated an ARM Cortex-M1 processor on FPGA.",
      "Optimized the pipeline and low-latency interrupt handling using Xilinx Vivado and Verilog/VHDL.",
      "Designed and simulated RF amplifier circuits in PSpice.",
    ],
  },
];

/* Research and course projects: newest first. */
export const projects = [
  {
    title: "Aging- and Thermal-Aware Scheduling for Real-Time DAG Tasks in Heterogeneous CPSs",
    period: "Apr 2026 – Present",
    description:
      "An ML-based scheduling and mapping framework for cyber-physical systems that jointly optimizes thermal behavior, reliability, and hardware aging.",
    tools: ["Python", "PyTorch", "PyTorch Geometric", "gem5", "McPAT", "HotSpot"],
  },
  {
    title: "Safe Mixed-Criticality Intelligent Learning for Energy- and Reliability-Aware Scheduling",
    period: "Jan 2025 – Present",
    description:
      "A risk- and reliability-aware scheduling framework for mixed-criticality DAG tasks on heterogeneous multicore embedded systems.",
    tools: ["Python", "PyTorch", "Graph Neural Networks", "Reinforcement Learning"],
  },
  {
    title: "Dynamic Task Scheduling in Heterogeneous Systems Using GNN and NSGA-III",
    period: "Jul – Aug 2025",
    description:
      "A dynamic scheduling framework that optimizes energy efficiency, execution time, and task migration.",
    tools: ["Python", "TensorFlow", "PyTorch"],
  },
  {
    title: "Peak-Power-Aware Hybrid Fault-Tolerant Techniques for Multicore Embedded Systems",
    period: "Sep 2022 – Dec 2024",
    description:
      "M.Sc. research that produced TAFT, Pilot, and HAMLET: methods that reduce energy and peak power consumption while improving schedulability and reliability.",
    tools: ["gem5", "McPAT", "HotSpot", "MiBench", "PARSEC", "Python"],
  },
  {
    title: "ASIC Implementation of an Array-Based Complex Matrix Multiplier",
    period: "Spring 2023",
    description:
      "A low-power array multiplier with configurable precision and optimized power-delay product in a 45 nm process.",
    tools: ["VHDL", "Synopsys Design Compiler", "ModelSim", "SoC Encounter", "HSPICE"],
  },
  {
    title: "ISCAS Combinational Circuit Simulator with Automated Test Vector Generation",
    period: "Spring 2023",
    description:
      "A simulator for ISCAS benchmark circuits with automatic test-pattern generation (PODEM) and fault-injection analysis.",
    tools: ["Python", "Verilog", "PODEM", "Fault Simulation"],
  },
  {
    title: "FPGA-Based Implementation of the ARM Cortex-M1 Processor",
    period: "Spring – Summer 2022",
    description:
      "B.Sc. project: an ARM Cortex-M1 processor on FPGA with an optimized pipeline and low-latency interrupt handling.",
    tools: ["Xilinx Vivado", "Verilog/VHDL", "Xilinx SDK", "ARM Keil"],
  },
  {
    title: "Analysis and Implementation of RF Amplifier Circuits",
    period: "Fall 2021",
    description:
      "Design and simulation of an RF amplifier, optimizing gain, bandwidth, and harmonic distortion.",
    tools: ["PSpice", "MATLAB"],
  },
];

/* Teaching at Sharif University of Technology. */
export const teaching = [
  {
    group: "Teaching Assistant — Graduate Courses",
    items: [
      { course: "Low Power System Design", instructor: "Dr. Alireza Ejlali", terms: "Spring 2024, Spring 2026" },
      { course: "Fault-Tolerant System Design", instructor: "Dr. Alireza Ejlali", terms: "Fall 2023, Fall 2024" },
      { course: "Cyber-Physical Systems", instructor: "Dr. Mohsen Ansari", terms: "Fall 2023, Fall 2024, Fall 2025" },
      { course: "System-on-Chip Design", instructor: "Dr. Mohsen Ansari", terms: "Spring 2024" },
    ],
  },
  {
    group: "Teaching Assistant — Undergraduate Courses",
    items: [
      { course: "Embedded Systems", instructor: "Dr. Mohsen Ansari", terms: "2022 – 2026" },
      { course: "Real-Time Systems", instructor: "Dr. Sepideh Safari", terms: "2023 – 2026" },
      { course: "Digital Systems Design", instructor: "Dr. Alireza Ejlali", terms: "Spring 2023, Spring 2024" },
      { course: "Digital Systems Design", instructor: "Dr. Amin Foshati", terms: "Spring 2024" },
    ],
  },
  {
    group: "Lab Instructor",
    items: [
      { course: "Digital Systems Design Lab", instructor: "Dr. Alireza Ejlali", terms: "Spring 2024, Summer 2024" },
      { course: "Logic Circuits Lab", instructor: "Dr. Mohsen Ansari", terms: "Spring, Summer & Fall 2023 – 2024" },
      { course: "Logic Circuits Lab", instructor: "Dr. Shaahin Hessabi", terms: "Summer 2024" },
    ],
  },
];

export const service = [
  {
    group: "Reviewer — Journals",
    items: [
      "IEEE Internet of Things Journal (IoT-J)",
      "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems (TCAD)",
      "IEEE Open Journal of the Computer Society",
    ],
  },
  {
    group: "Sub-Reviewer — Journals",
    items: [
      "IEEE Transactions on Parallel and Distributed Systems (TPDS)",
      "IEEE Transactions on Computers (TC)",
      "IEEE Transactions on Sustainable Computing (TSUSC)",
      "IEEE Embedded Systems Letters (ESL)",
      "ACM Transactions on Design Automation of Electronic Systems (TODAES)",
      "ACM Transactions on Embedded Computing Systems (TECS)",
      "ACM Transactions on Sensor Networks (TOSN)",
    ],
  },
  {
    group: "Sub-Reviewer — Conferences",
    items: [
      "Euromicro Conference on Digital System Design (DSD 2024)",
      "Asia and South Pacific Design Automation Conference (ASP-DAC 2024, 2025)",
    ],
  },
];

export const honors = [
  "Ranked 21st among approximately 15,000 participants in the Iranian National Entrance Exam for M.Sc. programs.",
  "Ranked 3rd among all B.Sc. students of the Electrical Engineering Department, Shahed University.",
];

export const skills = {
  "Programming": ["C", "C++", "Python", "MATLAB", "LaTeX"],
  "Machine Learning": ["PyTorch", "PyTorch Geometric", "TensorFlow"],
  "HDLs": ["Verilog", "VHDL"],
  "Simulation & EDA": ["gem5", "McPAT", "HotSpot", "ModelSim", "Xilinx ISE / Vivado", "Synopsys Design Compiler", "SoC Encounter"],
  "Hardware": ["STM32", "AVR", "Arduino", "Raspberry Pi", "PCB Design", "Proteus", "PSpice", "Keil µVision"],
  "Operating Systems": ["Linux", "Windows"],
};

export const languages = "Persian (native), English";
