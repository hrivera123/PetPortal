# Pet Adoption Portal Backend

This is the backend API for the Pet Adoption Portal, built with Node.js, Express, and MongoDB.

## Prerequisites

1. **Node.js** (v14 or higher)
2. **MongoDB** (local installation or MongoDB Atlas)

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   - Copy `.env` file and modify if needed
   - Default MongoDB URI: `mongodb://localhost:27017/pet-adoption`

## MongoDB Setup

### Option 1: Local MongoDB Installation

1. Install MongoDB Community Edition:
   ```bash
   # On macOS with Homebrew
   brew tap mongodb/brew
   brew install mongodb-community
   
   # Start MongoDB service
   brew services start mongodb/brew/mongodb-community
   ```

2. Verify MongoDB is running:
   ```bash
   mongosh
   ```

### Option 2: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string
4. Update the `MONGODB_URI` in `.env` file

## Running the Server

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Or start in production mode:
   ```bash
   npm start
   ```

3. Server will run on `http://localhost:5000`

## Seed Database

To populate the database with sample pet data:

```bash
npm run seed
```

## API Endpoints

- `GET /api/pets` - Get all pets
- `GET /api/pets/:id` - Get a specific pet
- `POST /api/pets` - Create a new pet
- `PUT /api/pets/:id` - Update a pet
- `DELETE /api/pets/:id` - Delete a pet
- `PATCH /api/pets/:id/adopt` - Mark pet as adopted
- `GET /api/health` - Health check

## Project Structure

```
backend/
├── server.js          # Main server file
├── seedData.js        # Database seeding script
├── package.json       # Dependencies and scripts
├── .env              # Environment variables
├── uploads/          # Image upload directory
└── README.md         # This file
```

## Testing the API

You can test the API using tools like:
- Postman
- curl commands
- Your Angular frontend

Example curl commands:

```bash
# Get all pets
curl http://localhost:5000/api/pets

# Create a new pet
curl -X POST http://localhost:5000/api/pets \
  -H "Content-Type: application/json" \
  -d '{"name":"Buddy","breed":"Labrador","age":"2 years","description":"Friendly dog"}'

# Delete a pet
curl -X DELETE http://localhost:5000/api/pets/PET_ID_HERE
```
