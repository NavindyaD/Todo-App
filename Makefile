# Todo Application Makefile

.PHONY: help build up down test clean logs

# Default target
help:
	@echo "Available commands:"
	@echo "  build     - Build all Docker images"
	@echo "  up        - Start all services"
	@echo "  down      - Stop all services"
	@echo "  test      - Run all tests"
	@echo "  clean     - Clean up containers and volumes"
	@echo "  logs      - Show logs from all services"
	@echo "  dev       - Start development environment"
	@echo "  prod      - Start production environment"

# Development commands
dev: build up

# Production commands
prod:
	docker-compose -f docker-compose.prod.yml up --build -d

# Build all images
build:
	docker-compose build

# Start all services
up:
	docker-compose up -d

# Stop all services
down:
	docker-compose down

# Run tests
test:
	@echo "Running backend tests..."
	cd backend && npm test
	@echo "Running frontend tests..."
	cd frontend && npm test

# Clean up
clean:
	docker-compose down -v
	docker system prune -f

# Show logs
logs:
	docker-compose logs -f

# Database commands
db-reset:
	docker-compose down -v
	docker-compose up -d mysql
	sleep 10
	docker-compose up -d

# Health check
health:
	@echo "Checking service health..."
	@curl -f http://localhost:3001/health || echo "Backend not ready"
	@curl -f http://localhost:3000 || echo "Frontend not ready"
