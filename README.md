# Pet Adoption Portal

A full-stack web application for pet adoption built with Angular (frontend) and Node.js/Express/MongoDB (backend).

### App
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Angular CLI

### One-Command Setup
```bash
./start-dev.sh
```

This script will:
1. Check/start MongoDB
2. Install backend dependencies
3. Seed the database
4. Start the backend server
5. Start the frontend
6. Open your browser

### Manual Setup

#### 1. Install Dependencies
```bash
# Frontend dependencies
npm install

# Backend dependencies
cd backend
npm install
cd ..
```

#### 2. Setup MongoDB
Install MongoDB locally or use MongoDB Atlas:
```bash
# On macOS with Homebrew
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb/brew/mongodb-community
```

#### 3. Start Backend Server
```bash
cd backend
npm run dev
```

#### 4. Seed Database (Optional)
```bash
cd backend
npm run seed
```

#### 5. Start Frontend
```bash
ng serve
```

## 📋 Features

### 🏠 Public Features
- **Pet Gallery**: Browse available pets for adoption
- **Pet Details**: View detailed information about each pet
- **Adoption Inquiry**: Contact form for adoption inquiries
- **Email Integration**: Automated email notifications

### 🔐 Admin Features
- **Pet Management**: Add, edit, and delete pets
- **Adoption Status**: Mark pets as adopted
- **Image Upload**: Upload pet photos
- **Real-time Updates**: Live data synchronization

## 🛠 Tech Stack

### Frontend
- **Angular 20** - Modern web framework
- **TypeScript** - Type-safe development
- **Bootstrap 5** - Responsive UI components
- **EmailJS** - Email service integration

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Multer** - File upload handling

## 📁 Project Structure

```
pet-adoption-portal/
├── src/                     # Angular frontend
│   ├── app/
│   │   ├── home/           # Home page component
│   │   ├── pets/           # Pet gallery component
│   │   ├── manage-pets/    # Admin panel component
│   │   └── login/          # Login component
│   └── assets/             # Static assets (images)
├── backend/                # Node.js backend
│   ├── server.js          # Main server file
│   ├── seedData.js        # Database seeding script
│   ├── uploads/           # Uploaded images
│   └── package.json       # Backend dependencies
├── start-dev.sh           # Development startup script
└── README.md              # This file
```

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/pets` | Get all pets |
| GET | `/api/pets/:id` | Get specific pet |
| POST | `/api/pets` | Create new pet |
| PUT | `/api/pets/:id` | Update pet |
| DELETE | `/api/pets/:id` | Delete pet |
| PATCH | `/api/pets/:id/adopt` | Mark pet as adopted |
| GET | `/api/health` | Health check |

## 🎯 Usage

### For Visitors
1. Browse pets on the main gallery
2. Click on a pet to see details
3. Use "Inquire" to send adoption requests
4. Fill out the contact form

### For Administrators
1. Navigate to `/manage-pets`
2. View all pets in the database
3. Add new pets with the form
4. Delete pets that are no longer available
5. Upload images for new pets

## 🔧 Development

### Running Tests
```bash
# Frontend tests
ng test

# Backend tests (if implemented)
cd backend
npm test
```

### Building for Production
```bash
# Build frontend
ng build --prod

# Production backend
cd backend
npm start
```

### Environment Configuration
Backend environment variables (`.env`):
```
MONGODB_URI=mongodb://localhost:27017/pet-adoption
PORT=5000
NODE_ENV=development
```

## 🚨 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `brew services start mongodb/brew/mongodb-community`
- Check connection string in `backend/.env`
- For Atlas: update MONGODB_URI with your cluster connection string

### CORS Issues
- Backend includes CORS middleware
- Ensure frontend and backend URLs match

### File Upload Issues
- Check `backend/uploads/` directory exists
- Verify file size limits in multer configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test your changes
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---


