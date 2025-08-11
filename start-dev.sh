#!/bin/bash

# Pet Adoption Portal - Database Setup and Run Script

echo "🐾 Pet Adoption Portal Setup & Run Script 🐾"
echo "============================================="

# Function to check if MongoDB is running
check_mongodb() {
    if command -v mongosh >/dev/null 2>&1; then
        if mongosh --eval "db.runCommand('ping').ok" >/dev/null 2>&1; then
            echo "✅ MongoDB is running"
            return 0
        else
            echo "❌ MongoDB is not running"
            return 1
        fi
    else
        echo "❌ MongoDB is not installed"
        return 1
    fi
}

# Function to start MongoDB
start_mongodb() {
    echo "Starting MongoDB..."
    if command -v brew >/dev/null 2>&1; then
        brew services start mongodb/brew/mongodb-community
        sleep 3
    else
        echo "Please start MongoDB manually or install it via Homebrew"
        echo "Visit: https://docs.mongodb.com/manual/installation/"
        exit 1
    fi
}

# Function to install backend dependencies
setup_backend() {
    echo "📦 Setting up backend dependencies..."
    cd backend
    if [ ! -d "node_modules" ]; then
        npm install
    fi
    cd ..
}

# Function to seed database
seed_database() {
    echo "🌱 Seeding database with sample data..."
    cd backend
    npm run seed
    cd ..
}

# Function to start backend server
start_backend() {
    echo "🚀 Starting backend server..."
    cd backend
    npm run dev &
    BACKEND_PID=$!
    echo "Backend server started with PID: $BACKEND_PID"
    cd ..
    sleep 3
}

# Function to start frontend
start_frontend() {
    echo "🎨 Starting Angular frontend..."
    npm start &
    FRONTEND_PID=$!
    echo "Frontend server started with PID: $FRONTEND_PID"
    sleep 3
}

# Function to open browser
open_browser() {
    echo "🌐 Opening browser..."
    if command -v open >/dev/null 2>&1; then
        open http://localhost:4200
    elif command -v xdg-open >/dev/null 2>&1; then
        xdg-open http://localhost:4200
    else
        echo "Please open http://localhost:4200 in your browser"
    fi
}

# Main script
main() {
    echo ""
    echo "Step 1: Checking MongoDB..."
    if ! check_mongodb; then
        echo "Attempting to start MongoDB..."
        start_mongodb
        if ! check_mongodb; then
            echo "❌ Could not start MongoDB. Please install and start it manually."
            exit 1
        fi
    fi

    echo ""
    echo "Step 2: Setting up backend..."
    setup_backend

    echo ""
    echo "Step 3: Seeding database..."
    seed_database

    echo ""
    echo "Step 4: Starting backend server..."
    start_backend

    echo ""
    echo "Step 5: Starting frontend..."
    start_frontend

    echo ""
    echo "Step 6: Opening browser..."
    open_browser

    echo ""
    echo "🎉 Setup complete!"
    echo ""
    echo "📝 Useful URLs:"
    echo "   Frontend: http://localhost:4200"
    echo "   Backend API: http://localhost:5000/api/pets"
    echo "   Admin Panel: http://localhost:4200/manage-pets"
    echo ""
    echo "📋 API Endpoints:"
    echo "   GET    /api/pets          - Get all pets"
    echo "   POST   /api/pets          - Create new pet"
    echo "   PUT    /api/pets/:id      - Update pet"
    echo "   DELETE /api/pets/:id      - Delete pet"
    echo "   PATCH  /api/pets/:id/adopt - Mark as adopted"
    echo ""
    echo "Press Ctrl+C to stop all servers"
    
    # Wait for user interrupt
    trap 'echo ""; echo "🛑 Stopping servers..."; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0' INT
    wait
}

# Run main function
main
