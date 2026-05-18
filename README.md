

# School Management Platform
A modern, full-stack school management system developed as an End of Year Project (Projet de Fin d'Année - PFA). This platform streamlines academic administration, offering intuitive dashboards, schedule management, and an AI-driven student synthesis algorithm.
## 🚀 Features
- **Administrative Dashboard**: A centralized, glassmorphism-styled UI for managing school operations.
- **Role-Based Access**: Dedicated portals and workflows for administrators, teachers, and students.
- **AI-Driven Insights**: Integration with Anthropic's Claude AI for intelligent student synthesis and data analysis.
- **Schedule Management**: An intuitive Outlook-style calendar for timetables and scheduling.
- **Grades & Absences**: Automated workflows for tracking, grading, and absence management.
- **Document Processing**: Built-in PDF parsing for extracting relevant academic data.
## 💻 Tech Stack
### Frontend
- **Framework:** React 19 with Vite
- **Routing:** React Router v7
- **Styling:** Custom CSS (Glassmorphism design system)
- **Icons & Charts:** Lucide React, Recharts
- **HTTP Client:** Axios
### Backend
- **Server:** Node.js with Express
- **Database:** SQLite3
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs for security
- **AI Integration:** Anthropic AI SDK
- **Utilities:** `pdf-parse` for document handling
## 🛠️ Installation & Setup
1. **Clone the repository** (if applicable)
   ```bash
   git clone <your-repo-url>
   cd "the new pfa project"
Setup the Backend

bash
cd server
npm install
# Create a .env file and add your ANTHROPIC_API_KEY, JWT_SECRET, etc.
npm start
Setup the Frontend

bash
cd client
npm install
npm run dev
Access the application Open your browser and navigate to http://localhost:5173 (or the port specified by Vite).

📂 Project Structure
text
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application views (Dashboards, etc.)
│   │   └── App.jsx         # Main React component
│   └── package.json
├── server/                 # Express backend application
│   ├── src/
│   │   ├── controllers/    # Route controllers (aiController, gradeController, etc.)
│   │   ├── routes/         # Express routes (moduleRoutes, timetableRoutes, etc.)
│   │   └── models/         # Database models/queries
│   ├── server.js           # Server entry point
│   └── package.json
└── README.md
👥 Authors
Anas Erchicha
Ettahiri
