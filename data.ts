// All content comes from M. Maria Sampoornam's CV.

export const profile = {
  name: "M. Maria Sampoornam",
  role: "Assistant Professor, Information Technology",
  institution: "JJ College of Engineering and Technology",
  place: "Tiruchirappalli, Tamil Nadu, India",
  email: "mariasampoornam22@gmail.com",
  summary:
    "Dedicated academician with expertise in teaching, research, curriculum development, and institutional quality initiatives. Extensive experience coordinating NAAC, NBA, IQAC, Naan Mudhalvan, Board of Studies, and departmental research activities. Passionate about mentoring students, promoting innovation, and building industry-academia collaborations while pursuing excellence in higher education and research.",
  tagline: ["Teaching with passion.", "Research with purpose.", "Inspiring for a better tomorrow."],
  citations: 116,
  scopusId: "59371610700",
  links: {
    scopus: "https://www.scopus.com/authid/detail.uri?authorId=59371610700",
    orcid: "https://orcid.org/0009-0000-2816-6190",
    scholar:
      "https://scholar.google.com/citations?hl=en&user=kNvXBTEAAAAJ&view_op=list_works&sortby=pubdate",
  },
};

export const interests = [
  "Cloud Computing",
  "Machine Learning",
  "Key Distribution and Key Management",
  "Secure Group Communication",
  "Vehicular Ad Hoc Network (VANET) Security",
];

export const education = [
  {
    degree: "Ph.D., Computer Science Engineering",
    school: "Anna University, Chennai",
    when: "Pursuing, July 2025 batch",
  },
  {
    degree: "M.E., Computer Science Engineering",
    school: "Anna University, Trichy",
    when: "2012 to 2015",
    score: "CGPA 8.22",
  },
  {
    degree: "B.Tech, Information Technology",
    school: "Park College of Engineering and Technology, Coimbatore",
    when: "2012 to 2015",
    score: "CGPA 9.04",
  },
];

export const membership = "IEEE Professional Member";
export const award = "Wipro Certified Faculty in .NET Fullstack";

export const adminRoles = [
  "Board of Studies Convenor",
  "Head, NAAC Criteria 3",
  "Naan Mudhalvan SPOC, College",
  "Department in-charge of NBA Criteria 5",
  "Member, Institutional Quality Assurance Cell (IQAC, JJCET)",
  "Program Coordinator of Department Events",
  "Class Coordinator",
  "Coordinator of Department Research, NPTEL and VLabs",
  "Organizer of Department Spoken Tutorial Programs",
];

export type PubKind = "Conference" | "Journal" | "Book" | "Chapter";

export type Pub = {
  id: string;
  kind: PubKind;
  authors: string;
  title: string;
  venue: string;
  detail?: string;
  year: number;
  doi?: string;
  link?: string;
};

export const ME = "M. Maria Sampoornam";

