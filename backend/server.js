import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import { connectDB } from './config/db.js';
import userRoutes from './routes/userRoutes.js';
import resumeRoutes from './routes/resumeRoutes.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.get("/", (req, res) => {
  res.status(200).send("Resume Builder Backend is running 🚀");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});


// ✅ Render requires this
const PORT = process.env.PORT || 4000;

// ✅ CORS configuration for production and development
const corsOptions = {
  origin: [
    'https://resume-builder-jaimilgorajiya.vercel.app',
    'http://localhost:5173',  // For local development
    'http://localhost:3000'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));
app.use(express.json());

// ✅ Connect DB safely
connectDB();

// ✅ APIs
app.use('/api/auth', userRoutes);
app.use('/api/resume', resumeRoutes);

// ✅ Static uploads (Render compatible)
app.use(
  '/uploads',
  express.static(path.join(__dirname, 'uploads'), {
    setHeaders: (res, _path) => {
      res.set('Access-Control-Allow-Origin', '*'); // ✅ allow all
    },
  })
);

// ✅ Base route
app.get('/', (req, res) => {
  res.send('API WORKING');
});

// ✅ Must bind to 0.0.0.0 for Render
app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server running on port ${PORT}`);
});
