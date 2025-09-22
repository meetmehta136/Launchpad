# 🚀 Launchpad - Professional Job Portal

A modern, full-stack job portal application built with the MERN stack, featuring AI-powered job matching, advanced search capabilities, and a professional user interface.

## ✨ Features

### 🎯 Core Features
- **User Authentication & Authorization** - JWT-based auth with role-based access (student/recruiter)
- **Advanced Job Search & Filters** - Multi-criteria search with location, salary, experience filters
- **AI Job Description Generator** - OpenAI-powered job description creation
- **Skill Matching System** - Intelligent job recommendations based on user skills
- **Resume Upload & Management** - Cloudinary integration for file handling
- **Saved Jobs** - Bookmark jobs for later viewing
- **Company Management** - Complete company profile and job management
- **Application Tracking** - Full application lifecycle management
- **Responsive Design** - Mobile-first approach with Tailwind CSS

### 🎨 UI/UX Features
- **Modern Animations** - Framer Motion powered micro-interactions
- **Professional Design** - Gradient backgrounds, glassmorphism effects
- **Dark Mode Ready** - Built with next-themes support
- **Accessible** - WCAG compliant with keyboard navigation
- **Interactive Components** - Hover effects, loading states, smooth transitions

### 🤖 AI & ML Features
- **AI Job Description Generator** - Generate professional job descriptions
- **Job Recommendations** - ML-powered job matching
- **Skill Gap Analysis** - Identify missing skills for desired roles
- **Chatbot Integration** - AI assistant for user support
- **Placement Prediction** - ML-powered placement probability calculation

## 🆕 Latest Updates (v2.0)

### 🎨 UI/UX Enhancements
- **Professional Design Overhaul** - Purple/blue gradient theme with glassmorphism effects
- **Enhanced Landing Page** - Animated hero section, features showcase, testimonials
- **Modern Job Cards** - Skill-matched job cards with hover animations
- **Advanced Search Interface** - Real-time filtering with 5+ criteria
- **Mobile-First Design** - Optimized for all device sizes

### 🔧 New Features Added
- **Advanced Job Search** - Multi-criteria search with real-time filtering
- **Saved Jobs System** - Bookmark and manage favorite job listings
- **Enhanced Job Posting** - AI-powered job description generation
- **Job Recommendations** - ML-powered personalized job matching
- **Company Profiles** - Detailed company pages with rich information
- **Application Tracking** - Comprehensive application lifecycle management
- **Seeding System** - Demo data generation for development and testing

### 🛠 Technical Improvements
- **6 New API Endpoints** - Enhanced backend functionality
- **Database Schema Updates** - Added savedJobs and enhanced user profiles
- **Security Enhancements** - Improved authentication and data validation
- **Performance Optimization** - Optimized queries and caching strategies
- **Comprehensive Documentation** - Detailed setup and deployment guides

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **Radix UI** - Unstyled, accessible components
- **Redux Toolkit** - State management
- **React Router** - Client-side routing
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **Cloudinary** - Image and file upload
- **Multer** - File handling middleware

