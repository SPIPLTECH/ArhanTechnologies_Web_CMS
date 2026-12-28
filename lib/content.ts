import type { Milestone, NavItem, NewsItem, Offering, Position, Value } from "./types";

export const img = (name: string) => `/media/img/${name}.webp`;
export const vid = (name: string) => `/media/video/${name}.mp4`;
export const poster = (name: string) => `/media/video/${name}.jpg`;

/* ------------------------------------------------------------------ */
/* Company                                                             */
/* ------------------------------------------------------------------ */

export const company = {
  name: "Arhan Technologies",
  group: "Arhan Group",
  tagline: "Connecting Technology. Empowering Industry. Enriching Lives.",
  identityLine: "Our Identity. Our Purpose. Our Future.",
  philosophy: "Advancing Global Progress through Japanese Technologies and Creating Original Innovations for the Future.",
  founder: { name: "Sudesh Rokade", role: "Founder & President, Arhan Group" },
  email: "info@arhan.co.in",
  emails: [
    { label: "General enquiries", address: "info@arhan.co.in" },
    { label: "Partnerships & associations", address: "partners@arhan.co.in" },
    { label: "Careers & associates", address: "careers@arhan.co.in" },
  ],
  offices: [
    { city: "India", label: "Corporate Headquarters", lines: ["Arhan Technologies", "Engineering, sales & service for Indian industry"] },
    { city: "Japan", label: "Technology Liaison", lines: ["Arhan Group — Japan Desk", "Technology partnerships & sourcing"] },
  ],
};

export const identity = {
  title: "Driven by Technology. Guided by Values. Inspired by the Future.",
  paragraphs: [
    "At Arhan Group, we believe in the power of technology to transform industries, enrich lives and create lasting value for society.",
    "Rooted in Japanese engineering excellence and driven by innovation, we connect advanced technologies, global expertise and business opportunities to shape a better tomorrow.",
    "Our identity is defined by our Mission, Vision and Values — the principles that guide our purpose, ambitions and actions.",
  ],
};

export const mission = {
  title: "Advancing Technology. Creating Value. Building a Better Tomorrow.",
  paragraphs: [
    "To contribute to society through superior technologies, original innovation and sustainable solutions that address tomorrow's needs.",
    "We bring world-class Japanese manufacturing technologies and process expertise to Indian industries, strengthening their productivity, precision and global competitiveness.",
    "Beyond industry, we advance innovative technologies that enhance quality of life, protect the environment and support the well-being of all living beings.",
  ],
};

export const vision = {
  title: "Connecting Innovation. Inspiring Progress. Shaping the Future.",
  paragraphs: [
    "To be a globally trusted technology and innovation group, creating sustainable value for industries, people and future generations.",
    "We aspire to connect Japanese technological excellence, India's industrial potential and global entrepreneurial partnerships to build a smarter, more sustainable and prosperous world.",
  ],
};

export const globalReach = {
  eyebrow: "Global Network",
  title: "Japan’s technology. India’s scale. The world’s opportunity.",
  text: "By connecting Japan's leading-edge technologies with opportunities in India and global markets, we foster collaboration across advanced engineering, automotive technologies, sustainability, healthcare and consumer innovations.",
  points: [
    { key: "Japan", title: "Technology origin", text: "World-class manufacturing technologies, process expertise and research partners." },
    { key: "India", title: "Industrial scale", text: "Productivity, precision and competitiveness for one of the world’s fastest-growing industrial bases." },
    { key: "World", title: "Global partnerships", text: "Entrepreneurs, companies and associations collaborating across borders." },
  ],
};

export const valuesIntro = "Our Principles. Our Strength. Our Commitment.";

export const values: Value[] = [
  {
    no: "01",
    title: "Lead with Initiative",
    tagline: "Pioneering Progress Through Technology",
    text: "We embrace challenges, anticipate future needs and drive transformation through innovative technologies and solutions.",
  },
  {
    no: "02",
    title: "Thrive on Diversity",
    tagline: "Connecting People. Multiplying Opportunities.",
    text: "We value diverse perspectives, nurture entrepreneurship and build partnerships that strengthen capabilities and create shared success.",
  },
  {
    no: "03",
    title: "Embrace Growth",
    tagline: "Innovating. Evolving. Growing Together.",
    text: "We pursue continuous improvement, expand technological expertise and strengthen our global network to create sustainable growth.",
  },
  {
    no: "04",
    title: "Act with Integrity",
    tagline: "Building Trust. Honoring Commitments.",
    text: "We uphold honesty, fairness, sincerity and humility in every action, fostering lasting relationships built on mutual trust and respect.",
  },
];

