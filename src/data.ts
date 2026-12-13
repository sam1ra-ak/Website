import logoJohnJay from "./assets/logos/john-jay.png";
import logoRobertHalf from "./assets/logos/robert-half.png";
import logoCtfd from "./assets/logos/ctfd.png";
import logoMta from "./assets/logos/mta.png";
import logoCuny from "./assets/logos/cuny.png";
import logoCodeNation from "./assets/logos/code-nation.png";
import logoNyc311 from "./assets/logos/nyc311.png";
import logoCkc from "./assets/logos/cultured-kids-cuisine.png";
import resumeAsset from "./assets/Samira-Akram-Resume.pdf?url";

// In the published preview the PDF sits beside the page; everywhere else it is bundled with the site.
const resume = import.meta.env.MODE === "artifact" ? "./Samira-Akram-Resume.pdf" : resumeAsset;

// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  firstName: "Samira",
  lastName: "Akram",
  roles: ["Educator", "Cybersecurity", "Developer"],
  intro:
    "I teach computer science at John Jay College (CUNY) and work at the meeting point of cybersecurity, digital forensics, and web development. I enjoy turning hard technical ideas into clear lessons, secure systems, and practical tools that students and teams can actually use.",
  email: "samira.akram@yahoo.com",
  linkedin: "https://www.linkedin.com/in/samiirah03",
  github: "https://github.com/sam1ra-ak",
  resume,
};

export const highlights = [
  {
    label: "Affiliation",
    items: [
      { text: "The City University of New York (CUNY)", href: "https://www.cuny.edu/" },
      { text: "John Jay College of Criminal Justice", href: "https://www.jjay.cuny.edu/" },
      { text: "Research Foundation of CUNY (RFCUNY)", href: "https://www.rfcuny.org/" },
    ],
  },
  {
    label: "Core Capabilities",
    text: "Teaching & Curriculum Design, Digital Forensics, Network Security, Full-Stack Web Development",
  },
  {
    label: "Active Domains",
    text: "Cybersecurity, Digital Forensics, Data Analysis & CS Education",
  },
];

export const about = [
  "I bring together <strong>cybersecurity, digital forensics, software development, and data analysis</strong>. I care about building technology that is secure, understandable, and useful to the people who depend on it.",
  "I currently serve as a <strong>Substitute Lecturer in Computer Science</strong> at John Jay College of Criminal Justice (CUNY), where I teach Intro to C++, Computer Architecture, and Computer Algorithms. Before that I taught as an <strong>Adjunct Lecturer in Math & Computer Science</strong> and supported graduate forensic science students as a Teaching Assistant.",
  "Outside the classroom, I have built cybersecurity challenges for CTFd, analyzed subway infrastructure data for the MTA, and developed web platforms for community organizations. I speak Bengali, Hindi, Urdu, and English, and read and write Arabic at an intermediate level.",
];

export const education = [
  {
    degree: "MS",
    field: "Digital Forensics & Cybersecurity",
    school: "John Jay College (CUNY)",
    year: "2026",
    note: "GPA 3.9",
  },
  {
    degree: "BS",
    field: "Computer Science & Information System Security, Math Minor",
    school: "John Jay College (CUNY)",
    year: "2023",
    note: "GPA 3.7 · Dean's List",
  },
];

export const coursework = [
  "Cyber Threat Intelligence & Risk Assessment",
  "Architecture of Secure Operating Systems",
  "Network Security & Forensics",
  "Forensic Management of Digital Evidence",
  "Cryptography & Cryptanalysis",
  "The Law and High Technology Crime",
  "Cybercriminology",
  "Reliability Site Engineering",
  "Database & Data Mining",
  "Advanced Data Structures",
];