export const publications: Pub[] = [
  // Books
  {
    id: "b1",
    kind: "Book",
    authors: ME,
    title: "SynaptiCore: Intelligent Architectures for Predictive Human Diagnostics",
    venue: "Veda Publications",
    detail: "ISBN 978-81-69663-01-4. National publication",
    year: 2026,
  },
  {
    id: "b2",
    kind: "Book",
    authors: ME,
    title: "Machine Learning Algorithms and Techniques",
    venue: "Leilani Katie Publication and PRESS",
    detail: "ISBN 978-93-6348-106-0. National publication",
    year: 2026,
  },
  // Book chapter
  {
    id: "ch1",
    kind: "Chapter",
    authors:
      "N. Gomathi, Narwade Yogesh, Manisha, C. Chandravathi, Ayyapu Venkat Sai Rohit and M. Maria Sampoornam",
    title: "Retrieval of Components from PCB Using Humanoid Robot",
    venue: "International Conference on Cognitive & Intelligent Computing (ICCIC 2023), Springer Nature",
    detail: "ISBN 978-981-97-9261-0",
    year: 2025,
    link: "https://link.springer.com/book/10.1007/978-981-97-9266-5",
  },
  // Journal
  {
    id: "j1",
    kind: "Journal",
    authors: ME,
    title: "Collaborative Based Filtering Approach for Web Service Recommendations using GEO-Locations",
    venue: "International Journal on Recent and Innovation Trends in Computing and Communication (IJRITCC)",
    detail: "Vol. 3, No. 3, pp. 1045 to 1047",
    year: 2015,
  },
  {
    id: "j2",
    kind: "Journal",
    authors:
      "M. Maria Sampoornam, A. Sangeetha, Tripti Sharma, V. Vidhya, G. Chandramowleeswaran and Yokubbaeva Umida Abduvakhob Kizi",
    title: "Measuring Social Media Campaign Effectiveness Using Graph Neural Networks for Business Performance",
    venue: "Journal of Wireless Mobile Networks, Ubiquitous Computing, and Dependable Applications (JoWUA)",
    year: 2026,
    doi: "10.58346/JOWUA.2026.I4.110",
  },
  {
    id: "j3",
    kind: "Journal",
    authors:
      "J. Kumar, Satyadharma Bharti, M. Maria Sampoornam, A. Selwin Mich Priyadharson, Shailendra Narayan Singh and Ashu Nayak",
    title: "Self-Evolving Edge Intelligence Framework for Context-Aware Ubiquitous Computing Environments",
    venue: "Journal of Wireless Mobile Networks, Ubiquitous Computing, and Dependable Applications (JoWUA)",
    year: 2026,
    doi: "10.58346/JOWUA.2026.I4.083",
  },
  // Conferences
  {
    id: "c1",
    kind: "Conference",
    authors: "Satvik Vats, Edwin Prabhakar P.B., M. Maria Sampoornam",
    title: "Quantum Computing for Transformative Civic Engagement Systems",
    venue: "1st International Conference on Intelligent Methods and Advanced Computer Scientific Innovations (IMACSI 2025)",
    detail: "Vol. 4, pp. 564 to 572",
    year: 2026,
    doi: "10.5220/0014204000004932",
  },
  {
    id: "c2",
    kind: "Conference",
    authors: "J. Visumathi, R. Hemalatha, Amandeep Singh, P. Sathiyaseelan, M. Maria Sampoornam and R. Monisha",
    title: "Optimizing Secure Vehicle Data Sharing in Autonomous Fleets with Blockchain and Reinforcement Learning",
    venue: "2nd Asian Conference on Intelligent Technologies (ACOIT 2025), IEEE",
    detail: "pp. 1 to 6",
    year: 2025,
    doi: "10.1109/ACOIT66109.2025.11437044",
  },
  {
    id: "c3",
    kind: "Conference",
    authors: "S. Madhukumar, M. Maria Sampoornam, S. Vidhya, R. Meenakshi, S. Srinivasan and P. Kalpana",
    title: "KNN Model for Personalized Medical Diet Recommendations in Chronic Disease Patients",
    venue: "5th International Conference on Ubiquitous Computing and Intelligent Information Systems (ICUIS 2025), IEEE",
    detail: "pp. 765 to 771",
    year: 2025,
    doi: "10.1109/ICUIS67429.2025.11380278",
  },
  {
    id: "c4",
    kind: "Conference",
    authors: "T. Senthilkumar, M. Vadivel, M. Maria Sampoornam, R. Meenakshi, S. Poovizhi and S. Sujatha",
    title: "Transformer-based Models for Analyzing IoT-Driven Data in Precision Medicine Clinical Trials",
    venue: "3rd International Conference on Emerging Applications of Material Science and Technology (ICEAMST 2025), IEEE",
    detail: "pp. 1266 to 1271",
    year: 2025,
    doi: "10.1109/ICEAMST67459.2025.11335839",
  },
  {
    id: "c5",
    kind: "Conference",
    authors:
      "Akula Venkata Shesha Giridhar, S. Madhukumar, M. Maria Sampoornam, R. Meenakshi, S. Srinivasan and L. Anitha",
    title: "Comparative Analysis of SVM and Random Forest for Smart Grid Stability and Reliability Prediction",
    venue: "6th International Conference on IoT Based Control Networks and Intelligent Systems (ICICNIS 2025), IEEE",
    detail: "pp. 11 to 17",
    year: 2025,
    doi: "10.1109/ICICNIS66685.2025.11315586",
  },
  {
    id: "c6",
    kind: "Conference",
    authors: "L. Mohana Sundari, V.G. Sivakumar, N. Gurumurthy, M. Maria Sampoornam et al.",
    title: "Dynamic Process Optimization in Smart Manufacturing Using Deep Q-Networks",
    venue: "2nd International Conference on Electronic Circuits and Signaling Technologies (ICECST 2025), IEEE",
    detail: "pp. 388 to 393",
    year: 2025,
    doi: "10.1109/ICECST66106.2025.11307310",
  },
  {
    id: "c7",
    kind: "Conference",
    authors: "Dokku Durga Bhavani, R. Gayathri, M. Bhagavanthu, Adlin Sheeba, M. Maria Sampoornam and P. Bhuvaneshwari",
    title: "Blockchain-Based Voting Systems Enhancing Transparency and Security in Electoral Processes",
    venue: "ITM Web of Conferences",
    detail: "Vol. 76, Article 02004",
    year: 2025,
    doi: "10.1051/itmconf/20257602004",
  },
  {
    id: "c8",
    kind: "Conference",
    authors:
      "Venkateswarlu Sunkari, Fantahun Bogale, M. Maria Sampoornam, M. Ratna Sirisha, Issac Jenish J.A. and Syed Zahidur Rashid",
    title:
      "Blockchain-Integrated Secure Healthcare Ecosystem: A Scalable and Privacy-Compliant Framework for Real-Time Patient Data Protection",
    venue:
      "1st International Conference on Research and Development in Information, Communication and Computing Technologies (ICRDICCT 2025)",
    detail: "Vol. 1, pp. 109 to 116",
    year: 2025,
    doi: "10.5220/0013858300004919",
  },
  {
    id: "c9",
    kind: "Conference",
    authors:
      "M. Maria Sampoornam, Gurumoorthi Gurulakshmanan, Satheeshkumar Sekar, MD Ashfaqul Hasan, T. Geetha and S. Srinivasan",
    title: "Cloud-Based CNN Models for Automated Pulmonary Disease Diagnosis and Risk Assessment",
    venue: "1st International Conference on Innovations in Communications, Electrical and Computer Engineering (ICICEC 2024), IEEE",
    detail: "pp. 1 to 6",
    year: 2024,
    doi: "10.1109/ICICEC62498.2024.10808544",
  },
  {
    id: "c10",
    kind: "Conference",
    authors:
      "M. Maria Sampoornam, Mothiram Rajasekaran, Balachandra Pattanaik, S. Kalaichelvi, S. Sujatha et al.",
    title:
      "Cloud-Powered Smart Rehabilitation and Assistive Robotics for Stroke Recovery with Recurrent Neural Networks",
    venue: "5th International Conference on Data Intelligence and Cognitive Informatics (ICDICI 2024), IEEE",
    detail: "pp. 540 to 545",
    year: 2024,
    doi: "10.1109/ICDICI62993.2024.10810898",
  },
  {
    id: "c11",
    kind: "Conference",
    authors:
      "N. Mohankumar, K.K. Manivannan, A. Ramesh Babu, M. Maria Sampoornam, Rajesh Kambattan Kovarasan and C. Srinivasan",
    title: "Cloud-Connected Wearable Devices for Lone Worker Protection with Wireless Sensor Networks",
    venue: "4th International Conference on Sustainable Expert Systems (ICSES 2024), IEEE",
    detail: "pp. 351 to 356",
    year: 2024,
    doi: "10.1109/ICSES63445.2024.10763014",
  },
  {
    id: "c12",
    kind: "Conference",
    authors: "R. Meenakshi, B. Sakthisaravanan, M. Maria Sampoornam, S. Suresh, M. Rajmohan and S. Murugan",
    title: "Cloud-Based Predictive Modeling System for Radioactive Waste Behavior Using Bayesian Networks",
    venue: "2nd International Conference on Intelligent Cyber Physical Systems and Internet of Things (ICoICI 2024), IEEE",
    detail: "pp. 223 to 228",
    year: 2024,
    doi: "10.1109/ICoICI62503.2024.10696605",
  },
  {
    id: "c13",
    kind: "Conference",
    authors:
      "R.C. Karpagalakshmi, M. Maria Sampoornam, Viyyapu Lokeshwari Vinya, S.K. Monikapreethi, C. Srinivasan et al.",
    title: "Protecting Vulnerable Road Users Using IoT-CNN for Safety Measures",
    venue: "5th International Conference on Electronics and Sustainable Communication Systems (ICESC 2024), IEEE",
    detail: "pp. 363 to 369",
    year: 2024,
    doi: "10.1109/ICESC60852.2024.10689861",
  },
  {
    id: "c14",
    kind: "Conference",
    authors: "M.R. Pavithra, S. Priyadarshini, K. Sangeethalakshmi, M. Maria Sampoornam, S. Senthil and C. Srinivasan",
    title: "Optimizing Combustion Efficiency in Cloud-Connected Smart Gasoline Engines Using Gradient Boosting Machines",
    venue: "6th International Conference on Energy, Power and Environment (ICEPE 2024), IEEE",
    detail: "pp. 1 to 6",
    year: 2024,
    doi: "10.1109/ICEPE63236.2024.10668951",
  },
  {
    id: "c15",
    kind: "Conference",
    authors: "K.K. Manivannan, M. Maria Sampoornam, V. Sumathi, S. Parveen Banu, T. Tholhappiyan and B. Meenakshi",
    title: "Efficient Thermal Pollution Management in Water Bodies through Cloud-Based Monitoring and XGBoost",
    venue: "Asian Conference on Intelligent Technologies (ACOIT 2024), IEEE",
    detail: "pp. 1 to 7",
    year: 2024,
  },
  {
    id: "c16",
    kind: "Conference",
    authors: "Chaitran Chakilam, P. Kiran Kumar, A. Suhana Nafais, M. Maria Sampoornam, Allam Balaram and G. Swarnalakshmi",
    title:
      "Decentralized Blockchain Integrated Ecosystems for Equitable Civic Engagement and Transparent Digital Policy Implementation in Smart Cities",
    venue: "International Conference on Sustainability Innovation in Computing and Engineering (ICSICE 2024), Atlantis Press",
    detail: "pp. 355 to 366",
    year: 2025,
  },
  {
    id: "c17",
    kind: "Conference",
    authors:
      "N. Gomathi, Narwade Yogesh, Manisha, C. Chandravathi, Ayyapu Venkat Sai Rohit and M. Maria Sampoornam",
    title: "Retrieval of Components from PCB Using Humanoid Robot",
    venue: "International Conference on Information and Management Engineering, Springer",
    detail: "pp. 143 to 152",
    year: 2023,
    doi: "10.1007/978-981-97-9266-5_12",
  },
  {
    id: "c18",
    kind: "Conference",
    authors: "P. Shanthi, P. Kaviya, S. Saroja Devi, M. Maria Sampoornam and K. Sindhuja",
    title: "A Study on Employee Attendance Management System Using Machine Learning",
    venue:
      "International Conference on Recent Trends in Computing, Communication and Information Technology, Sri Ramakrishna College of Arts and Science, Coimbatore",
    year: 2022,
  },
];

