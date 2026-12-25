// Single source of truth for all site content.
// Edit here; every section and the profile panel read from this file.

export const profile = {
  name: 'Tayyab Hussain',
  role: 'AI Engineer',
  location: 'Multan, Pakistan',
  email: 'igntayyab@gmail.com',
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
    id: 'wellai',
    title: 'WellAI',
    subtitle: 'Health assistant over medical documents',
    tech: ['Python', 'LangChain', 'FastAPI', 'React'],
    desc: 'Ask a health question, get an answer grounded in the medical documents it was given, with the source passages shown. Recognised at a hackathon demo.',
    metric: { value: 'RAG', label: 'answers cite their sources' },
    pipeline: ['Medical PDFs', 'Chunk + embed', 'Retrieve', 'LLM answer'],
    url: null,
  },
  {
    id: 'pneumonia',
    title: 'Pneumonia & Disease Detection',
    subtitle: 'Image classifiers for X-rays and crop leaves',
    tech: ['TensorFlow', 'Keras', 'CNN', 'Transfer learning'],
    desc: 'Pretrained CNN backbones fine-tuned on chest X-rays and plant leaf images, with augmentation to make up for small, unbalanced datasets.',
    metric: { value: '90%+', label: 'test accuracy' },
    pipeline: ['Images', 'Augment', 'Fine-tune CNN', 'Classify'],
    url: null,
  },
  {
    id: 'gemma-rag',
    title: 'Gemma RAG',
    subtitle: 'Document Q&A on an open model',
    tech: ['LangGraph', 'LangChain', 'ChromaDB', 'Gemma'],
    desc: 'A RAG pipeline split into swappable LangGraph nodes, so chunking, retrieval and generation can each be tuned and tested on their own.',
    metric: { value: 'Gemma', label: 'open-weights LLM' },
    pipeline: ['Docs', 'ChromaDB', 'LangGraph', 'Cited answer'],
    url: null,
  },
  {
    id: 'stock-forecast',
    title: 'Stock Price Forecasting',
    subtitle: 'Google, Meta and NVIDIA daily prices',
    tech: ['Python', 'LSTM', 'Scikit-learn'],
    desc: 'LSTM and ensemble models compared against simple baselines on the same splits, scored by RMSE.',
    metric: { value: 'LSTM', label: 'vs ensemble baselines' },
    pipeline: ['Prices', 'Windowing', 'LSTM + ensemble', 'RMSE'],
    url: null,
  },
  {
    id: 'churn',
    title: 'Bank Churn & Heart Disease',
    subtitle: 'Tabular prediction you can explain',
    tech: ['XGBoost', 'Scikit-learn', 'SHAP'],
    desc: 'Gradient-boosted models with SHAP plots that show which features push each prediction up or down.',
    metric: { value: '87%', label: 'AUC on bank churn' },
    pipeline: ['Tabular data', 'Features', 'XGBoost', 'SHAP'],
    url: null,
  },
  {
    id: 'sales-app',
    title: 'Sales Management App',
    subtitle: 'Inventory and sales for small shops',
    tech: ['React', 'FastAPI', 'REST'],
    desc: 'Tracks stock and sales with a live dashboard. Local businesses use it for their daily operations.',
    metric: { value: 'Live', label: 'used by local SMBs' },
    pipeline: ['React UI', 'FastAPI', 'Database', 'Dashboard'],
    url: null,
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