export const commitment = {
  title: "Technology with Purpose. Partnerships with Trust. Progress for Generations.",
  text: "We measure our success by the value we create for customers, the opportunities we build for partners and entrepreneurs, and our contribution to a better society.",
};

export const founderMessage = {
  quote: company.philosophy,
  paragraphs: [
    "Arhan Group was founded with a clear philosophy: “Advancing Global Progress through Japanese Technologies and Creating Original Innovations for the Future.”",
    "Since our inception, we have continuously strengthened our capabilities in advanced engineering, Machine Tools, manufacturing technologies and mechatronics, delivering value-driven solutions to meet the evolving needs of our customers.",
    "Our growth has been built on a foundation of trust, integrity and enduring relationships with customers, technology partners and business associates across borders.",
    "Looking ahead, our ambition extends beyond industrial excellence. We are committed to advancing innovative technologies and sustainable solutions that address emerging challenges, enhance quality of life and contribute meaningfully to society.",
    "By connecting Japan's leading-edge technologies with opportunities in India and global markets, we aim to foster collaboration across advanced engineering, automotive technologies, sustainability, healthcare and consumer innovations.",
    "We believe that lasting progress comes from combining technological excellence, entrepreneurial spirit and trusted partnerships.",
    "Together with our valued customers, partners, associates and talented people, we will continue creating opportunities, delivering practical solutions and shaping a better future for generations to come.",
    "I sincerely thank everyone who has placed their trust in Arhan Group and look forward to building a prosperous and sustainable future together.",
  ],
};

// Sample story — chapter years and wording to be confirmed with the client.
export const story: Milestone[] = [
  {
    year: "Foundation",
    title: "A philosophy takes shape",
    text: "Arhan is founded to bring Japanese manufacturing discipline and precision technologies to India's fast-growing industrial base.",
  },
  {
    year: "Growth",
    title: "Machine tools & engineering",
    text: "Capabilities expand across machine tools, process engineering and turnkey automation for automotive and general engineering customers.",
  },
  {
    year: "Integration",
    title: "Mechatronics & material flow",
    text: "Mechatronic systems, robotics integration and intelligent material handling join the portfolio — connecting machines into complete lines.",
  },
  {
    year: "Innovation",
    title: "Technologies for life",
    text: "Arhan begins advancing original technologies in water, functional coatings and photocatalysis that protect the environment and enrich daily life.",
  },
  {
    year: "Network",
    title: "A bridge between nations",
    text: "Partner, entrepreneur and Japan business networks bring companies, founders and technologists together across borders.",
  },
  {
    year: "Tomorrow",
    title: "Shaping the future",
    text: "Expanding into semiconductors, healthcare and consumer innovation — progress for generations to come.",
  },
];

/* ------------------------------------------------------------------ */
/* Products & Solutions                                                */
/* ------------------------------------------------------------------ */