export type Patent = {
  id: string;
  title: string;
  kind: "Patent" | "Design";
  number: string;
  status: "Published" | "Filed";
  date: string;
  year: number;
};

export const patents: Patent[] = [
  { id: "p1", title: "AI Based Autonomous Underwater Robot for Environmental Research Using IoT", kind: "Design", number: "Design No. 483951-001", status: "Published", date: "04 June 2026", year: 2026 },
  { id: "p2", title: "System for Operating Smart Cards", kind: "Patent", number: "Application No. 202541026270", status: "Published", date: "28 March 2025", year: 2025 },
  { id: "p3", title: "Health Management Device for Pets", kind: "Patent", number: "Application No. 202541026276", status: "Published", date: "28 March 2025", year: 2025 },
  { id: "p4", title: "IoT Enabled Smart Device for Real-Time Monitoring of Allergic Reactions Using Machine Learning", kind: "Patent", number: "Application No. 202541002821", status: "Published", date: "24 January 2025", year: 2025 },
  { id: "p5", title: "Thermal Energy-Powered Refrigeration System and Method", kind: "Patent", number: "Application No. 202441105330", status: "Published", date: "10 January 2025", year: 2025 },
  { id: "p6", title: "AI Based Autonomous Underwater Robot for Environmental Research Using IoT", kind: "Patent", number: "Application No. 440598-001", status: "Filed", date: "14 December 2024", year: 2024 },
  { id: "p7", title: "A System and Method to Position an Object in a Virtual Environment", kind: "Patent", number: "Application No. 202441073591", status: "Published", date: "04 October 2024", year: 2024 },
  { id: "p8", title: "System for Use of Solar Panels in Agriculture", kind: "Patent", number: "Application No. 202441069584", status: "Published", date: "20 September 2024", year: 2024 },
  { id: "p9", title: "Device for Charging E-Vehicles", kind: "Patent", number: "Application No. 202441069588", status: "Published", date: "20 September 2024", year: 2024 },
  { id: "p10", title: "Wearable IoT Bands for Stress Regulation with Adaptive Machine Learning Techniques", kind: "Patent", number: "Application No. 202441068111", status: "Published", date: "20 September 2024", year: 2024 },
  { id: "p11", title: "Cloud-Enhanced Smart Vaccination: Real-Time Optimization and Proactive Surveillance for Intelligent Healthcare", kind: "Patent", number: "Application No. 202441068106", status: "Published", date: "20 September 2024", year: 2024 },
  { id: "p12", title: "Cloud Server Based Emphysema Patient Management and Controlling System Using IoT", kind: "Patent", number: "Application No. 202341000565", status: "Published", date: "20 October 2023", year: 2023 },
  { id: "p13", title: "Integration of the Logistics Information System with RFID Technology", kind: "Patent", number: "Application No. 202341065775", status: "Published", date: "20 October 2023", year: 2023 },
  { id: "p14", title: "Information Centered on Raising Awareness and Promoting Information Technology", kind: "Patent", number: "Application No. 202341065773", status: "Published", date: "27 January 2023", year: 2023 },
  { id: "p15", title: "Biosensor Based Device to Detect Lung Cancer", kind: "Design", number: "Design No. 390872-001", status: "Published", date: "2023", year: 2023 },
  { id: "p16", title: "Embedded Based Smart Medical Prescription Writing System for Medical Industry", kind: "Patent", number: "Application No. 202241065886", status: "Published", date: "2022", year: 2022 },
];

