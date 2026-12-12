/* ==========================================================================
   SITE CONTENT — the single source of truth
   --------------------------------------------------------------------------
   Everything on the website (including the page title, meta tags and the
   structured data for search engines) is generated from this file.
   Edit it, commit and push; GitHub Actions rebuilds and redeploys the site.
   ========================================================================== */

export const site = {
  url: "https://amirhossein-ansari.github.io/",
  title: "Amir Hossein Ansari — Embedded and Cyber-Physical Systems Research",
  description:
    "Academic homepage of Amir Hossein Ansari (Sharif University of Technology): dependable, predictable, and resource-efficient real-time embedded and cyber-physical systems.",
  lastUpdated: "December 2026",
  lastUpdatedISO: "2026-12-12",
};

export const profile = {
  name: "Amir Hossein Ansari",
  givenName: "Amir Hossein",
  familyName: "Ansari",
  shortName: "A. H. Ansari", // highlighted in author lists
  role: "Graduate Research Assistant", // keep identical to the CV
  degree: "M.Sc. in Computer Engineering",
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
};

/* Biography (one string per paragraph). Phrases listed in `bioLinks` become links. */
export const bio = [
  "I received my M.Sc. in Computer Engineering from Sharif University of Technology (SUT) and my B.Sc. in Electrical Engineering from Shahed University. I am a research member of the Embedded Systems Research Laboratory (ESRLab) and the Cyber-Physical Systems Laboratory (CPSLab) at SUT, working with Dr. Alireza Ejlali and Dr. Mohsen Ansari.",
  "My research focuses on the design and optimization of dependable, predictable, and resource-efficient real-time embedded and cyber-physical systems, with particular emphasis on real-time scheduling, fault-tolerant computing, power and thermal management, and adaptive resource allocation in heterogeneous multicore and edge computing systems.",
];

export const bioLinks = {
  "Embedded Systems Research Laboratory (ESRLab)": "http://esrlab.ce.sharif.ir/",
  "Cyber-Physical Systems Laboratory (CPSLab)": "http://cpslab.ce.sharif.edu/",
  "Dr. Alireza Ejlali": "https://sharif.edu/~ejlali/",
  "Dr. Mohsen Ansari": "https://sharif.edu/~ansari/",
};

export const researchThemes = [
  {
    title: "Real-Time and Predictable Computing",
    text: "Timing guarantees, schedulability, and task mapping and scheduling on multicore platforms.",
  },
  {
    title: "Dependable Embedded Systems",
    text: "Fault tolerance, reliability, and mixed-criticality computing.",
  },
  {
    title: "Resource-Aware Computing",
    text: "Energy-, power-, thermal-, and aging-aware resource management.",
  },
  {
    title: "Intelligent Cyber-Physical and Edge Systems",
    text: "Adaptive scheduling, task offloading, and learning-assisted optimization.",
  },
];

/* News, newest first. The first `NEWS_VISIBLE` items are shown; the rest sit
   behind "Show older news". `pub` + `label`: the label text links to that publication. */
export const NEWS_VISIBLE = 3;
export const news = [
  { date: "Apr 2026", text: "GLEAM appeared in the proceedings of DATE 2026.", pub: "gleam", label: "GLEAM" },
  { date: "Mar 2026", text: "HAMLET was accepted in the IEEE Internet of Things Journal.", pub: "hamlet", label: "HAMLET" },
  { date: "Feb 2026", text: "Pilot was accepted in IEEE Transactions on Parallel and Distributed Systems.", pub: "pilot", label: "Pilot" },
  { date: "Jan 2025", text: "Our two-state energy-efficient reliability-aware strategy was accepted in IEEE Embedded Systems Letters.", pub: "two-state", label: "two-state energy-efficient reliability-aware strategy" },
  { date: "Dec 2024", text: "Received the M.Sc. in Computer Engineering from Sharif University of Technology." },
  { date: "May 2024", text: "TAFT was accepted in IEEE Embedded Systems Letters.", pub: "taft", label: "TAFT" },
];

/* Publications, newest first. Bibliographic data verified against the
   publishers' Crossref records (DOI, volume, issue, pages, author order).
   `authorsFull` is used for BibTeX. */
