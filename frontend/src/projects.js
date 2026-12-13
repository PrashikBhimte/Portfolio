const github = 'https://github.com/PrashikBhimte/';

export const projects = [
  {
    id: 'aegis', title: 'Aegis Live', field: 'Applied AI · Browser security',
    summary: 'A Chrome extension that checks the page you are viewing and speaks when it finds a phishing risk.',
    detail: 'The Manifest V3 extension sends page text and its URL to a FastAPI service. The service combines Gemini 2.5 Flash analysis with deterministic checks for punycode and newly registered domains; scam reports and a threat feed use Firestore. The extension displays an on-page warning and can speak it through Chrome text-to-speech. I containerized the service for Cloud Run.',
    evidence: 'The repository contains the extension service worker, the analysis endpoint, domain checks, and Firestore integration. The recorded walkthrough shows the extension in use; the original hosted backend is offline.',
    code: github + 'Aegis', recording: 'https://www.linkedin.com/feed/update/urn:li:activity:7439216649054064640/'
  },
  {
    id: 'careslot', title: 'CareSlot', field: 'Flask · React · Healthcare workflows',
    summary: 'A hospital appointment system spanning staff desktop tools and a patient web portal.',
    detail: 'This academic team project connects a Tkinter desktop app for staff, a React patient portal, and a Flask API backed by MySQL. The patient flow includes booking, viewing, and cancelling appointments; staff screens cover patient and doctor records. I worked across the applications and their API integration.',
    evidence: 'The repository contains the Flask routes, MySQL schema, Tkinter screens, and React booking components. It is a prototype rather than a production hospital system.',
    code: github + 'CareSlot'
  },
  {
    id: 'sentiment', title: 'Twitter Sentiment Analysis', field: 'Machine learning · NLP',
    summary: 'Comparing two ways to represent the same text.',
    detail: 'I prepared tweet text and compared a TF-IDF plus logistic regression baseline with DistilBERT embeddings for three-class sentiment classification. The respective overall accuracies were 84% and 83% in the project evaluation. I also packaged a command-line classifier for trying text against the trained approaches.',
    evidence: 'The repository includes training notebooks, model artifacts, a project report, and the CLI package.',
    code: github + 'Twitter-Sentiment-Analysis'
  },
  {
    id: 'telco', title: 'Telco Customer Churn', field: 'Machine learning · FastAPI',
    summary: 'A multi-step React form for estimating customer churn.',
    detail: 'I trained a stacked scikit-learn and XGBoost ensemble on telecom customer records, then served it through FastAPI. The prediction endpoint recreates features such as services used, tenure in years, and a charge ratio before returning a churn label and probability. A multi-step React form makes the input manageable.',
    evidence: 'The repository contains training artifacts, the FastAPI prediction path, the React client, Docker configuration, and a project report.',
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
    summary: 'A webcam prototype that overlays object detections and confidence scores.',
    detail: 'I separated dataset preparation and YOLO training from the live OpenCV stream. The stream script reads webcam frames, runs YOLOv8 inference, and draws bounding boxes, class labels, and confidence scores so individual detections can be inspected.',
    evidence: 'The repository includes separate dataset, training and video scripts. The training configuration uses 640-pixel inputs and runs on CPU.',
    code: github + 'parking-lot-yolo-server'
  },
  {
    id: 'land', title: 'Land Image Classifier', field: 'Computer vision · TensorFlow',
    summary: 'A four-class convolutional network for land images.',
    detail: 'I built a Keras model for 640 × 640 RGB inputs. Four convolutional blocks increase the channel count from 32 to 256 while pooling reduces spatial resolution.',
    evidence: 'The model definition and training script show image augmentation, batch normalization, dropout, validation data, and 20 training epochs.',
    code: github + 'land-classifier'
  },
  {
    id: 'cardiocare', title: 'CardioCare', field: 'Machine learning · FastAPI · React',
    summary: 'A diabetes risk assessment prototype built around a trained classifier.',
    detail: 'I trained a random forest on the Pima Indians Diabetes dataset and built a FastAPI prediction endpoint with a React interface. The API scales eight health inputs and returns both the prediction and class probabilities. The project evaluation reported 78% accuracy and 73% recall for the diabetic class.',
    evidence: 'The public repository includes model training, saved artifacts, the /predict endpoint, a frontend, and a detailed project report. The assessment is a prototype, not a medical diagnosis.',
    code: github + 'CardioCare'
  },
  {
    id: 'paperless', title: 'Paperless Campus', field: 'Team hackathon · FastAPI · Supabase',
    summary: 'A 36-hour team prototype for routing campus approvals and notifications.',
    detail: 'My team built a campus administration prototype around FastAPI and Supabase. The backend includes application routing between students and faculty, action logs, election flows, and email notifications. We built and tested it during a 36-hour hackathon.',
    evidence: 'The public 404-server repository contains application, faculty, and election routes plus the Supabase integration. I describe this as team work because it was built with collaborators.',
    code: github + '404-server'
  },
  {
    id: 'loreengine', title: 'LoreEngine', field: 'Python · Game engine · Developer tools',
    summary: 'A scriptable 3D engine for first-person narrative games.',
    detail: 'I built a Python SDK and a PySide6 editor around a Panda3D renderer and Bullet physics runtime. Authors can assemble scenes, attach reviewed Python behavior scripts, shape story flow, test in the editor, and export standalone games. The project includes example scripts, narrative data, and a portable Windows editor package.',
    evidence: 'The repository contains separate runtime, SDK, editor, narrative, and exporter modules, plus examples and focused tests. It is an actively developed engine, so I present the implemented tools rather than a finished commercial game platform.',
    code: github + 'LoreEngine'
  },
  {
    id: 'lumeide', title: 'LumeIDE', field: 'Python · PyQt6 · Developer tools',
    summary: 'A desktop coding environment with an integrated AI assistant.',
    detail: 'The committed version is a PyQt6 desktop prototype with a project sidebar, tabbed code editor, terminal and log panel, and an assistant called Aura. Its model client routes different requests to Groq, Gemini, or OpenRouter providers and includes retry and fallback handling. A diff preview lets the user review proposed code changes before saving them.',
    evidence: 'The public repository contains the desktop UI, model routing client, tool dispatcher, file tools, and diff preview. This case describes the committed desktop prototype; newer local work is still in progress.',
    code: github + 'LumeIDE'
  },
  {
    id: 'phishsentry', title: 'PhishSentry', field: 'Machine learning · Browser security',
    summary: 'A Chrome extension that escalates suspicious URLs to page-text analysis.',
    detail: 'I built a local FastAPI service and Chrome extension with two analysis stages. A URL model scores each page alongside domain and TLS certificate age checks. Suspicious URLs trigger a second text-classification pass over page content; a positive result redirects the tab to an extension warning page.',
    evidence: 'The repository includes extension scripts, training notebooks, a saved URL model and tokenizer, and the two API endpoints. The committed extension targets a local backend, so it is presented as a prototype.',
    code: github + 'PhishSentry'
  }
];
