# Candidate Management System

A simple full-stack application to manage candidate information.  
Built with **React (frontend)**, **FastAPI (backend)**, and **MySQL (database)**.

---

## 📖 Project Description

This project is a CRUD (Create, Read, Update, Delete) web application where you can:

- Add new candidates (name, email, phone, status, resume link).
- View all candidates in a table.
- Update existing candidate details.
- Delete candidates from the list.

It demonstrates a modern full-stack architecture with a clear separation of frontend and backend.

---

## ⚙️ Technology Stack

- **Frontend:** React, Axios  
- **Backend:** FastAPI, SQLAlchemy, Pydantic  
- **Database:** MySQL  
- **Other:** CORS Middleware, REST APIs  

---

## 🚀 Setup Instructions

### 1️⃣ Clone Repository
```bash
git clone https://github.com/Ravikanth1432/hr-project-1.git
cd candidate-management
2️⃣ Backend Setup (FastAPI + MySQL)
Navigate to backend folder:

bash
Copy code
cd backend
Create a virtual environment:

bash
Copy code
py -m venv venv
source venv/bin/activate  # on windows
Install dependencies:

bash
Copy code
pip install fastapi uvicorn sqlalchemy mysql-connector-python pydantic
Update database URL in main.py if needed:

python
Copy code
DATABASE_URL = "mysql+mysqlconnector://root:Ravi@1432@localhost:3306/candidates_db"
Run the backend:

bash
Copy code
uvicorn main:app --reload
Backend runs at: http://127.0.0.1:8000

3️⃣ Frontend Setup (React)
Navigate to frontend folder:

bash
Copy code
cd ../frontend
Install dependencies:

bash
Copy code
npm install
Start React dev server:

bash
Copy code
npm start
Frontend runs at: http://localhost:3000

📌 API Overview
Base URL
arduino
Copy code
http://127.0.0.1:8000/api
Endpoints
Method	Endpoint	Description
GET	/candidates	Fetch all candidates
POST	/candidates	Add a new candidate
PUT	/candidates/{id}	Update candidate by ID
DELETE	/candidates/{id}	Delete candidate by ID

Example Candidate JSON
json
Copy code
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone_number": "1234567890",
  "current_status": "Interview Scheduled",
  "resume_link": "http://example.com/resume.pdf"
}


## 📑 API Documentation

This project uses FastAPI’s built-in **Swagger UI** for API documentation.  

- Swagger UI: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)  
- ReDoc UI: [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)  

You can test all endpoints directly in the browser without using Postman or other tools.


## Run locally

### Backend
1. cd backend
2. python -m venv venv
3. # activate venv:
   # Git Bash: source venv/Scripts/activate
4. pip install -r requirements.txt
5. create DB in MySQL: `CREATE DATABASE candidates_db;`
6. set env var DATABASE_URL or create backend/.env:
   DATABASE_URL="mysql+mysqlconnector://root:YOUR_PASS@localhost:3306/candidates_db"
7. uvicorn main:app --reload
8. Swagger UI: http://127.0.0.1:8000/docs

### Frontend
1. cd frontend
2. npm install
3. npm start
4. Open http://localhost:300


👨‍💻 Author
Developed by Ravi Kanth Bunga