export const teaching = [
  {
    place: "John Jay College · CUNY",
    term: "Substitute Lecturer · Aug 2026 – Present",
    courses: "Intro to C++ · Computer Architecture · Computer Algorithms",
  },
  {
    place: "John Jay College · CUNY",
    term: "Adjunct Lecturer · Aug 2024 – Aug 2026",
    courses: "Computer Architecture · Social Science Math · College Algebra",
  },
  {
    place: "John Jay College · CUNY",
    term: "Graduate CS Teaching Assistant · Jan – Jul 2025",
    courses:
      "Digital Forensics · Network Security · Cryptography · OS Vulnerabilities · Database & Data Mining",
  },
  {
    place: "Code Nation · Science Skills Center HS",
    term: "Web Development Lead Teacher · Dec 2023 – Jun 2024",
    courses: "HTML · CSS · jQuery · JavaScript (semester-long curriculum)",
  },
];

export const focusAreas = [
  {
    title: "Digital Forensics",
    text: "Evidence handling, network and computer forensics, and investigative tooling with Wireshark, CyberChef, Kali Linux, and CAINE.",
  },
  {
    title: "Security Education",
    text: "Designing hands-on challenges in crypto, web, reversing, networking, and forensics that teach by doing.",
  },
  {
    title: "Secure Web Development",
    text: "Building web apps with React, Django, and Firebase, with attention to session integrity and authentication.",
  },
  {
    title: "Data & Analytics",
    text: "Turning raw operational data into dashboards and models with SQL, DAX, MS Access, and Power BI.",
  },
];

type Job = {
  role: string;
  type?: string; // shown in gray after the title, e.g. "Student Intern"
  org: string;
  date: string;
  place?: string; // e.g. "Remote"
  category?: string;
  text: string;
  bullets?: string[];
  links?: { label: string; href: string }[];
};

