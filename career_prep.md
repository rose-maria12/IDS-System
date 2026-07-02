# Career & Interview Prep: Sentinel NIDS

## 📄 Resume Integration

### Project Title
**Sentinel NIDS: Real-Time Machine Learning Network Intrusion Detection System**

### Resume Bullet Points (ATS-Friendly)
- Engineered a full-stack cybersecurity application using **FastAPI** and **React** to detect 4 major network attack categories (DoS, Probe, U2R, R2L) with **76.1% accuracy** on the NSL-KDD benchmark.
- Developed an optimized ML pipeline using **Scikit-learn**, implementing robust preprocessing, feature scaling, and addressing class imbalance via weighted loss functions.
- Integrated **Explainable AI (XAI)** logic to provide human-readable justifications for model predictions, improving analyst trust and decision-making speed.
- Designed a high-performance **FastAPI** backend supporting bulk CSV processing and sub-200ms prediction latency.
- Built a premium **SOC Dashboard** with **Recharts** for real-time visualization of attack trends and feature importance analytics.

### LinkedIn Project Description
Successfully built "Sentinel NIDS," an end-to-end network security solution that bridges the gap between raw data science and practical security operations. The system monitors network traffic and identifies malicious activities using a Decision Tree ensemble model. Key features include a real-time prediction engine, batch processing for historical auditing, and a stunning dark-themed SOC interface. 

---

## 🎙️ Mock Interview Q&A

### Technical: Machine Learning
**Q: Why was the NSL-KDD dataset chosen over the original KDD'99?**
*A: NSL-KDD was chosen because it solves the inherent issues of the KDD'99 dataset, specifically the redundant records in the training set and the selection of duplicates in the test set, which biased classifiers towards frequent records and skewed evaluation metrics.*

**Q: Why did Accuracy alone not tell the whole story?**
*A: In cybersecurity, classes are highly imbalanced (e.g., U2R attacks are rare but critical). Accuracy can be misleading if a model simply predicts the majority class. I prioritized the F1-Score and Precision/Recall to ensure high-risk attacks were not missed (High Recall) while minimizing false alarms (High Precision).*

### Technical: Backend / System Design
**Q: How would you scale this to handle 10Gbps of traffic?**
*A: Currently, the system handles traffic record-by-record. For 10Gbps, I would introduce a message broker like Apache Kafka or RabbitMQ to buffer incoming packets. I would then deploy the ML model as a set of horizontally scaled workers (using Kubernetes) and use a high-performance data plane like DPDK to ingest packets.*

### Technical: Cybersecurity
**Q: What is the difference between an IDS and an IPS?**
*A: An Intrusion Detection System (IDS) is passive; it monitors and alerts. An Intrusion Prevention System (IPS) is active; it sits in the traffic path and can automatically drop malicious packets in real-time according to pre-defined rules or ML confidence thresholds.*
