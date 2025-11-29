## 🧠Cloud Chatbot System

## 🚀 Project Overview
This web application is an intelligent chatbot designed to answer cloud computing queries using semantic search. Built with Flask and MySQL, it supports dynamic Q&A, learning new responses, and delivering answers through a responsive Tailwind-styled interface. Fully deployable on Render and Docker-ready for scalability.

## ✨ Features
- 💬 Ask Questions via chat interface
- 🧠 Semantic Search using SentenceTransformer
- 🛠️ Teach New Responses via /teach route
- 📄 MySQL Database for persistent Q&A storage
- 🎨 Tailwind CSS UI with typing animation and quick replies
- 🐳 Docker Support for containerized deployment
- ☁️ Live Deployment on Render

## 🛠️ Tech Stack
- Frontend: HTML, Tailwind CSS, JavaScript
- Backend: Python, Flask, flask-cors
- Database: MySQL
- AI Model: SentenceTransformer (all-MiniLM-L6-v2)
- Deployment: Render + Docker
- IDE: Visual Studio Code

## 📦 Setup Instructions
1. Clone the repository
```
git clone https://github.com/omvs54/CodeAlpha_AIChatbox.git
cd CodeAlpha_AIChatbox
```
2. Install dependencies
```
pip install -r requirements.txt
```
3. Run locally
```
python app.py
```
## Visit: http://127.0.0.1:5000/

## Live Demo

https://github.com/user-attachments/assets/40768445-b9ee-440e-a147-8f962bbe7dae




## 🔗 API Endpoints
- POST /chat → { "message": "your question" }
- POST /teach → { "question": "...", "answer": "..." }

## 📸 Screenshots
<img width="1920" height="1080" alt="Screenshot (72)" src="https://github.com/user-attachments/assets/595af564-2061-4de4-bfd1-1da952af544c" />
<img width="1920" height="1080" alt="Screenshot (73)" src="https://github.com/user-attachments/assets/3ea22a21-3ea3-4456-a8c5-8588f2613b81" />
<img width="1920" height="1080" alt="Screenshot (74)" src="https://github.com/user-attachments/assets/7eddfe08-28fd-4d92-8a1a-b055666ef59b" />
<img width="1920" height="1080" alt="Screenshot (75)" src="https://github.com/user-attachments/assets/c32d0aa6-657c-49b6-8893-e7375ef99183" />
<img width="1920" height="1080" alt="Screenshot (76)" src="https://github.com/user-attachments/assets/fc2476d6-6773-4ac8-a517-36d10068e5c6" />
<img width="1920" height="1080" alt="Screenshot (77)" src="https://github.com/user-attachments/assets/a7ea81ba-1f1a-4480-b2b6-0b57f3b2733a" />
<img width="1920" height="1080" alt="Screenshot (78)" src="https://github.com/user-attachments/assets/d219b83a-4f09-4058-b0d5-de1a26b3af0a" />
<img width="1920" height="1080" alt="Screenshot (79)" src="https://github.com/user-attachments/assets/63fdef02-a53a-4f30-9740-5db16e84611b" />
<img width="1920" height="1080" alt="Screenshot (80)" src="https://github.com/user-attachments/assets/dc9b1ef5-1964-4455-bdca-88f323fc228a" />

## 👨‍💻 Author
## Om Satarkar
Intern @ CodeAlpha
Passionate about clean UI, robust backend logic, and scalable web apps.

## 📄 License
This project is licensed under the MIT License.