export const experience: Job[] = [
  {
    role: "Substitute Lecturer (Computer Science)",
    org: "John Jay College (CUNY)",
    date: "Aug 2026 – Present",
    text: "Teach undergraduate courses, develop curriculum, grade assignments, and provide academic support to students.",
    bullets: ["Undergraduate courses: Intro to C++ (CSCI 271), Computer Architecture (CSCI 274), Computer Algorithms (CSCI 377)"],
  },
  {
    role: "Adjunct Lecturer (Math & Computer Science)",
    org: "John Jay College (CUNY)",
    date: "Aug 2024 – Aug 2026",
    text: "Taught undergraduate courses, developed curriculum, graded assignments, and provided academic support to students.",
    bullets: ["Undergraduate courses: Computer Architecture (CSCI 274), Social Science Math (MAT 108), College Algebra (MAT 105)"],
  },
  {
    role: "Graduate CS Teaching Assistant",
    org: "John Jay College (CUNY)",
    date: "Jan 2025 – Jul 2025",
    text: "Supported MS in Forensic Science students with coursework, helped resolve academic challenges, and worked with instructors to strengthen learning.",
    bullets: ["Courses: Mathematical Statistics for Forensic Analysis, Foundations for Digital Forensics II, Architecture and Vulnerabilities of Operating Systems, Cybercriminology, Data Communication, Network Security, Law and High-Tech Crime, Cryptography, Database & Data Mining"],
  },
  {
    role: "PC Technician",
    org: "Robert Half Technology & The Creative Group",
    date: "Mar 2024 – Apr 2024",
    text: "Set up and troubleshot iOS devices, ballot-count devices, printers, and Wi-Fi for Election Day operations across NYC.",
  },
  {
    role: "Cybersecurity Content Developer Intern",
    org: "CTFd LLC",
    date: "Aug 2023 – Nov 2023",
    category: "Cyber internship · Capture the Flag (CTF) workshop & competition with Cyber NYC",
    text: "CTFd is a platform for running Capture the Flag competitions. I developed engaging, informative cybersecurity content while learning security techniques and tools, and helped build educational materials and resources for CTFd's clients.",
    bullets: [
      "Built challenges in cryptography, web, reverse engineering, networking, and forensics, solved with tools such as Wireshark, CyberChef, John the Ripper, and Shodan.",
      "Worked closely with cybersecurity professionals and content creators to keep the materials accurate, high quality, and relevant.",
      "Challenges were used in a Capture the Flag workshop and competition for CUNY students held by Cyber NYC, the NYC Economic Development Corporation's (NYCEDC) initiative to grow the city's cybersecurity workforce; the top three finishers won Amazon gift cards ($25, $20 and $15).",
      "Created a phishing simulation environment used to train Toyota employees to recognize and respond to phishing attacks.",
    ],
    links: [{ label: "About Cyber NYC (NYCEDC)", href: "https://edc.nyc/program/cyber-nyc" }],
  },
  {
    role: "Data Analyst",
    type: "Student Intern",
    org: "Department of Subways – MTA · Research Foundation of CUNY",
    date: "Jul 2022 – May 2023",
    category: "Maintenance of Way (MOW) Infrastructure Engineering",
    text: "MOW Engineering protects New York City Transit's subway structures through annual inspections, planned repairs, preventive maintenance, and capital investment, covering 240 route miles of elevated, viaduct, open-cut, and subway structures and 472 stations.",
    bullets: [
      "Tracked and analyzed structural-condition data for elevated, subway, viaduct, and vent structures.",
      "Entered defects, non-conformities, and labor bookings into the new EAM/Hexagon database system.",
      "Helped senior engineers prepare reports, graphs, charts, and tables, and identify investment opportunities from the data.",
      "Collected, validated, and organized data for the team, and troubleshot and tested databases.",
      "Used Excel, SQL, DAX, and M to capture, analyze, and forecast data in Power BI dashboards, including a 20-year planning-needs project that built quantitative models for portfolio management and capital investment.",
      "Worked with data modeling and visualization tools (Power BI, MS Access) and Citrix virtual thin-client software.",
    ],
  },
  {
    role: "Computer Science & Math Tutor",
    type: "College Assistant",
    org: "CUNY Tutor Corps – City College of New York · Brooklyn Studio Secondary School",
    date: "Feb 2022 – Jun 2022",
    text: "Supported high school students in Web Design I & II, AP Computer Science Principles (Python foundations and small projects), and math.",
    bullets: [
      "Reviewed lesson plans with the host teacher and supported students who needed extra help.",
      "Built mentoring relationships with students and recorded time spent with them to measure their progress.",
      "Coordinated schedules and issues with the host teacher and the Tutor Corps Instructional Services Manager.",
      "Attended monthly Tutor Corps workshops on pedagogy, career development, and anti-racism dialogues.",
    ],
  },
  {
    role: "311 Operator",
    type: "RF Student Call Taker",
    org: "CUNY 311 Project at NYC311 · Research Foundation of CUNY",
    date: "Jan 2021 – Feb 2022",
    text: "Worked in New York City's 24/7 311 Call Center, answering incoming calls professionally and courteously.",
    bullets: [
      "Maintained customer satisfaction while resolving callers' requests.",
      "Entered call data into a computerized tracking system.",
      "Collaborated with DoITT and CUNY program staff as needed.",
    ],
  },
  {
    role: "College Assistant",
    org: "CUNY Recovery Corps | Welcome Corps – John Jay College (CUNY)",
    date: "Jul 2021 – Aug 2021",
    text: "Supported the Admissions Office in welcoming and enrolling new students.",
    bullets: [
      "Made outreach calls to matriculating students and managed enrollment chatbots and general inboxes to answer FAQs.",
      "Supported orientation for special programs including ASAP, SEEK/CD, and International Students.",
      "Helped run welcome events and virtual tours, hosted student-facing webinars, and created social-media-ready videos.",
      "Engaged re-enrolling students, transfer students, and students who had not yet enrolled.",
    ],
  },
];