export const publications = [
  {
    id: "pilot",
    title: "Pilot: Power-Aware Hybrid Fault Tolerance in Multi-core Embedded Systems",
    authors: "A. H. Ansari, M. Esnaashari, S. Safari, M. Ansari, A. Ejlali, and J. Henkel",
    authorsFull: ["Amir Hossein Ansari", "Moein Esnaashari", "Sepideh Safari", "Mohsen Ansari", "Alireza Ejlali", "J{\\\"o}rg Henkel"],
    venue: "IEEE Transactions on Parallel and Distributed Systems",
    venueShort: "IEEE TPDS",
    tag: "TPDS",
    type: "journal",
    year: 2026,
    month: "Mar",
    volume: "37",
    number: "3",
    pages: "726–743",
    doi: "10.1109/TPDS.2026.3655842",
    url: "https://ieeexplore.ieee.org/abstract/document/11359070",
  },
  {
    id: "hamlet",
    title: "HAMLET: Heterogeneous Adaptive Mapping and Low-Energy Task Scheduling for Heterogeneous Multicore IoT Devices",
    authors: "A. H. Ansari, M. Ansari, A. Ejlali, and J. Henkel",
    authorsFull: ["Amir Hossein Ansari", "Mohsen Ansari", "Alireza Ejlali", "J{\\\"o}rg Henkel"],
    venue: "IEEE Internet of Things Journal",
    venueShort: "IEEE IoT-J",
    tag: "IoT-J",
    type: "journal",
    year: 2026,
    month: "Jul",
    volume: "13",
    number: "13",
    pages: "28490–28504",
    doi: "10.1109/JIOT.2026.3685219",
    url: "https://ieeexplore.ieee.org/document/11488220",
  },
  {
    id: "gleam",
    title: "GLEAM: A Graph-Learning Enhanced Adaptive Metaheuristic for Power-Aware Scheduling on Heterogeneous Cyber-Physical Systems",
    authors: "A. H. Ansari, M. Ansari, S. Safari, A. Ejlali, and J. Henkel",
    authorsFull: ["Amir Hossein Ansari", "Mohsen Ansari", "Sepideh Safari", "Alireza Ejlali", "J{\\\"o}rg Henkel"],
    venue: "Design, Automation & Test in Europe Conference (DATE)",
    venueShort: "DATE",
    tag: "DATE",
    type: "conference",
    year: 2026,
    month: "Apr",
    pages: "1–7",
    doi: "10.23919/DATE69613.2026.11539598",
    url: "https://doi.org/10.23919/DATE69613.2026.11539598",
    pdf: "https://past.date-conference.com/proceedings-archive/2026/DATA/1150.pdf",
  },
  {
    id: "two-state",
    title: "A Two-State Energy-Efficient Reliability-Aware Strategy in Embedded Systems",
    authors: "A. M. Rasouli, A. H. Ansari, M. Esnaashari, S. Safari, and M. Ansari",
    authorsFull: ["Amir Mahdi Rasouli", "Amir Hossein Ansari", "Moein Esnaashari", "Sepideh Safari", "Mohsen Ansari"],
    venue: "IEEE Embedded Systems Letters",
    venueShort: "IEEE ESL",
    tag: "ESL",
    type: "journal",
    year: 2026,
    month: "Aug",
    volume: "18",
    number: "4",
    pages: "324–327",
    doi: "10.1109/LES.2025.3642205",
    url: "https://ieeexplore.ieee.org/abstract/document/11289486",
  },
  {
    id: "taft",
    title: "TAFT: Thermal-Aware Hybrid Fault-Tolerant Technique for Multicore Embedded Systems",
    authors: "A. H. Ansari, M. Ansari, and A. Ejlali",
    authorsFull: ["Amir Hossein Ansari", "Mohsen Ansari", "Alireza Ejlali"],
    venue: "IEEE Embedded Systems Letters",
    venueShort: "IEEE ESL",
    tag: "ESL",
    type: "journal",
    year: 2024,
    month: "Dec",
    volume: "16",
    number: "4",
    pages: "477–480",
    doi: "10.1109/LES.2024.3396058",
    url: "https://ieeexplore.ieee.org/abstract/document/10516678",
  },
];

export const education = [
  {
    degree: "M.Sc. in Computer Engineering",
    school: "Sharif University of Technology",
    schoolUrl: "https://en.sharif.ir/",
    period: "Sep 2022 – Dec 2024",
    gpa: "18.80 / 20.00",
    supervisor: "Dr. Alireza Ejlali",
    supervisorUrl: "https://sharif.edu/~ejlali/",
    thesisLabel: "Thesis research",
    thesis: "Hybrid fault tolerance and peak-power-aware scheduling in multicore embedded systems under timing constraints.",
  },
  {
    degree: "B.Sc. in Electrical Engineering",
    school: "Shahed University",
    schoolUrl: "https://en.shahed.ac.ir/",
    period: "Sep 2018 – Sep 2022",
    gpa: "17.51 / 20.00",
    supervisor: "Dr. Mohsen Jalali",
    thesisLabel: "Thesis",
    thesis: "Implementation of ARM Cortex-M1 Processor on FPGA with Embedded System Applications.",
  },
];