export const products: Offering[] = [
  {
    slug: "machine-tools-automation",
    title: "Machine Tools & Automation",
    kicker: "Precision Manufacturing",
    tagline: "Japanese precision, engineered for Indian production floors.",
    summary:
      "CNC machining centres, turning solutions and automated cells that raise accuracy, throughput and repeatability on every shift.",
    body: [
      "Productivity on the shop floor begins with the machine. Arhan brings world-class Japanese machine tool technologies and process know-how to Indian manufacturers — from single high-precision machines to fully automated production cells.",
      "Our engineers study the part, the cycle and the plant before recommending a solution. The result is a line designed around your output targets, quality standards and growth plans, supported from installation through lifetime service.",
    ],
    capabilities: [
      { title: "CNC Machining Centres", text: "Vertical, horizontal and 5-axis machining for complex, high-tolerance components." },
      { title: "Turning & Grinding", text: "High-rigidity lathes and grinding solutions for shafts, bearings and precision parts." },
      { title: "Automated Cells", text: "Robot loading, pallet systems and lights-out machining for continuous production." },
      { title: "Process Engineering", text: "Tooling, fixturing and cycle-time studies that unlock hidden capacity." },
    ],
    benefits: ["Higher precision and repeatability", "Shorter cycle times", "Reduced scrap and rework", "Lifetime service & spares"],
    industries: ["Automotive", "Aerospace", "General Engineering", "Energy", "Medical Devices"],
    image: img("cnc-milling"),
    gallery: [img("cnc-vmc"), img("cmm-probe"), img("laser-cutting")],
    video: "cnc-milling-alu",
    clips: [
      { video: "cnc-turning", title: "Turning", text: "High-rigidity lathes producing shafts and precision turned parts." },
      { video: "robot-shaft-loading", title: "Automated loading", text: "Robots tend machines for continuous, lights-out production." },
      { video: "cmm-inspection", title: "Inspection", text: "CMM measurement verifies every critical dimension." },
    ],
  },
  {
    slug: "mechatronics",
    title: "Mechatronics",
    kicker: "Motion & Intelligence",
    tagline: "Where mechanics, electronics and software move as one.",
    summary:
      "Linear motion, precision actuators, robotics integration and smart controls that bring intelligence to every axis.",
    body: [
      "Modern manufacturing demands machines that sense, decide and move with micron-level control. Arhan's mechatronics practice combines precision mechanical design, drives and sensors with intelligent control software.",
      "From custom positioning stages to complete robotic workstations, we design and integrate systems that are compact, reliable and ready for Industry 4.0 connectivity.",
    ],
    capabilities: [
      { title: "Linear Motion Systems", text: "Ball-screw and linear-motor stages for precise, repeatable positioning." },
      { title: "Robotics Integration", text: "Industrial and collaborative robots for assembly, welding, handling and inspection." },
      { title: "Controls & Sensing", text: "PLC, servo and vision systems that make machines adaptive and data-driven." },
      { title: "Custom Machine Design", text: "Special-purpose machines engineered around a specific product and process." },
    ],
    benefits: ["Micron-level motion control", "Flexible, reprogrammable lines", "Real-time process data", "Compact machine footprint"],
    industries: ["Automotive", "Electronics", "Semiconductor", "Packaging", "Healthcare"],
    image: img("linear-stage"),
    gallery: [img("linear-axis"), img("servo-drive"), img("pneumatic-actuators")],
    video: "servo-actuator",
    clips: [
      { video: "robot-assembly", title: "Robotic assembly", text: "Collaborative robots assembling components at the workstation." },
      { video: "vision-sorting", title: "Machine vision", text: "Camera systems inspect and sort parts in real time." },
      { video: "hmi-engineer", title: "Controls & HMI", text: "PLC and HMI systems give operators full process control." },
    ],
  },
  {
    slug: "material-handling-automation",
    title: "Material Handling & Automation",
    kicker: "Intelligent Flow",
    tagline: "Moving materials smarter — from dock to dispatch.",
    summary:
      "Conveyors, AGVs/AMRs, automated storage and intralogistics software that keep production and warehouses flowing.",
    body: [
      "Every minute a part waits is a minute of lost value. Arhan designs material flow systems that connect machines, lines and warehouses into one continuous, visible operation.",
      "Using proven Japanese intralogistics concepts, we combine conveyors, automated guided vehicles, storage systems and software to cut handling time, improve safety and make every movement traceable.",
    ],
    capabilities: [
      { title: "Conveyor Systems", text: "Roller, belt and overhead conveyors engineered for your layout and loads." },
      { title: "AGV & AMR Fleets", text: "Autonomous vehicles that move material safely between processes." },
      { title: "Automated Storage", text: "High-density AS/RS and smart racking for warehouses and line-side stores." },
      { title: "Flow Software", text: "WMS integration, tracking and analytics for end-to-end visibility." },
    ],
    benefits: ["Faster, safer material movement", "Optimised floor space", "Full traceability", "Lower handling cost"],
    industries: ["Automotive", "FMCG", "E-commerce & Logistics", "Pharma", "Heavy Engineering"],
    image: img("conveyor-system"),
    gallery: [img("agv-fleet"), img("asrs-warehouse"), img("gantry-crane")],
    video: "robot-conveyor-line",
    clips: [
      { video: "sensor-sorting", title: "Sensor sorting", text: "Sensors identify and divert parts automatically along the line." },
      { video: "packaging-line", title: "Dispatch conveyors", text: "Packed goods move to dispatch without manual handling." },
      { video: "agv-line", title: "AGV logistics", text: "Autonomous vehicles carry material between processes." },
    ],
  },
  {
    slug: "semiconductor",
    title: "Semiconductor",
    kicker: "Next-Generation Electronics",
    tagline: "Supporting India's semiconductor ambition with Japanese process technology.",
    summary:
      "Cleanroom-ready equipment, precision handling and process utilities for semiconductor and electronics manufacturing.",
    body: [
      "Semiconductors power every modern industry. As India builds its electronics and chip ecosystem, Arhan connects manufacturers with Japanese process technologies, equipment and expertise.",
      "We support fabs, OSAT and electronics facilities with precision handling, ultra-pure process utilities and automation — engineered for the cleanliness and reliability that semiconductor production demands.",
    ],
    capabilities: [
      { title: "Wafer & Substrate Handling", text: "Precision transfer and positioning for cleanroom environments." },
      { title: "Process Utilities", text: "Ultra-pure water, gas and chemical distribution systems." },
      { title: "Electronics Assembly", text: "Automation for PCB, module and device assembly and test." },
      { title: "Technology Partnerships", text: "Access to Japanese semiconductor equipment and material makers." },
    ],
    benefits: ["Cleanroom-grade reliability", "Higher yield", "Access to Japanese supply chains", "Scalable automation"],
    industries: ["Semiconductor Fabs", "OSAT", "Electronics", "Display & Solar", "Research Institutes"],
    image: img("cleanroom"),
    gallery: [img("pcb"), img("vision-inspection"), img("control-cabinet")],
    video: "cleanroom-wafer",
    clips: [
      { video: "wafer", title: "Wafer handling", text: "Precision transfer and positioning in cleanroom conditions." },
      { video: "vision-sorting", title: "Inspection", text: "Vision systems check components at high speed." },
      { video: "micro-assembly", title: "Process R&D", text: "Equipment trials and process development with partners." },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Innovation                                                          */
/* ------------------------------------------------------------------ */

export const innovations: Offering[] = [
  {
    slug: "safe-oxidation-control",
    title: "Safe Oxidation Control Technology",
    kicker: "Protecting Life & Materials",
    tagline: "Controlling oxidation — the hidden force behind decay.",
    summary:
      "An advanced approach to managing oxidation in water, food, materials and living environments — safely and without harsh chemicals.",
    body: [
      "Oxidation drives corrosion in pipes and machines, spoilage in food and stress in living cells. Arhan's Safe Oxidation Control Technology is designed to manage oxidative reactions so that materials last longer and environments stay healthier.",
      "Developed from Japanese research, the technology can be applied to water systems, industrial processes and consumer products — supporting quality of life while reducing chemical load on the environment.",
    ],
    capabilities: [
      { title: "Water Systems", text: "Reduce oxidative stress and corrosion in industrial and building water circuits." },
      { title: "Food & Agriculture", text: "Help preserve freshness and quality across the value chain." },
      { title: "Materials Protection", text: "Slow degradation of metals and surfaces in demanding conditions." },
      { title: "Wellness Applications", text: "Explore applications that support healthier living environments." },
    ],
    benefits: ["Chemical-free approach", "Longer asset life", "Healthier environments", "Broad application range"],
    industries: ["Water Treatment", "Food Processing", "Agriculture", "Healthcare", "Facilities"],
    image: img("water-sensors"),
    gallery: [img("flow-meters"), img("process-skid"), img("water-piping")],
    video: "water-reactors",
  },
  {
    slug: "structured-water",
    title: "Structured Water",
    kicker: "Water, Reimagined",
    tagline: "Unlocking new performance from the world's most vital resource.",
    summary:
      "Technology that changes the physical behaviour of water to improve process efficiency, hygiene and resource use.",
    body: [
      "Water is at the heart of every industry and every life. Structured Water technology focuses on the physical organisation of water to improve how it performs — in cooling, cleaning, agriculture and daily use.",
      "Arhan works with Japanese technology partners to bring structured water systems to Indian industries and communities, supporting efficiency while conserving a precious resource.",
    ],
    capabilities: [
      { title: "Industrial Process Water", text: "Improve performance in cooling, boiler and cleaning applications." },
      { title: "Agriculture", text: "Support irrigation efficiency and crop vitality." },
      { title: "Buildings & Facilities", text: "Reduce scaling and maintenance in building water systems." },
      { title: "Consumer Use", text: "Bring better water experiences to homes and hospitality." },
    ],
    benefits: ["Lower scaling & maintenance", "Water & energy savings", "Improved hygiene", "Sustainable resource use"],
    industries: ["Manufacturing", "Agriculture", "Hospitality", "Real Estate", "Municipal"],
    image: img("water-ro"),
    gallery: [img("ro-plant"), img("pump-motor"), img("tank-farm")],
    video: "water-tanks",
  },
  {
    slug: "energy-saving-coatings",
    title: "Energy Saving & Functional Coatings",
    kicker: "Smart Surfaces",
    tagline: "A thin layer that makes a big difference.",
    summary:
      "Thermal-barrier and functional coatings that cut energy use, protect surfaces and extend the life of buildings and equipment.",
    body: [
      "Surfaces are where energy is gained or lost. Arhan's energy saving coatings reflect heat, insulate and protect — reducing cooling loads in buildings and improving efficiency in industrial equipment.",
      "Functional coatings add properties such as corrosion resistance, anti-fouling and easy-clean performance, engineered from advanced Japanese material science.",
    ],
    capabilities: [
      { title: "Thermal Barrier Coatings", text: "Reflect solar heat and reduce cooling demand for roofs and walls." },
      { title: "Industrial Insulation", text: "Improve thermal efficiency of tanks, pipes and process equipment." },
      { title: "Anti-corrosion", text: "Protect structures and machines in harsh environments." },
      { title: "Easy-clean Surfaces", text: "Reduce maintenance with low-adhesion, self-cleaning finishes." },
    ],
    benefits: ["Lower energy bills", "Reduced CO₂ emissions", "Longer surface life", "Easy application"],
    industries: ["Buildings", "Manufacturing", "Logistics & Cold Chain", "Energy", "Transport"],
    image: img("coating-booth"),
    gallery: [img("heat-exchanger-plant"), img("pressure-vessel"), img("energy-plant")],
    video: "heat-exchanger",
  },
  {
    slug: "water-repellent-coating",
    title: "Water-repellent Coating",
    kicker: "Advanced Protection",
    tagline: "Surfaces that shed water, dirt and time.",
    summary:
      "High-performance hydrophobic coatings that protect glass, metal, concrete and textiles from water, stains and weathering.",
    body: [
      "Moisture is the starting point of most surface damage. Arhan's water-repellent coatings create an invisible, durable barrier that causes water to bead and roll away — carrying dirt with it.",
      "Suitable for architecture, vehicles, electronics and industrial equipment, the coatings preserve appearance, reduce cleaning and extend service life.",
    ],
    capabilities: [
      { title: "Architectural Surfaces", text: "Protect glass, facades and concrete from water and staining." },
      { title: "Automotive & Transport", text: "Improve visibility and protect exterior surfaces." },
      { title: "Electronics", text: "Shield components and assemblies from moisture." },
      { title: "Industrial Equipment", text: "Reduce corrosion and fouling on exposed equipment." },
    ],
    benefits: ["Long-lasting hydrophobic effect", "Less cleaning", "Weather protection", "Transparent finish"],
    industries: ["Construction", "Automotive", "Electronics", "Marine", "Infrastructure"],
    image: img("curing-oven"),
    gallery: [img("coating-booth"), img("bullet-train"), img("rail-bridge")],
    video: "pipe-system",
  },
  {
    slug: "photocatalyst-technology",
    title: "Photo Catalyst Technology",
    kicker: "Clean by Light",
    tagline: "Harnessing light to purify air, water and surfaces.",
    summary:
      "Photocatalytic materials that use light to break down pollutants, odours and microbes — continuously and naturally.",
    body: [
      "Photocatalysis was pioneered in Japan and is now one of the most promising clean technologies in the world. When light reaches a photocatalytic surface, it triggers reactions that decompose organic pollutants, odours and bacteria.",
      "Arhan brings photocatalyst technology to buildings, hospitals, transport and industry — creating self-cleaning, air-purifying surfaces that work every time light falls on them.",
    ],
    capabilities: [
      { title: "Air Purification", text: "Break down VOCs, odours and pollutants in indoor environments." },
      { title: "Antimicrobial Surfaces", text: "Help reduce microbial load on high-touch surfaces." },
      { title: "Self-cleaning Facades", text: "Keep exteriors cleaner for longer with light-activated coatings." },
      { title: "Water Treatment", text: "Advanced oxidation for degrading contaminants in water." },
    ],
    benefits: ["Works with natural & indoor light", "Continuous purification", "Low maintenance", "Environment-friendly"],
    industries: ["Healthcare", "Buildings", "Transport", "Hospitality", "Water Treatment"],
    image: img("photocatalyst-reactor"),
    gallery: [img("uv-reactor"), img("operating-room"), img("research-lab")],
    video: "process-hall",
  },
];

/* ------------------------------------------------------------------ */
/* Sustainability                                                      */
/* ------------------------------------------------------------------ */

export const sustainability = {
  headline: "Progress that protects the planet.",
  intro:
    "Our mission extends beyond industry. We advance technologies that protect the environment and support the well-being of all living beings — because lasting progress must be sustainable progress.",
  pillars: [
    {
      id: "environmental-vision",
      title: "Environmental Vision",
      tagline: "A cleaner, smarter, more prosperous world.",
      text: "We envision industries that produce more with less — less energy, less waste, less water. By combining Japanese efficiency with India's industrial scale, we aim to make sustainable manufacturing the standard, not the exception.",
      points: ["Energy-efficient manufacturing technologies", "Clean technologies for air, water and surfaces", "Long-life, low-waste engineering"],
      image: img("green-factory"),
      video: "green-plant-aerial",
    },
    {
      id: "our-approach",
      title: "Our Approach",
      tagline: "Sustainability engineered into every solution.",
      text: "Every machine, line and coating we deliver is evaluated for its lifetime impact. Precision reduces scrap, automation reduces energy per part, and functional coatings reduce maintenance and emissions. We work with customers to measure and improve — continuously.",
      points: ["Lifecycle thinking from design to service", "Kaizen-driven continuous improvement", "Partnerships for shared environmental goals"],
      image: img("heat-recovery"),
      video: "robot-line-cell",
    },
    {
      id: "water",
      title: "Water",
      tagline: "Every drop matters.",
      text: "Water is life — and one of the most pressing challenges of our time. Through structured water, safe oxidation control and photocatalytic treatment, we help industries and communities use water more efficiently and keep it cleaner.",
      points: ["Water-saving process technologies", "Chemical-free treatment approaches", "Solutions for industry, agriculture and communities"],
      image: img("water-treatment"),
      video: "river-forest",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Collaborate                                                          */
/* ------------------------------------------------------------------ */

export const collaborate = [
  {
    id: "partner",
    type: "partner" as const,
    title: "Become a Partner",
    tagline: "Grow with a trusted technology bridge.",
    text: "Technology providers, manufacturers and distributors partner with Arhan to reach Indian and global markets — backed by our engineering, sales and service capabilities.",
    points: ["Market entry & localisation", "Joint engineering projects", "Sales, installation & service network"],
    image: img("robot-cell"),
  },
  {
    id: "entrepreneur",
    type: "entrepreneur" as const,
    title: "Entrepreneur Association",
    tagline: "Founders building the future, together.",
    text: "A community for entrepreneurs who want to build technology-led businesses. Members gain access to mentorship, technologies, networks and business opportunities across our group.",
    points: ["Mentorship from industry leaders", "Access to Japanese technologies", "Business matching & events"],
    image: img("research-lab"),
  },
  {
    id: "jba",
    type: "jba" as const,
    title: "Japan Business Association",
    tagline: "Connecting Japan and India, company to company.",
    text: "A platform for Japanese and Indian businesses to discover partners, share knowledge and build long-term collaborations in manufacturing, technology and innovation.",
    points: ["Japan–India business delegations", "Technology & partner matching", "Market insight and cultural bridge"],
    image: img("bullet-train"),
  },
];

/* ------------------------------------------------------------------ */
/* Careers                                                              */
/* ------------------------------------------------------------------ */

export const careersIntro = {
  headline: "Build what's next with us.",
  text: "Join a team that connects Japanese engineering excellence with India's industrial potential. We look for curious, principled people who lead with initiative and grow together.",
  perks: [
    { title: "Global Exposure", text: "Work with Japanese technology partners and international customers." },
    { title: "Learning Culture", text: "Structured training, mentoring and on-site experience in Japan." },
    { title: "Meaningful Work", text: "Projects that improve productivity, the environment and lives." },
    { title: "Growth Paths", text: "Clear career progression in engineering, sales and leadership." },
  ],
  associate: {
    title: "Become an Associate",
    text: "Independent consultants, engineers and business professionals can join Arhan as associates — representing our technologies, developing projects and sharing in their success.",
  },
};

// Sample openings for the demo.
export const positions: Position[] = [
  {
    id: "app-eng-mt",
    title: "Application Engineer — Machine Tools",
    department: "Engineering",
    location: "India",
    type: "Full-time",
    experience: "3–6 years",
    summary: "Lead process studies, machine trials and customer installations for CNC machining solutions.",
    responsibilities: ["Run cycle-time and tooling studies", "Support machine trials and acceptance", "Train customer operators"],
  },
  {
    id: "mech-design",
    title: "Mechatronics Design Engineer",
    department: "Engineering",
    location: "India",
    type: "Full-time",
    experience: "2–5 years",
    summary: "Design special-purpose machines integrating motion, sensors and controls.",
    responsibilities: ["Mechanical & electrical design", "PLC and servo integration", "Commissioning and validation"],
  },
  {
    id: "automation-pm",
    title: "Project Manager — Material Handling",
    department: "Projects",
    location: "India",
    type: "Full-time",
    experience: "6–10 years",
    summary: "Deliver turnkey conveyor, AGV and storage projects from design to handover.",
    responsibilities: ["Own scope, schedule and budget", "Coordinate partners and site teams", "Customer communication"],
  },
  {
    id: "bd-japan",
    title: "Business Development Manager — Japan Desk",
    department: "Business Development",
    location: "Japan / India",
    type: "Full-time",
    experience: "5+ years",
    summary: "Build partnerships between Japanese technology companies and Indian industry.",
    responsibilities: ["Identify and onboard partners", "Lead delegations and events", "Japanese language proficiency preferred"],
  },
  {
    id: "rnd-water",
    title: "R&D Specialist — Water Technologies",
    department: "Innovation",
    location: "India",
    type: "Full-time",
    experience: "2–5 years",
    summary: "Evaluate and adapt structured water and oxidation control technologies for local applications.",
    responsibilities: ["Plan pilot trials", "Analyse performance data", "Work with Japanese research partners"],
  },
  {
    id: "coatings-sales",
    title: "Technical Sales — Functional Coatings",
    department: "Sales",
    location: "India",
    type: "Full-time",
    experience: "3+ years",
    summary: "Grow adoption of energy saving, water-repellent and photocatalyst coatings.",
    responsibilities: ["Develop key accounts", "Run demonstrations", "Prepare technical proposals"],
  },
  {
    id: "intern-eng",
    title: "Graduate Engineer Trainee",
    department: "Engineering",
    location: "India",
    type: "Internship",
    experience: "Freshers",
    summary: "A rotational programme across machine tools, mechatronics and automation.",
    responsibilities: ["Rotations across business units", "Hands-on project work", "Mentorship and training"],
  },
];

/* ------------------------------------------------------------------ */
/* News                                                                 */
/* ------------------------------------------------------------------ */

// Sample news items for the demo.
export const news: NewsItem[] = [
  {
    slug: "arhan-unveils-new-corporate-identity",
    title: "Arhan unveils its new corporate identity and purpose",
    date: "2026-12-01",
    category: "Corporate",
    excerpt: "“Connecting Technology. Empowering Industry. Enriching Lives.” — a renewed identity built on Mission, Vision and Values.",
    body: [
      "Arhan Group today introduced its refreshed corporate identity, defined by a clear Mission, Vision and four core Values: Lead with Initiative, Thrive on Diversity, Embrace Growth and Act with Integrity.",
      "The new identity reflects the group's journey from precision engineering into a broader technology and innovation group spanning machine tools, mechatronics, material handling, semiconductors and sustainability technologies.",
      "“Our identity is defined by the principles that guide our purpose, ambitions and actions,” said the company.",
    ],
    image: img("green-campus"),
  },
  {
    slug: "japan-business-association-launch",
    title: "Japan Business Association opens to members",
    date: "2026-11-12",
    category: "Partnership",
    excerpt: "A new platform for Japanese and Indian companies to meet, collaborate and grow together.",
    body: [
      "Arhan has launched the Japan Business Association, a platform connecting Japanese technology companies with Indian manufacturers, entrepreneurs and institutions.",
      "Members will benefit from partner matching, business delegations and knowledge-sharing events throughout the year.",
    ],
    image: img("bullet-train"),
  },
  {
    slug: "photocatalyst-pilot",
    title: "Photocatalyst coating pilot begins in healthcare facilities",
    date: "2026-10-20",
    category: "Technology",
    excerpt: "Light-activated surfaces are being evaluated for air quality and hygiene performance.",
    body: [
      "Arhan has started a pilot of photocatalyst coatings in healthcare environments to evaluate improvements in indoor air quality and surface hygiene.",
      "The pilot is part of the group's commitment to technologies that enhance quality of life and protect the environment.",
    ],
    image: img("operating-room"),
  },
  {
    slug: "automated-cell-commissioned",
    title: "Robotic machining cell commissioned for automotive customer",
    date: "2026-09-08",
    category: "Technology",
    excerpt: "A lights-out cell combining Japanese CNC technology with robotic loading raises throughput.",
    body: [
      "Arhan engineers commissioned a fully automated machining cell featuring robot loading and in-process gauging for an automotive component manufacturer.",
      "The solution enables continuous production with consistent quality across shifts.",
    ],
    image: img("robot-cell"),
  },
  {
    slug: "water-technology-programme",
    title: "Water technology programme targets industrial savings",
    date: "2026-08-14",
    category: "Sustainability",
    excerpt: "Structured water and safe oxidation control trials aim to reduce scaling, chemicals and water use.",
    body: [
      "A new water technology programme will trial structured water and safe oxidation control technologies at industrial sites.",
      "The programme supports Arhan's Environmental Vision of industries that produce more with less.",
    ],
    image: img("water-ro"),
  },
  {
    slug: "graduate-programme-2027",
    title: "Applications open for the 2027 Graduate Engineer programme",
    date: "2026-07-01",
    category: "Careers",
    excerpt: "A rotational programme across machine tools, mechatronics and automation — with training in Japan.",
    body: [
      "Arhan invites engineering graduates to apply for its Graduate Engineer Trainee programme.",
      "Trainees rotate across business units, work on live projects and receive mentoring from senior engineers.",
    ],
    image: img("research-lab"),
  },
];

/* ------------------------------------------------------------------ */
/* Navigation                                                           */
/* ------------------------------------------------------------------ */

export const nav: NavItem[] = [
  {
    label: "About Arhan",
    href: "/about",
    children: [
      { label: "Our Identity", href: "/about#identity", text: "Who we are and what drives us" },
      { label: "Vision, Mission & Values", href: "/about#values", text: "The principles that guide us" },
      { label: "Message from Founder", href: "/about#founder", text: "A word from our President" },
      { label: "Our Story", href: "/about#story", text: "The journey so far" },
    ],
  },
  {
    label: "Products & Solutions",
    href: "/products",
    children: products.map((p) => ({ label: p.title, href: `/products/${p.slug}`, text: p.kicker })),
  },
  {
    label: "Sustainability",
    href: "/sustainability",
    children: sustainability.pillars.map((p) => ({ label: p.title, href: `/sustainability#${p.id}`, text: p.tagline })),
  },
  {
    label: "Innovation",
    href: "/innovation",
    children: innovations.map((p) => ({ label: p.title, href: `/innovation/${p.slug}`, text: p.kicker })),
  },
  {
    label: "Collaborate",
    href: "/collaborate",
    children: collaborate.map((c) => ({ label: c.title, href: `/collaborate#${c.id}`, text: c.tagline })),
  },
  {
    label: "Careers",
    href: "/careers",
    children: [
      { label: "Positions", href: "/careers#positions", text: "Current openings" },
      { label: "Become an Associate", href: "/careers#associate", text: "Partner with us independently" },
    ],
  },
  { label: "News", href: "/news" },
];

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);
export const findInnovation = (slug: string) => innovations.find((p) => p.slug === slug);
export const findNews = (slug: string) => news.find((n) => n.slug === slug);
