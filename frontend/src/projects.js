const github = 'https://github.com/PrashikBhimte/';

export const projects = [
  {
    id: 'aegis', title: 'Aegis Live', field: 'Applied AI · Browser security',
    summary: 'An anti-phishing assistant inside Chrome.',
    detail: 'I connected a Chrome extension to a Gemini-powered FastAPI service so people could assess suspicious pages while browsing. I packaged the API with Docker, used Firestore for storage and deployed the service to Cloud Run.',
    evidence: 'The original backend is offline. The recorded walkthrough shows the extension in use.',
    code: github + 'Aegis', recording: 'https://www.linkedin.com/feed/update/urn:li:activity:7439216649054064640/'
  },
  {
    id: 'lore', title: 'LoreEngine', field: 'Python · Developer tools',
    summary: 'A scriptable engine for first-person stories.',
    detail: 'I built LoreEngine iteratively with Codex to give game authors a Python interface for first-person storytelling. The PySide6 editor handles authoring, while Panda3D and Bullet handle rendering and physics.',
    evidence: 'The repository includes the Python SDK, example projects and an architecture map showing how the editor and runtime fit together.',
    code: github + 'LoreEngine'
  },
  {
    id: 'sentiment', title: 'Twitter Sentiment Analysis', field: 'Machine learning · NLP',
    summary: 'Comparing two ways to represent the same text.',
    detail: 'I compared a TF-IDF baseline with DistilBERT embeddings for sentiment classification. The baseline reached 84% overall accuracy and the embedding comparison reached 83%. On this evaluation, the simpler representation finished one percentage point ahead.',
    evidence: 'The public repository contains the analysis behind the comparison.',
    code: github + 'Twitter-Sentiment-Analysis'
  }
];