### ML/AI Services
- **Flask** - Python microservice for ML predictions
- **OpenAI API** - AI job description generation
- **Scikit-learn** - Machine learning models

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or Atlas)
- Python 3.8+ (for ML service)
- Cloudinary account
- OpenAI API key (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd launchpad
   ```

2. **Backend Setup**
```bash
cd backend
npm install

# Create .env file with the following variables:
MONGO_URI=mongodb://localhost:27017/launchpad
JWT_SECRET=your_jwt_secret_key_here
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
AI_API_KEY=your_openai_api_key_here
PORT=8000
NODE_ENV=development

# Start the backend server
npm run dev
```

3. **Frontend Setup**
```bash
cd frontend
npm install

# Start the frontend development server
npm run dev
```

4. **ML Microservice Setup** (Optional)
```bash
cd prediction
pip install -r requirements.txt

# Start the Flask service
python app.py
```

### Development Servers
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:8000
- **ML Service**: http://localhost:5000

## 📁 Project Structure

```
launchpad/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── admin/       # Admin/recruiter components
│   │   │   ├── auth/        # Authentication components
│   │   │   ├── shared/      # Shared components (Navbar, Footer)
│   │   │   └── ui/          # Base UI components (shadcn/ui)
│   │   ├── hooks/           # Custom React hooks
│   │   ├── redux/           # Redux store and slices
│   │   ├── utils/           # Utility functions and constants
│   │   └── assets/          # Static assets
│   ├── public/              # Public static files
│   └── package.json
├── backend/                 # Node.js backend application
│   ├── controllers/         # Route controllers
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middlewares/        # Custom middlewares
│   ├── utils/              # Backend utilities
│   └── package.json
├── prediction/             # Python ML microservice
│   ├── app.py             # Flask application
│   ├── models/            # ML models
│   └── requirements.txt
└── README.md
```

## 🔗 API Endpoints

### Authentication
- `POST /api/v1/user/register` - User registration
- `POST /api/v1/user/login` - User login
- `GET /api/v1/user/logout` - User logout
- `POST /api/v1/user/profile/update` - Update user profile

### Jobs
- `GET /api/v1/job/get` - Get all jobs
- `GET /api/v1/job/get/:id` - Get job by ID
- `POST /api/v1/job/post` - Create new job (recruiters only)
- `GET /api/v1/job/search` - Advanced job search
- `POST /api/v1/job/generate-description` - AI job description generation
- `GET /api/v1/job/recommendations` - Get job recommendations
- `GET /api/v1/job/saved` - Get saved jobs
- `POST /api/v1/job/save/:jobId` - Save a job
- `DELETE /api/v1/job/unsave/:jobId` - Remove saved job

### Companies
- `GET /api/v1/company/get` - Get all companies
- `GET /api/v1/company/get/:id` - Get company by ID
- `POST /api/v1/company/register` - Register new company
- `PUT /api/v1/company/update/:id` - Update company

### Applications
- `GET /api/v1/application/apply/:id` - Apply to job
- `GET /api/v1/application/get` - Get user applications
- `GET /api/v1/application/:id/applicants` - Get job applicants
- `POST /api/v1/application/status/:id/update` - Update application status

## 🎨 UI Components

### Core Pages
- **Landing Page** - Hero section with animated background, features, testimonials
- **Jobs Listing** - Advanced search, filters, sort options, grid/list view
- **Job Details** - Company info, apply modal, similar jobs
- **Post Job** - AI-powered job creation form
- **Employer Dashboard** - Job management, applicant tracking
- **Candidate Dashboard** - Profile, saved jobs, applications
- **Company Pages** - Company profiles and job listings

### Reusable Components
- **EnhancedJobCard** - Modern job card with skill matching
- **FilterCard** - Advanced filtering system
- **TestimonialsSection** - Customer testimonials
- **FeaturesSection** - Product features showcase
- **AIChatbot** - AI assistant integration

## 🤖 AI Features

### Job Description Generator
The AI job description generator uses OpenAI's GPT model to create professional job descriptions:

```javascript
// Example usage
const response = await axios.post('/api/v1/job/generate-description', {
  title: 'Senior Software Engineer',
  companyName: 'TechCorp',
  jobType: 'Full-time',
  experienceLevel: 'Senior',
  location: 'San Francisco',
  skills: ['React', 'Node.js', 'TypeScript']
});
```

### Job Recommendations
ML-powered job recommendations based on user skills and preferences:

```javascript
// Get personalized job recommendations
const recommendations = await axios.get('/api/v1/job/recommendations');
```

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

All components use Tailwind's responsive utilities for optimal display across devices.

## 🎭 Animations

Framer Motion animations include:
- **Page Transitions** - Smooth route changes
- **Card Animations** - Hover effects and micro-interactions
- **Loading States** - Skeleton loaders and spinners
- **Gesture Animations** - Drag, swipe, and tap responses

## 🔒 Security Features

- **JWT Authentication** - Secure token-based auth
- **Password Hashing** - Bcrypt encryption
- **CORS Protection** - Configured for production
- **Input Validation** - Server-side validation
- **File Upload Security** - Cloudinary integration with restrictions

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
npm run test
```

### Backend Testing
```bash
cd backend
npm run test
```

## 🚀 Deployment

### Backend Deployment (Node.js)
1. Set up MongoDB Atlas or production database
2. Configure environment variables
3. Deploy to platforms like Heroku, Railway, or DigitalOcean

### Frontend Deployment (React)
1. Build the application:
   ```bash
   npm run build
   ```
2. Deploy to Netlify, Vercel, or serve static files

### ML Service Deployment (Python)
1. Deploy Flask app to platforms like Heroku or Railway
2. Update backend configuration with ML service URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Environment Variables

### Backend (.env)
```env
# Database
MONGO_URI=mongodb://localhost:27017/launchpad

# JWT
JWT_SECRET=your_jwt_secret_key_here

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# AI API
AI_API_KEY=your_openai_api_key_here

# Server
PORT=8000
NODE_ENV=development

# ML Microservice
FLASK_HOST=localhost
FLASK_PORT=5000
```

## 🐛 Known Issues

- AI job description generation requires OpenAI API key
- ML predictions require Python service to be running
- File uploads limited to 5MB per file

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **shadcn/ui** for beautiful UI components
- **Tailwind CSS** for styling system
- **Framer Motion** for animations
- **OpenAI** for AI capabilities
- **Cloudinary** for file management

## 📞 Support

For support, email support@launchpad.com or create an issue in the repository.

---

**Made with ❤️ by the Launchpad Team**
