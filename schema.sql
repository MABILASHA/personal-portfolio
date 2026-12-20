CREATE DATABASE IF NOT EXISTS portfolio;
USE portfolio;

CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  summary VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DELETE FROM projects;

INSERT INTO projects (title, summary, description, sort_order) VALUES
('Project One',
 'Short one-line summary of your first project.',
 'Describe your first project here: what it does and what you used to build it.',
 1),
('Project Two',
 'Short one-line summary of your second project.',
 'Describe your second project here: what it does and what you used to build it.',
 2),
('Project Three',
 'Short one-line summary of your third project.',
 'Describe your third project here: what it does and what you used to build it.',
 3);
