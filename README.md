# Sentinel NIDS: AI-Powered Network Intrusion Detection System

Sentinel is a production-quality, full-stack cybersecurity application designed to detect and classify malicious network traffic in real-time. Built with a high-performance FastAPI backend and a modern React "SOC" Dashboard, it leverages machine learning to identify threats like DoS, Probes, and privilege escalation attacks.

## 🚀 Key Features
- **Real-Time Classification**: Individual packet analysis with sub-200ms latency.
- **Bulk Analysis**: Upload large datasets (CSV) for rapid threat assessment.
- **SOC-Style Dashboard**: Interactive analytics and attack distribution visualizations.
- **Explainable AI (XAI)**: Understand *why* a connection was flagged as an attack.
- **Production-Ready**: Sanitized inputs, robust error handling, and scalable architecture.

## 🛠️ Tech Stack
- **Frontend**: React 18, Vite, Tailwind CSS, Recharts, Lucide Icons.
- **Backend**: FastAPI, Python 3.10+, Uvicorn.
- **Machine Learning**: Scikit-learn (Decision Tree Classifier), Pandas, NumPy, Joblib.
- **Dataset**: NSL-KDD (Standard benchmark for IDS).

## 📁 Project Structure
```
IDS system/
├── backend/
│   ├── main.py          # FastAPI Server
│   ├── train.py         # ML Pipeline (Preprocessing + Training)
│   └── preprocess.py    # Feature engineering utilities
├── frontend/
│   ├── src/
│   │   ├── pages/       # Dashboard, Detection, Analytics, About
│   │   └── App.jsx      # Main layout
├── data/
│   ├── KDDTrain.csv     # Training data
│   └── KDDTest.csv      # Testing data
├── models/
│   └── nids_best_model.joblib # Saved best-performing model
└── notebooks/           # EDA and Analysis scripts
```

## ⚙️ Installation & Setup

### Prerequisites
- Python 3.10+
- Node.js 18+

### 1. Backend Setup
```bash
cd backend
pip install -r ../requirements.txt
# Generate the model (if not present)
python train.py
# Start the server
python main.py
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 📊 Model Performance
The system uses a Decision Tree classifier, which achieved the following metrics on the difficult NSL-KDD test set:
- **Accuracy**: 76.1%
- **F1-Score**: 0.73
- **Primary Detection Focus**: DoS, Reconnaissance (Probe), R2L, U2R.

## 📜 API Documentation
Access the interactive OpenAPI (Swagger) docs at `http://localhost:8000/docs`.

- `POST /predict`: JSON input for single record classification.
- `POST /upload`: CSV file upload for bulk processing.
- `GET /health`: System status check.