export const funded = {
  text: "Guided 3 student projects selected under the Niral Thiruvizha Funding Scheme 2025-26, with a grant of Rs. 45,000.",
};

export const nptel = [
  { title: "Effective Engineering Teaching in Practice", level: "Elite", when: "2026" },
  { title: "Cloud Computing and Distributed Systems", level: "Silver", when: "2026" },
  { title: "Research Methodology", level: "Silver", when: "July to September 2024" },
  { title: "Teaching and Learning in General Programs", level: "Silver", when: "July to August 2024" },
  { title: "Python for Data Science", level: "", when: "August to October 2023" },
];

export type Programme = {
  year: number;
  type: string;
  title: string;
  org: string;
  when: string;
  days?: string;
};

export const programmes: Programme[] = [
  { year: 2025, type: "ATAL FDP", title: "Data Analytics for Decision Making: Tools, Techniques, and Applications", org: "Swami Keshvanand Institute of Technology, Management & Gramothan", when: "03 to 08 Feb 2025", days: "6 days" },
  { year: 2025, type: "ATAL FDP", title: "Advancements in Artificial Intelligence and Machine Learning for Modern Engineering Solutions", org: "University College of Engineering", when: "27 Jan to 01 Feb 2025", days: "6 days" },
  { year: 2025, type: "ATAL FDP", title: "Research Advancements in Machine Learning for Engineering Applications", org: "Sasi Institute of Technology & Engineering", when: "20 to 25 Jan 2025", days: "6 days" },
  { year: 2025, type: "ATAL FDP", title: "Deep Dive into AI: Latest Trends Using Machine Learning and Deep Learning", org: "REVA University", when: "13 to 18 Jan 2025", days: "6 days" },
  { year: 2024, type: "ATAL FDP", title: "Reconfigurable Intelligent Surfaces for 6G Wireless Communication: Fundamentals to Future Research Directions", org: "National Institute of Technology, Tiruchirappalli", when: "23 to 28 Dec 2024", days: "6 days" },
  { year: 2024, type: "ATAL FDP", title: "Exploring Advanced Data Science Tools, Techniques and Trends", org: "Anand Institute of Higher Technology", when: "09 to 14 Dec 2024", days: "6 days" },
  { year: 2024, type: "ATAL FDP", title: "Unveiling Quantum Computing: From Qubits to Quantum Algorithms, An Interdisciplinary Engineering Perspective", org: "R.M.K. College of Engineering and Technology", when: "02 to 07 Dec 2024", days: "6 days" },
  { year: 2024, type: "FDP", title: "Machine Learning Algorithms and Exploratory Data Analysis", org: "Pantech E-Learning", when: "08 to 13 Jul 2024", days: "6 days" },
  { year: 2024, type: "FDP", title: "Outcome-Based Education", org: "Velammal College of Engineering and Technology, Madurai", when: "01 to 05 Jul 2024", days: "5 days" },
  { year: 2024, type: "Training", title: "Training and Exposure Visit under Mentor-Mentee Scheme", org: "Institution's Innovation Council (IIC), K.S. Rangasamy College of Technology", when: "21 to 22 Jun 2024", days: "2 days" },
  { year: 2024, type: "Training", title: "Innovation Ambassador Training Programme, Foundation Level", org: "MoE's Innovation Cell, AICTE", when: "31 Jan 2024" },
  { year: 2023, type: "FDP", title: "Future Directions in Image Processing", org: "SRM Institute of Science and Technology", when: "30 Oct to 04 Nov 2023", days: "6 days" },
  { year: 2023, type: "Workshop", title: "IoT and Machine Learning Applications Using Raspberry Pi", org: "Marcello Tech under MSME", when: "15 Oct 2023" },
  { year: 2023, type: "FDP", title: "Empowering Educators: Navigating Recent Trends", org: "Sathyabama Institute of Science and Technology", when: "25 to 30 Sep 2023", days: "6 days" },
  { year: 2023, type: "FDP", title: "Full Stack Web Development", org: "RVR & JC College of Engineering", when: "22 to 23 Sep 2023", days: "2 days" },
  { year: 2023, type: "Internship", title: "Empowering the Future: Embedded IoT Solutions for a Connected World", org: "Marcello Tech under MSME", when: "14 to 20 Sep 2023", days: "7 days" },
  { year: 2023, type: "FDP", title: "Secure Cyberspace Using Machine Learning and Blockchain Technology", org: "Vardhaman College of Engineering", when: "11 to 15 Sep 2023", days: "5 days" },
  { year: 2023, type: "FDP", title: "Cloud Infrastructure and AWS Technologies", org: "MSME", when: "21 to 28 Aug 2023", days: "8 days" },
  { year: 2023, type: "FDP", title: "Generative AI and Cyber Security", org: "REVA University", when: "24 to 28 Jul 2023", days: "5 days" },
  { year: 2023, type: "FDP", title: "Current Trends in Artificial Intelligence and Machine Learning", org: "Vardhaman College of Engineering", when: "19 to 24 Jun 2023", days: "6 days" },
  { year: 2023, type: "FDP", title: "Essentials of Research and Publication", org: "Easwari Engineering College, Chennai", when: "13 to 17 Mar 2023", days: "5 days" },
  { year: 2023, type: "FDP", title: "Big Data Applications", org: "National Institute of Technical Teachers Training and Research (NITTTR), Chandigarh", when: "20 to 24 Feb 2023", days: "5 days" },
  { year: 2022, type: "FDP", title: "Next Generation Wireless Networks for Autonomous Intelligence Communications", org: "Sri Venkateswara College of Engineering, Bengaluru", when: "26 to 30 Dec 2022", days: "5 days" },
  { year: 2022, type: "FDP", title: "Cloud Computing and its Applications", org: "G. Pulla Reddy Engineering College", when: "28 Nov to 03 Dec 2022", days: "6 days" },
  { year: 2022, type: "FDP", title: "Cryptocurrency, Blockchain and Cyber Security", org: "KMM College of Arts and Science", when: "12 to 16 Sep 2022", days: "5 days" },
];

export const ledgerYears = [2022, 2023, 2024, 2025, 2026];

export function ledger() {
  return ledgerYears.map((year) => ({
    year,
    papers: publications.filter((p) => p.year === year).length,
    patents: patents.filter((p) => p.year === year).length,
  }));
}
