// Single source of truth for all site content.
// Edit here; every section and the profile panel read from this file.

export const profile = {
  name: 'Tayyab Hussain',
  role: 'AI Engineer',
  location: 'Multan, Pakistan',
  email: 'ai.tayyab.hsn@gmail.com',
  phone: '+92 328 0853989',
  github: 'https://github.com/igntayyab',
  linkedin: 'https://linkedin.com/in/igntayyab',
  photo: '/tayyab-hussain.webp',
  cutout: '/tayyab-cutout.webp', // same photo, transparent background (hero)
  education: { school: 'Bahauddin Zakariya University', short: 'BZU, Multan', degree: 'BS Information Technology', cgpa: '3.40', years: '2022 – 2026' },
}

// `metric` and `pipeline` drive the visual side of each project card.
// TODO: give each project its own repo / demo URL in `url`.
export const projects = [
  {
    id: 'fieldops-ai',
    title: 'FieldOps AI',
    subtitle: 'Chat-first field service, from complaint to confirmed fix',
    tech: ['LangGraph', 'LangChain', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis', 'React', 'TypeScript'],
    desc: 'Customers report a problem in chat, admins review and assign it, and technicians do the job with an AI assistant. A LangGraph workflow moves each complaint along, while people confirm the actions and fixed rules rank the technicians. In active development; document search is being built now.',
    metric: { value: '3 roles', label: 'customer, admin and technician, each with their own assistant' },
    pipeline: ['Chat report', 'Admin review', 'AI investigation', 'Technician', 'Customer confirms'],
    url: 'https://github.com/tyyb4456/fieldOps-Ai-FYP',
  },
  {
    id: 'clinic-assistant',
    title: 'Clinic Front Desk Assistant',
    subtitle: 'Patient questions answered in English, Urdu and Roman Urdu',
    tech: ['LangGraph', 'FastAPI', 'PostgreSQL', 'pgvector', 'Gemini', 'React', 'TypeScript'],
    desc: "Patients type or speak a question about timings, fees or test preparation and get an answer from the clinic's own documents, with sources. It gives no medical advice, sends emergencies to urgent care, and logs what the documents don't cover for staff. Each clinic's data is kept separate in the database.",
    metric: { value: '58/58', label: 'test questions handled the right way, on demo clinic documents' },
    pipeline: ['Text or voice', 'Safety check', 'Hybrid search', 'Grade passages', 'Cited answer'],
    url: 'https://github.com/tyyb4456/clinic-assistant',
  },
  {
    id: 'agri-advisor',
    title: 'Agri Advisor AI',
    subtitle: 'Crop advice for Punjab farmers on WhatsApp',
    tech: ['LangChain', 'Gemini', 'FastAPI', 'PostgreSQL', 'Celery', 'Redis', 'Docker'],
    desc: 'Farmers send a question or a crop photo on WhatsApp and get advice in Urdu or English, with local weather taken into account. Code checks every reply for pesticide doses and product names, and serious or unclear cases are listed for extension workers.',
    metric: { value: 'Urdu', label: 'and English, by text or crop photo' },
    pipeline: ['WhatsApp', 'Photo analysis', 'Gemini agent', 'Safety check', 'Reply'],
    url: 'https://github.com/tyyb4456/agri-advisory',
  },
  {
    id: 'debate-ai',
    title: 'DebateAI',
    subtitle: 'Practise arguing against a team of AI agents',
    tech: ['LangGraph', 'LangChain', 'FastAPI', 'PostgreSQL', 'Tavily', 'React', 'Three.js'],
    desc: 'Pick a topic and argue your side. A moderator agent decides which specialists join each turn: they score your argument, spot fallacies, search the web for evidence, ask probing questions and argue back. Replies stream live, and a report at the end shows how you did.',
    metric: { value: '6 agents', label: 'including a moderator that runs the debate' },
    pipeline: ['Your argument', 'Moderator', 'Specialist agents', 'Live reply', 'Growth report'],
    url: 'https://github.com/tyyb4456/debate-forge',
  },
  {
    id: 'kapraos',
    title: 'KapraOS',
    subtitle: 'Shop management for fabric and fashion retailers',
    tech: ['Deep Agents', 'LiveKit', 'FastAPI', 'PostgreSQL', 'Redis', 'React', 'TypeScript'],
    desc: 'Runs stock, sales, purchases, customer and supplier khata, and double-entry accounts for many shops, each with its own separate data. Shopkeepers can type or talk to an AI assistant to check the numbers or record a sale, payment, expense or return, and nothing is saved until they approve it.',
    metric: { value: 'Voice', label: 'or chat, with approval before anything is saved' },
    pipeline: ['Voice or chat', 'AI agent', 'Shopkeeper approves', 'Stock + khata', 'Ledger'],
    url: 'https://github.com/tyyb4456/kapraOS',
  },
]

export const skillGroups = [
  { name: 'LLMs & RAG', items: ['LangChain', 'LangGraph', 'ChromaDB', 'Pinecone', 'pgvector', 'HuggingFace', 'Prompt design'] },
  { name: 'ML & Deep Learning', items: ['TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'XGBoost', 'OpenCV'] },
  { name: 'Backend & Deploy', items: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Docker', 'Azure', 'Git', 'SQL'] },
  { name: 'Languages & Web', items: ['Python', 'JavaScript', 'TypeScript', 'React', 'C++'] },
]

export const services = [
  {
    title: 'ML models',
    desc: 'You have data and a prediction problem. I train the model, show you honest metrics, and wrap it in an API.',
    points: ['Classification, vision, forecasting', 'Evaluation report you can read', 'FastAPI + Docker endpoint'],
  },
  {
    title: 'RAG & LLM apps',
    desc: 'You have documents nobody can search. I build a Q&A system over them that cites where each answer came from.',
    points: ['PDFs, wikis, databases', 'Vector search + re-ranking', 'Chat UI or plain API'],
  },
  {
    title: 'Full-stack AI apps',
    desc: 'You need the model inside a real product. I build the React front end and the Python back end around it.',
    points: ['React + FastAPI', 'Auth, logging, error handling', 'Deployed to Azure or your cloud'],
  },
]

export const experience = [
  {
    role: 'Machine Learning Engineer',
    company: 'Freelance, remote',
    period: '2023 – Present',
    points: [
      'Built ML pipelines covering preprocessing, feature engineering, cross-validation and tuning',
      'Trained TensorFlow/Keras models for medical imaging and crop disease detection, 90%+ test accuracy',
      'Built RAG pipelines with LangChain, LangGraph and vector databases for document Q&A',
      'Shipped a React + FastAPI sales management system now used by local businesses',
      'Built 6+ AI prototypes in 24–48 hour hackathons; placed 2nd of 50+ international teams',
    ],
  },
]

// TODO: add the hackathon's name and links to your Kaggle profile / certificate.
export const achievements = [
  { title: 'Kaggle Master', year: '2024', desc: 'For notebooks and competition work across EDA, ML and deep learning.', url: null },
  { title: '2nd place, International AI Hackathon', year: '2024', desc: 'Out of 50+ teams, with an end-to-end AI build.', url: null },
  { title: 'App in daily use', year: '2025', desc: 'The sales management app runs day-to-day operations for local businesses.', url: null },
]
