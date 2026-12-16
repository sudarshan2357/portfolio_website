export const CONTACT = {
  workEmail: 'sudarshan.9884@gmail.com',
  altEmail: 'rishabhsingh2537@gmail.com',
  phoneDisplay: '+91 88266 59884',
  phoneTel: '+918826659884',
  whatsapp: 'https://wa.me/918826659884',
  linkedin: 'https://linkedin.com/in/sudarshan253',
  github: 'https://github.com/sudarshan2357',
  leetcode: 'https://leetcode.com/u/Sudarshan8825/',
}

export const PROJECTS = [
  {
    id: 'hopsettle',
    tone: 'sky',
    title: 'HopSettle',
    kicker: 'Offline UPI-style payments over a simulated Bluetooth mesh',
    body: [
      'A phone with no internet signs and encrypts a payment and hands it to nearby phones. The first one online uploads it, and the backend verifies and settles it exactly once, even when the same packet arrives many times at once.',
      'It is a simulation: there is no real Bluetooth, and I describe it as mesh-routed deferred settlement, not real-time offline UPI.',
    ],
    facts: [
      ['19', 'unit and integration tests'],
      ['3', 'threads in the concurrency test'],
      ['2', 'settlement bugs I found and fixed'],
    ],
    points: [
      'RSA-OAEP with AES-256-GCM keeps payments private from the phones carrying them; Ed25519 signatures prove who sent them.',
      'An atomic claim on the ciphertext hash, unique database constraints and optimistic locking block duplicates.',
      'Bug one: a re-encoded packet slipped past duplicate detection and paid twice. Bug two: a temporary database failure lost a payment. Both have regression tests that run on every push.',
    ],
    stack: 'Java 17 · Spring Boot · Spring Data JPA · H2 · JUnit 5 · Docker · GitHub Actions',
    links: [['Read the code', 'https://github.com/sudarshan2357/hopsettle']],
  },
  {
    id: 'campaign',
    tone: 'orange',
    title: 'Campaign Budget Planner',
    kicker: 'HackerRank Orchestrate, December 2026 · Rank #1,933',
    body: [
      'Built in a 24-hour hackathon: an agent that decides where a marketing agency should spend each client’s remaining campaign budget, with a plan for each of 500 requests.',
      'Python makes every money decision. Gemini only reads free text and writes explanations, so the model never sets a dollar amount.',
    ],
    facts: [
      ['500', 'plans produced'],
      ['37/37', 'worked samples pass'],
      ['0', 'API calls to reproduce the run'],
    ],
    points: [
      'A separate evaluator that shares no code with the planner rechecked every plan.',
      'A later v2 changed none of the 500 plans, so I documented the gaps instead of claiming gains.',
      'The results viewer uses synthetic data; it is not a live agent.',
    ],
    stack: 'Python · Google Gemini API · LLM evaluation · Vercel',
    links: [
      ['Open the results viewer', 'https://campaigns-results-viewer.vercel.app'],
      ['Read the code', 'https://github.com/sudarshan2357/hackerrank-orchestrate-december26'],
    ],
    media: true,
  },
  {
    id: 'prism',
    tone: 'paper',
    title: 'PRISM',
    kicker: 'A planning engine where the model proposes and Java decides',
    body: [
      'A deterministic constraint engine validates every plan and forces a replan when a rule is broken, so the model never judges its own output.',
      'In the public repository the Gemini client is a stub that returns a fixed response. The loop, rules and persistence are real.',
    ],
    facts: [
      ['3', 'attempts at most per plan'],
      ['4', 'plan states stored for audit'],
    ],
    points: [
      'Broken rules come back as typed Violation objects and go into the next request.',
      'Three service layers keep the model client, the rules and the planning loop apart.',
    ],
    stack: 'Java · Spring Boot · JPA (Hibernate) · Google Gemini API',
    links: [['Read the code', 'https://github.com/sudarshan2357/prism-planner-engine']],
  },
  {
    id: 'travixy',
    tone: 'ink',
    title: 'Travixy',
    kicker: 'Full-stack travel booking platform, live on the web',
    body: [
      'Five modules (auth, tours, bookings, reviews and users) behind a React frontend with search, date-range booking and live pricing.',
    ],
    facts: [
      ['18', 'REST endpoints'],
      ['5', 'MongoDB collections'],
    ],
    points: [
      'JWT and cookie authentication with role-based authorization middleware.',
      'MVC backend with availability queries and dynamic price calculation.',
    ],
    stack: 'MongoDB · Express.js · React · Node.js · JWT',
    links: [
      ['Visit Travixy', 'https://travixy.netlify.app/'],
      ['Frontend code', 'https://github.com/sudarshan2357/travixy_frontend'],
      ['Backend code', 'https://github.com/sudarshan2357/travixy_backend'],
    ],
  },
]

export const SKILLS = [
  ['Languages', 'Java 17, JavaScript, Python, SQL'],
  ['Backend', 'Spring Boot, Spring Data JPA, Hibernate, REST, Node.js, Express.js, FastAPI'],
  ['AI engineering', 'LLM API integration (Gemini), prompt engineering, structured outputs, agentic workflows, RAG chatbots, Claude Artifacts'],
  ['Frontend', 'React, Tailwind CSS, HTML, CSS'],
  ['Data', 'MySQL, MongoDB, Oracle SQL, H2'],
  ['Delivery', 'JUnit 5, Maven, Docker, AWS EC2, GitHub Actions, Git, Nginx, Postman'],
  ['Foundations', 'Data structures and algorithms, OOP, concurrency, DBMS, system design, operating systems'],
]

export const CREDENTIALS = [
  ['B.Tech, Computer Science and Engineering', 'IES College of Technology, Bhopal (RGPV), Oct 2022 to June 2026'],
  ['450+ LeetCode problems', '100-day streak and the 200 Days Badge'],
  ['HackerRank Orchestrate certificate', 'December 2026 edition, final rank #1,933'],
  ['NPTEL', 'Programming in Java; Database Management Systems'],
  ['Academor', 'Letter of Recommendation and Certificate of Outstanding Performance in Web Development'],
  ['LinkedIn certifications', 'Computer Networks and Internet Protocol, SQL basics, Foundation of Cloud IoT Edge ML, Soft Skills Development'],
]

export const KNOWN_REPOS = {
  hopsettle: ['Java', 'Offline payment settlement over a simulated mesh'],
  'prism-planner-engine': ['Java', 'Constraint-based planning engine'],
  'hackerrank-orchestrate-december26': ['Python', 'Campaign budget agent from HackerRank Orchestrate'],
  'leetcode-solutions': ['Java', 'LeetCode solutions with notes on approach and complexity'],
  'leads-stream': ['', 'Meta Lead Ads on a live React Native screen (setup in progress)'],
  travixy_frontend: ['JavaScript', 'Travixy React frontend'],
  travixy_backend: ['JavaScript', 'Travixy Express API'],
  Weather: ['JavaScript', 'Weather app'],
  Calculator: ['JavaScript', 'Calculator'],
  'Monuments-Project': ['HTML', 'Monuments website'],
}
export const HIDDEN_REPOS = ['metadigix', 'meritly', 'portfolio_website', 'sudarshan2357']