/** Volunteer roles, shown in their own group under Experience (like LinkedIn's Volunteering section). */
export const volunteering: Job[] = [
  {
    role: "Graduate Research Mentor",
    org: "John Jay College (CUNY)",
    date: "Jun 2025 – Aug 2025",
    place: "Hybrid",
    text: "Mentored undergraduates building secure Django web applications, researching ways to prevent concurrent logins and protect session integrity in online exam systems.",
  },
  {
    role: "Web Development Leading Teacher",
    type: "Volunteer",
    org: "Code Nation · Science Skills Center High School for Science, Technology and the Creative Arts",
    date: "Dec 2023 – Jun 2024",
    text: "Taught students Intro to Web Development with HTML, CSS, jQuery, and JavaScript.",
    bullets: [
      "The curriculum has 7 units with projects; one semester covers Units 1–4 (about 30 lessons).",
      "Sparked interest in tech careers through projects and field trips.",
    ],
  },
  {
    role: "Web Developer",
    type: "Volunteer",
    org: "Cultured Kids Cuisine",
    date: "Nov 2022 – May 2024",
    place: "Remote",
    text: "On the coding team, I turned the design team's Figma wireframes into a responsive web app using HTML/CSS, JavaScript, React, and Bootstrap.",
    bullets: [
      "Designed, developed, and improved web applications.",
      "Updated website content and took part in overall website management.",
      "Performed quality assurance (QA) testing and used Firebase for content management, helping grow the user base.",
    ],
  },
];

export const projects = [
  {
    title: "Secure Exam Sessions",
    org: "John Jay College (CUNY)",
    tools: "Django 5.2, SQLite, Chart.js 4, vanilla CSS (light & dark themes)",
    tag: "Django · Research",
    text: "Research-driven Django application that blocks concurrent logins and protects session integrity for online exam systems.",
    highlights: [
      "One active session per student, idle release after 15 min",
      "Fingerprint binding stops stolen cookies; ID rotation stops fixation",
      "Staff dashboard, append-only audit log, 14 passing tests",
    ],
    doc: "secure-exam",
  },
  {
    title: "CTF Challenge Suite & Dashboard",
    org: "CTFd LLC",
    tools: "CTFd, Wireshark, CyberChef, John the Ripper, Kali Linux, vanilla JS, Web Crypto",
    tag: "CTFd · Capture the Flag",
    text: "CTF challenges built on CTFd for a CUNY student competition held by Cyber NYC (NYCEDC), later turned into a practice dashboard with 30 challenges, labs and an instructor view.",
    highlights: [
      "Crypto, web, reverse engineering, networking & forensics",
      "Labs: SQL injection, JWT forgery, cookie editor, netcat",
      "Passcode-protected instructor view with CSV export",
    ],
    doc: "ctf-dashboard",
  },
  {
    title: "Cultured Kids Cuisine",
    org: "Cultured Kids Cuisine",
    tools: "HTML/CSS, JavaScript, React, Bootstrap, Firebase, Figma",
    tag: "React · Firebase",
    text: "Dynamic web platform built from Figma designs with HTML/CSS, JavaScript, React, and Bootstrap, using Firebase for content management.",
  },
  {
    title: "Phishing Simulation for Toyota",
    org: "CTFd LLC",
    tools: "Phishing simulation, Security awareness training",
    tag: "Security Awareness",
    text: "A phishing simulation environment used to train Toyota employees to recognize and respond to phishing attacks.",
  },
  {
    title: "Subway Structures Dashboard",
    org: "Department of Subways – MTA · Research Foundation of CUNY",
    tools: "Power BI, SQL, DAX, M, Excel, EAM/Hexagon",
    tag: "Power BI · SQL",
    text: "Dashboards and quantitative models for MTA infrastructure portfolio management, built from EAM/Hexagon condition data.",
  },
];

export const skills = [
  { group: "Programming", items: "C++, Python, Java, JavaScript, Kotlin, PHP, SQL, DAX, HTML, CSS, React, Django, Bootstrap, jQuery" },
  { group: "Security Tools", items: "Wireshark, CyberChef, John the Ripper, Shodan, Kali Linux, CAINE" },
  { group: "Platforms", items: "Linux, Ubuntu, macOS, Active Directory, AWS, MS Azure, Docker, VirtualBox" },
  { group: "Tools", items: "VS Code, PyCharm, Android Studio, Google Firebase, Power BI, MS Access, Figma" },
  { group: "Certifications", items: "CodePath Intro & Intermediate Cybersecurity · Google Foundations of Cybersecurity (Coursera)" },
];