export const experience = [
  {
    lab: "Cyber-Physical Systems Laboratory (CPSLab)",
    labUrl: "http://cpslab.ce.sharif.edu/",
    org: "Sharif University of Technology",
    role: "Graduate Research Assistant",
    period: "2024 – Present",
    supervisor: "Dr. Mohsen Ansari",
    supervisorUrl: "https://sharif.edu/~ansari/",
    bullets: [
      "Investigating real-time scheduling, task mapping, and offloading in heterogeneous cyber-physical and edge computing systems.",
      "Developing learning-assisted resource management for DAG workloads, mixed-criticality applications, and distributed computing environments.",
    ],
  },
  {
    lab: "Embedded Systems Research Laboratory (ESRLab)",
    labUrl: "http://esrlab.ce.sharif.ir/",
    org: "Sharif University of Technology",
    role: "Graduate Research Assistant",
    period: "2022 – Present",
    supervisor: "Dr. Alireza Ejlali",
    supervisorUrl: "https://sharif.edu/~ejlali/",
    bullets: [
      "Developed power-aware and fault-tolerant scheduling and mapping techniques for reliable multicore embedded systems under timing and resource constraints.",
      "Investigated architectural, power, and thermal behavior with gem5, McPAT, and HotSpot, incorporating learning-assisted approaches for adaptive thermal management.",
    ],
  },
  {
    lab: "Digital Systems Laboratory",
    org: "Shahed University",
    role: "Undergraduate Research Assistant",
    period: "2021 – 2022",
    bullets: [
      "Implemented and evaluated an FPGA-based ARM Cortex-M1 processor using Verilog/VHDL and Xilinx Vivado, with emphasis on pipeline design and interrupt handling.",
    ],
  },
];

/* Teaching — all at the Department of Computer Engineering, Sharif University of Technology. */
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
      { course: "Embedded Systems", instructor: "Dr. Mohsen Ansari", terms: "2022–2026" },
      { course: "Real-Time Systems", instructor: "Dr. Sepideh Safari", terms: "2023–2026" },
      { course: "Digital Systems Design", instructor: "Dr. Alireza Ejlali", terms: "Spring 2023, Spring 2024" },
      { course: "Digital Systems Design", instructor: "Dr. Amin Foshati", terms: "Spring 2024" },
    ],
  },
  {
    group: "Lab Instructor",
    items: [
      { course: "Digital Systems Design Lab", instructor: "Dr. Alireza Ejlali", terms: "Spring 2024, Summer 2024" },
      { course: "Logic Circuits Lab", instructor: "Dr. Mohsen Ansari", terms: "Spring, Summer, Fall 2023–2024" },
      { course: "Logic Circuits Lab", instructor: "Dr. Shaahin Hessabi", terms: "Summer 2024" },
    ],
  },
];

export const service = [
  {
    group: "Journal Reviewer",
    items: [
      "IEEE Internet of Things Journal",
      "IEEE Transactions on Computer-Aided Design of Integrated Circuits and Systems",
      "IEEE Open Journal of the Computer Society",
    ],
  },
  {
    group: "Journal Sub-reviewer",
    items: [
      "IEEE Transactions on Parallel and Distributed Systems",
      "IEEE Transactions on Computers",
      "IEEE Transactions on Sustainable Computing",
      "IEEE Embedded Systems Letters",
      "ACM Transactions on Design Automation of Electronic Systems",
      "ACM Transactions on Embedded Computing Systems",
      "ACM Transactions on Sensor Networks",
    ],
  },
  {
    group: "Conference Sub-reviewer",
    items: [
      "Euromicro Conference on Digital System Design (DSD 2024)",
      "Asia and South Pacific Design Automation Conference (ASP-DAC 2024, 2025)",
    ],
  },
];

export const honors = [
  "Ranked 21st among approximately 15,000 candidates in the Iranian National M.Sc. Entrance Examination.",
  "Ranked 3rd among Electrical Engineering undergraduate students at Shahed University.",
];

export const skills = [
  ["Programming", "C, C++, Python, MATLAB"],
  ["Hardware Description", "Verilog, VHDL"],
  ["Architecture & System Modeling", "gem5, McPAT, HotSpot"],
  ["Machine Learning", "PyTorch, PyTorch Geometric, TensorFlow"],
  ["FPGA & EDA", "Xilinx Vivado, Xilinx ISE, ModelSim, Synopsys Design Compiler, SoC Encounter"],
  ["Embedded Platforms", "ARM Cortex-M1, STM32, AVR, Arduino, Raspberry Pi"],
  ["Electronics Design", "PCB design, Proteus, PSpice, Keil µVision"],
  ["Tools & Environments", "Linux, Windows, LaTeX"],
];

export const languages = "Persian (native), English";
