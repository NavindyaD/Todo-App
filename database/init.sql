-- Create the tasks table
CREATE TABLE IF NOT EXISTS tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert some sample data for testing
INSERT INTO tasks (title, description, completed) VALUES
('Learn Docker', 'Understand Docker containers and docker-compose', FALSE),
('Build React App', 'Create a modern React application with hooks', FALSE),
('Setup MySQL', 'Configure MySQL database with proper schema', TRUE),
('Write Tests', 'Implement unit and integration tests', FALSE),
('Deploy Application', 'Deploy the full-stack application', FALSE);