export const awards = [
  { title: "Dean's List", org: "John Jay College", date: "Fall 2019, Spring 2021 – 2023" },
  { title: "HI TECH PREP Mathematics Scholarship", org: "John Jay College", date: "Spring 2023" },
  { title: "Scholarship of Acceleration Program", org: "John Jay College", date: "Summer 2022" },
  { title: "Secretary & Treasurer", org: "International Student Association", date: "2022 – 2023" },
  { title: "General Representative", org: "Campus Activity Board", date: "Spring 2022" },
];

export const stats = [
  { value: "2022", label: "Year I started teaching & tutoring CS" },
  { value: "5", label: "Undergraduate courses taught as a lecturer" },
  { value: "9", label: "Graduate forensics & security courses supported as a TA" },
  { value: "4+", label: "Languages: Bengali, Hindi, Urdu, English (+ Arabic)" },
];

export const interests = [
  {
    title: "Session Integrity & Secure Authentication",
    text: "Preventing concurrent logins and protecting session integrity in online exam systems, the focus of the Django research I mentored in 2025.",
  },
  {
    title: "Security Awareness & Phishing",
    text: "Training people to spot and respond to phishing through realistic simulations, as in the environment I built for Toyota employees.",
  },
  {
    title: "Hands-on Security Education",
    text: "Teaching cybersecurity through Capture the Flag challenges that build practical skill with real tools.",
  },
  {
    title: "Digital Evidence & Forensics",
    text: "Forensic management of digital evidence, network forensics, and cyber threat intelligence and risk assessment.",
  },
];

export const languages = [
  { name: "Bengali", level: "Native" },
  { name: "English", level: "Fluent" },
  { name: "Hindi", level: "Fluent" },
  { name: "Urdu", level: "Fluent" },
  { name: "Arabic", level: "Intermediate (reading & writing)" },
];

const CATALOG = "https://jjay.smartcatalogiq.com/en/2026-2027/undergraduate-bulletin/course-descriptions";

/** Courses taught at John Jay, with descriptions summarised from the 2026–2027 Undergraduate Bulletin. */
export const courses = [
  {
    code: "CSCI 271",
    title: "Introduction to Computing and Programming (C++)",
    taught: "Substitute Lecturer · 2026 – Present",
    text: "An introduction to solving problems with a computer by writing programs in C++. Students learn to think algorithmically and refine a design step by step, then work with data types, expressions, control structures, functions, arrays, and pointers through several hands-on lab projects.",
    prereq: "ENG 101 and MAT 105",
    href: `${CATALOG}/csci-computer-science/200/csci-271`,
  },
  {
    code: "CSCI 274",
    title: "Computer Architecture",
    taught: "Adjunct & Substitute Lecturer · 2024 – Present",
    text: "How software connects to the hardware that runs it. Covers the parts of a modern computer, binary data representation and arithmetic, how instructions are sequenced, memory management, and input/output, with hands-on assembly language programming.",
    prereq: "ENG 101 and CSCI 171 or CSCI 271",
    href: `${CATALOG}/csci-computer-science/200/csci-274`,
  },
  {
    code: "CSCI 377",
    title: "Computer Algorithms",
    taught: "Substitute Lecturer · 2026 – Present",
    text: "The design and analysis of algorithms. Students study divide-and-conquer, dynamic programming, and greedy techniques; sorting (deterministic and randomized); path and matching searches; fast algebraic algorithms; and number-theoretic, string-matching, and machine-learning algorithms.",
    prereq: "ENG 201 and CSCI 272 or MAT 272",
    href: `${CATALOG}/csci-computer-science/300/csci-377`,
  },
  {
    code: "MAT 108",
    title: "Social Science Mathematics",
    taught: "Adjunct Lecturer · 2024 – 2026",
    text: "Connects related statistical ideas and applies them to the social sciences, building the mathematical maturity students need to read and interpret research and preparing them for further study in statistics. Fulfills the Math & Quantitative Reasoning general education requirement.",
    prereq: "Math placement",
    href: `${CATALOG}/mat-mathematics/100/mat-108`,
  },
  {
    code: "MAT 105",
    title: "College Algebra",
    taught: "Adjunct Lecturer · 2024 – 2026",
    text: "A review of algebra fundamentals followed by equations and inequalities, functions, polynomial and rational functions, exponential and logarithmic functions, and systems of equations. Prepares students for Pre-Calculus and fulfills the Math & Quantitative Reasoning general education requirement.",
    prereq: "Placement into MAT 105",
    href: `${CATALOG}/mat-mathematics/100/mat-105`,
  },
];

