Micro-Certification Platform
A mini-certification engine that allows students to take quizzes, view their results instantly, and download a personalized PDF certificate. This project is a foundational version designed to be later integrated into a larger Learning Management System (LMS).

✨ Features
Quiz Interface: Students can attempt Multiple Choice Questions (MCQs) one by one.

Instant Results: View your score and pass/fail status immediately after submission.

PDF Certificate: A personalized PDF certificate with the student's name, quiz title, and score is automatically generated and is available for download.

User Management: Basic user login and registration functionality.

Data Persistence: All quiz data, user information, and results are stored in an SQLite database.

🚀 Technologies
Frontend:

React: A JavaScript library for building user interfaces.

React Router: For handling navigation between different pages.

Axios: For making API calls to the backend.

Backend:

Node.js: A JavaScript runtime for building the server.

Express.js: A web framework for creating the REST API.

sqlite3: A serverless, file-based database for storing application data.

pdfkit: A library for generating PDF documents.

📦 Getting Started
Follow these steps to set up and run the project on your local machine.

Prerequisites
You need to have Node.js and npm installed on your system.

1. Clone the Repository
Clone the project from GitHub to your local machine.

git clone https://github.com/your-username/your-repository-name.git
cd your-repository-name
2. Backend Setup
Navigate to the backend directory, install the dependencies, and set up the database.

cd backend
npm install
The database is a file-based SQLite database. You need to create the tables by running the setup script.

node setup_sqlite.js
This will create a database.db file with all the required tables.

3. Frontend Setup
Open a new terminal window, navigate to the frontend directory, and install the dependencies.

cd ../frontend
npm install
🏃 Running the Application
You need to run the backend and frontend in separate terminals.

Step 1: Start the Backend
In the first terminal, navigate to the backend directory and start the server.

cd backend
node server.js
The server will run on http://localhost:5000.

Step 2: Start the Frontend
In the second terminal, navigate to the frontend directory and start the React app.

cd frontend
npm start
The application will open in your default browser at http://localhost:3000
