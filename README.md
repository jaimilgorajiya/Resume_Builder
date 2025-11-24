# 📄 ResuMyze - Professional Resume Builder

A modern, full-stack web application for creating professional resumes with multiple templates, real-time preview, and PDF export functionality.

![ResuMyze](https://img.shields.io/badge/ResuMyze-Resume%20Builder-violet?style=for-the-badge)
![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=for-the-badge&logo=mongodb)

## ✨ Features

### 🎨 Multiple Professional Templates
- **Modern Professional** - Two-column layout with accent bar
- **Classic ATS** - Traditional single-column, ATS-friendly format
- **Minimal Elegant** - Clean design with left border accents
- **Professional Compact** - Sidebar layout with dark theme

### 🚀 Core Functionality
- ✅ **User Authentication** - Secure signup/login with JWT
- ✅ **Real-time Preview** - See changes instantly as you type
- ✅ **PDF Export** - Download clean, professional PDFs
- ✅ **Auto-save** - Never lose your progress
- ✅ **Multiple Resumes** - Create and manage multiple resumes
- ✅ **Responsive Design** - Works on all devices

### 📝 Resume Sections
- Personal Information (Name, Title, Summary)
- Contact Details (Email, Phone, Location, LinkedIn, GitHub)
- Work Experience
- Education
- Skills with proficiency levels
- Projects with GitHub & Live Demo links
- Certifications

## 🛠️ Tech Stack

### Frontend
- **React 19.1.0** - UI library
- **React Router DOM** - Client-side routing
- **Tailwind CSS 4.1.11** - Styling
- **Lucide React** - Icons
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Clone the Repository
```bash
git clone https://github.com/jaimilgorajiya/Resume_Builder.git
cd Resume_Builder
```

### Backend Setup
```bash
cd backend
npm install

# Create .env file
echo "MONGO_URI=your_mongodb_connection_string" > .env
echo "JWT_SECRET=your_jwt_secret_key" >> .env
echo "PORT=4000" >> .env

# Start the server
npm start
# or for development with auto-reload
nodemon server.js
```

### Frontend Setup
```bash
cd frontend
npm install

# Start the development server
npm run dev
```

The application will be available at:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`

## 🔧 Environment Variables

### Backend (.env)
```env
MONGO_URI=mongodb://localhost:27017/resume_builder
# or MongoDB Atlas connection string
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/resume_builder

JWT_SECRET=your_secret_key_here
PORT=4000
```

## 📁 Project Structure

```
Resume_Builder/
├── backend/
│   ├── models/
│   │   ├── Resume.js
│   │   └── User.js
│   ├── routes/
│   │   ├── resumeRoutes.js
│   │   └── userRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── forms/
│   │   │   │   ├── PersonalInfoForm.jsx
│   │   │   │   ├── EducationForm.jsx
│   │   │   │   ├── ExperienceForm.jsx
│   │   │   │   ├── SkillsForm.jsx
│   │   │   │   ├── ProjectsForm.jsx
│   │   │   │   └── CertificationsForm.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── ResumePreview.jsx
│   │   │   └── TemplateSelector.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ResumeEditor.jsx
│   │   │   └── TemplatesPage.jsx
│   │   ├── context/
│   │   │   └── userContext.jsx
│   │   ├── utils/
│   │   │   ├── axiosInstance.js
│   │   │   ├── apiPaths.js
│   │   │   └── helper.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 🎯 Usage

1. **Sign Up / Login**
   - Create an account or login with existing credentials

2. **Create a Resume**
   - Click "Create New Resume" on the dashboard
   - Select a template from the gallery

3. **Fill in Your Information**
   - Complete all sections: Personal Info, Experience, Education, Skills, Projects, Certifications
   - Use the real-time preview to see your changes

4. **Export to PDF**
   - Click "Show Preview" to view your resume
   - Click "Export PDF" to download
   - **Important**: In the print dialog, uncheck "Headers and footers" for a clean PDF

## 🎨 Templates

### Modern Professional
- Two-column layout
- Accent bar on the left
- Perfect for creative professionals

### Classic ATS
- Single-column format
- ATS-friendly with underlined headings
- Ideal for corporate jobs

### Minimal Elegant
- Clean design with left border
- Minimalist approach
- Great for tech professionals

### Professional Compact
- Sidebar layout
- Dark sidebar with skills and education
- Modern and space-efficient

## 🔐 API Endpoints

### Authentication
- `POST /api/user/register` - Register new user
- `POST /api/user/login` - Login user

### Resume Management
- `GET /api/resume` - Get all user resumes
- `GET /api/resume/:id` - Get specific resume
- `POST /api/resume` - Create new resume
- `PUT /api/resume/:id` - Update resume
- `DELETE /api/resume/:id` - Delete resume

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the 'dist' folder
```

### Backend (Heroku/Railway)
```bash
cd backend
# Ensure all environment variables are set
# Deploy using your platform's CLI
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Jaimil Gorajiya**
- LinkedIn: [Jaimil Gorajiya](https://www.linkedin.com/in/jaimilgorajiya/)
- GitHub: [@jaimilgorajiya](https://github.com/jaimilgorajiya)

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)
- Built with [React](https://react.dev/) and [Express](https://expressjs.com/)

## 📧 Contact

For any queries or suggestions, feel free to reach out:
- Email: milgorajiya@gmail.com
- LinkedIn: [Jaimil Gorajiya](https://www.linkedin.com/in/jaimilgorajiya/)

---

<div align="center">
  <p>Made with ❤️ by Jaimil Gorajiya</p>
  <p>⭐ Star this repo if you found it helpful!</p>
</div>
