#!/bin/bash

# Quick Start Script for Expense Tracker
echo "🚀 Starting Expense Tracker..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Stop any existing containers
echo "🛑 Stopping any existing containers..."
docker-compose down

# Start all services
echo "🐳 Starting all services..."
docker-compose up -d

# Wait for services to be healthy
echo "⏳ Waiting for services to be ready..."
sleep 10

# Check status
echo ""
echo "✅ Services status:"
docker-compose ps

echo ""
echo "🎉 Expense Tracker is ready!"
echo ""
echo "📱 Frontend: http://localhost:3000"
echo "🔌 Backend API: http://localhost:5001/api"
echo "🏥 Health Check: http://localhost:5001/api/health"
echo ""
echo "To view logs: docker-compose logs -f"
echo "To stop: docker-compose down"
