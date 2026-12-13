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
  },
  {
    id: 'telco', title: 'Telco Customer Churn', field: 'Machine learning · FastAPI',
    summary: 'A multi-step React form for estimating customer churn.',
    detail: 'I trained a stacked ensemble with scikit-learn and XGBoost on historical customer records. I built a FastAPI endpoint to run predictions and split the input form into smaller steps in React.',
    evidence: 'The repository documents the prediction API and the React client alongside the model work.',
    code: github + 'Telco-Customer-Churn-Prediction'
  },
  {
    id: 'speech', title: 'Image to Speech', field: 'Python · Accessibility',
    summary: 'Upload a picture of text and listen to it in English.',
    detail: 'I connected Surya text detection and TrOCR recognition to Google Text-to-Speech. The FastAPI service reads the uploaded image and streams the generated audio back to the client.',
    evidence: 'The /image-to-audio/ endpoint in server.py shows the complete path from file upload to audio response.',
    code: github + 'ImageToSpeechFastAPIServer'
  },
  {
    id: 'parking', title: 'Parking Lot Detection', field: 'Computer vision · YOLO',
    summary: 'A video prototype that overlays detections and confidence scores.',
    detail: 'I separated dataset preparation and YOLO training from video processing. The OpenCV script draws the model’s class labels and confidence scores on each frame so I can inspect individual predictions.',
    evidence: 'The repository includes separate dataset, training and video scripts. The training configuration uses 640-pixel inputs and runs on CPU.',
    code: github + 'parking-lot-yolo-server'
  },
  {
    id: 'land', title: 'Land Image Classifier', field: 'Computer vision · TensorFlow',
    summary: 'A four-class convolutional network for land images.',
    detail: 'I built a Keras model for 640 × 640 RGB inputs. Four convolutional blocks increase the channel count from 32 to 256 while pooling reduces spatial resolution.',
    evidence: 'The model definition in main.py shows where I used batch normalization and dropout before classification.',
    code: github + 'land-classifier'
  }
];