/**
 * Company logo tiles for the Experience section (LinkedIn style).
 * Logos live in src/assets/logos/ (200x200 PNG). If an image is missing, the coloured monogram shows instead.
 */
export const logos: Record<string, { text: string; bg: string; fg: string; img?: string }> = {
  "John Jay College (CUNY)": { text: "JJ", bg: "#ffffff", fg: "#0b2a5b", img: logoJohnJay },
  "Robert Half Technology & The Creative Group": { text: "RH", bg: "#ce0037", fg: "#ffffff", img: logoRobertHalf },
  "CTFd LLC": { text: "CTFd", bg: "#ffffff", fg: "#1b1b28", img: logoCtfd },
  "Department of Subways – MTA · Research Foundation of CUNY": { text: "M", bg: "#ffffff", fg: "#0039a6", img: logoMta },
  "CUNY Tutor Corps – City College of New York · Brooklyn Studio Secondary School": { text: "CUNY", bg: "#ffffff", fg: "#1d3c78", img: logoCuny },
  "CUNY 311 Project at NYC311 · Research Foundation of CUNY": { text: "311", bg: "#ffe600", fg: "#111111", img: logoNyc311 },
  "CUNY Recovery Corps | Welcome Corps – John Jay College (CUNY)": { text: "JJ", bg: "#ffffff", fg: "#0b2a5b", img: logoJohnJay },
  "Code Nation · Science Skills Center High School for Science, Technology and the Creative Arts": { text: "CN", bg: "#000000", fg: "#ffffff", img: logoCodeNation },
  "CTF Dashboard": { text: "CTF", bg: "#f59bf8", fg: "#1a0612" },
  "Cultured Kids Cuisine": { text: "CKC", bg: "#4fc4b4", fg: "#ffffff", img: logoCkc },
};

/** Hero text: the rotating words beside the 3D avatar. */
export const hero = {
  greeting: "Hello! I'm",
  article: "A",
  topWords: ["EDUCATOR", "DEVELOPER"],
  bottomWords: ["SECURITY", "FORENSICS"],
  marquee: ["CS Educator", "Cybersecurity", "Digital Forensics", "Web Developer"],
};

/** Short About text for the big About section. */
export const aboutShort =
  "I'm a Computer Science lecturer at John Jay College (CUNY) with an MS in Digital Forensics & Cybersecurity. I teach C++, computer architecture, and algorithms, build cybersecurity challenges and secure web apps, and love turning hard technical ideas into clear lessons and practical tools.";

/** The two hover cards in "What I Do". */
export const whatIDo = [
  {
    title: "TEACH",
    description: "Computer science education & mentorship",
    details:
      "Teaching undergraduate courses in C++, computer architecture, algorithms, and math at John Jay College, designing curriculum, and mentoring students in secure software and research.",
    tools: ["C++", "Computer Architecture", "Algorithms", "College Algebra", "Curriculum Design", "Mentoring", "Python", "Web Development"],
  },
  {
    title: "SECURE & BUILD",
    description: "Cybersecurity, forensics & web development",
    details:
      "Building Capture the Flag challenges, phishing simulations, and secure web apps, and turning data into dashboards with SQL and Power BI.",
    tools: ["Wireshark", "CyberChef", "Kali Linux", "Network Security", "Cryptography", "React", "Django", "Firebase", "SQL", "Power BI"],
  },
];
