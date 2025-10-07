# Todo Application - Full Stack Assessment

A modern, full-stack todo application built with React, Node.js, and MySQL, designed to demonstrate clean architecture, comprehensive testing, and Docker containerization.

## 🚀 Features

- **Create Tasks**: Add new todo items with title and description
- **Recent Tasks**: View the 5 most recent incomplete tasks
- **Mark Complete**: Mark tasks as done (they disappear from the UI)
- **Delete Tasks**: Remove tasks permanently
- **Responsive Design**: Beautiful, modern UI that works on all devices
- **Real-time Updates**: Instant UI updates after actions
- **Error Handling**: Comprehensive error handling and user feedback

## 🏗️ Architecture

### System Components

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Database      │
│   (React)       │◄──►│   (Node.js)     │◄──►│   (MySQL)       │
│   Port: 3000    │    │   Port: 3001    │    │   Port: 3306    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Tech Stack

- **Frontend**: React 18, Modern CSS, Axios
- **Backend**: Node.js, Express.js, MySQL2
- **Database**: MySQL 8.0
- **Containerization**: Docker & Docker Compose
- **Testing**: Jest, React Testing Library, Supertest

## 📋 Prerequisites

- Docker and Docker Compose
- Git
- Linux/macOS/Windows with WSL2

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd todo-app
```

### 2. Start the Application

```bash
# Start all services with Docker Compose
docker-compose up --build

# Or run in detached mode
docker-compose up -d --build
```

### 3. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Database**: localhost:3306

## 🧪 Testing

### Backend Tests

```bash
# Run backend tests
cd backend
npm test

# Run with coverage
npm run test:coverage
```

### Frontend Tests

```bash
# Run frontend tests
cd frontend
npm test

# Run with coverage
npm test -- --coverage
```

### Test Coverage

- **Backend**: Unit tests for controllers, integration tests for API endpoints
- **Frontend**: Component tests, service tests, user interaction tests
- **Coverage**: Comprehensive test coverage with detailed reports

## 📊 API Documentation

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get 5 most recent incomplete tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id/complete` | Mark task as completed |
| GET | `/api/tasks/:id` | Get specific task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/health` | Health check |

### Request/Response Examples

#### Create Task
```bash
POST /api/tasks
Content-Type: application/json

{
  "title": "Learn Docker",
  "description": "Understand containerization"
}
```

#### Response
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Learn Docker",
    "description": "Understand containerization",
    "completed": false,
    "created_at": "2023-01-01T12:00:00Z"
  },
  "message": "Task created successfully"
}
```

## 🗄️ Database Schema

### Tasks Table

```sql
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## 🐳 Docker Configuration

### Services

- **mysql**: MySQL 8.0 database with persistent storage
- **backend**: Node.js API server with hot reload
- **frontend**: React development server with hot reload

### Environment Variables

```env
# Database
DB_HOST=mysql
DB_PORT=3306
DB_NAME=todoapp
DB_USER=todoapp
DB_PASSWORD=todoapp123

# API
REACT_APP_API_URL=http://localhost:3001
```

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile
- **Interactive Elements**: Hover effects, loading states, and smooth transitions
- **User Feedback**: Success/error messages with auto-dismiss
- **Accessibility**: Proper labels, keyboard navigation, and screen reader support

## 🔧 Development

### Project Structure

```
todo-app/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── routes/
│   │   └── tasks.js
│   ├── tests/
│   │   ├── taskController.test.js
│   │   └── integration.test.js
│   ├── package.json
│   ├── server.js
│   └── Dockerfile
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── __tests__/
│   │   │   ├── Header.js
│   │   │   ├── TaskForm.js
│   │   │   ├── TaskList.js
│   │   │   └── TaskCard.js
│   │   ├── services/
│   │   │   ├── __tests__/
│   │   │   └── taskService.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── Dockerfile
├── database/
│   └── init.sql
├── docker-compose.yml
└── README.md
```

### Code Quality

- **Clean Code**: Following SOLID principles and clean code practices
- **Error Handling**: Comprehensive error handling at all levels
- **Logging**: Structured logging for debugging and monitoring
- **Security**: Input validation, CORS configuration, and security headers

## 🚀 Deployment

### Production Build

```bash
# Build production images
docker-compose -f docker-compose.prod.yml up --build
```

### Environment Configuration

Create `.env` files for different environments:

```env
# .env.production
NODE_ENV=production
DB_HOST=your-production-db-host
REACT_APP_API_URL=https://your-api-domain.com
```

## 📈 Performance

- **Database Optimization**: Indexed queries, connection pooling
- **Frontend Optimization**: Code splitting, lazy loading, optimized bundles
- **Caching**: HTTP caching headers, database query optimization
- **Monitoring**: Health checks, error tracking, performance metrics

## 🛡️ Security

- **Input Validation**: Server-side validation for all inputs
- **SQL Injection Prevention**: Parameterized queries
- **CORS Configuration**: Proper cross-origin resource sharing
- **Security Headers**: Helmet.js for security headers
- **Error Handling**: Secure error messages without sensitive data

## 📝 License

This project is created for assessment purposes.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📞 Support

For questions or issues, please contact the development team.

---

**Built with ❤️ for the Full Stack Engineer Assessment**
