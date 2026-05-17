-- Create the database
CREATE DATABASE IF NOT EXISTS `ISMAIL_PROJECT-ALUMNI`;
USE `ISMAIL_PROJECT-ALUMNI`;

-- Create Alumni (Users) Table
CREATE TABLE IF NOT EXISTS alumni (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    course VARCHAR(100),
    skills VARCHAR(255),
    university VARCHAR(150) DEFAULT 'Gopalganj Science and Technology University',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE feedbacks;
TRUNCATE TABLE success_stories;
TRUNCATE TABLE events;
TRUNCATE TABLE donations;
TRUNCATE TABLE jobs;
TRUNCATE TABLE alumni;
SET FOREIGN_KEY_CHECKS = 1;

-- Create Jobs Table
CREATE TABLE IF NOT EXISTS jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    company VARCHAR(150) NOT NULL,
    description TEXT,
    posted_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (posted_by) REFERENCES alumni(id) ON DELETE CASCADE
);

-- Create Donations Table
CREATE TABLE IF NOT EXISTS donations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    alumni_id INT,
    cause VARCHAR(100) DEFAULT 'Education Support',
    amount DECIMAL(15, 2) NOT NULL,
    payment_method VARCHAR(50) DEFAULT 'Credit/Debit Card',
    donation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (alumni_id) REFERENCES alumni(id) ON DELETE CASCADE
);

-- Create Events Table
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    event_date DATETIME NOT NULL,
    location VARCHAR(150),
    event_type VARCHAR(50) DEFAULT 'Reunion',
    created_by INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES alumni(id) ON DELETE SET NULL
);

-- Create Success Stories Table
CREATE TABLE IF NOT EXISTS success_stories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    alumni_id INT,
    title VARCHAR(150) NOT NULL,
    content TEXT NOT NULL,
    achievement VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (alumni_id) REFERENCES alumni(id) ON DELETE CASCADE
);

-- Create Feedbacks Table
CREATE TABLE IF NOT EXISTS feedbacks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    alumni_id INT,
    category VARCHAR(50) DEFAULT 'General',
    rating INT DEFAULT 5,
    subject VARCHAR(150) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (alumni_id) REFERENCES alumni(id) ON DELETE SET NULL
);

-- Insert a dummy user based on your demo
INSERT INTO alumni (name, email, password, course, skills, university) 
VALUES ('TAJUL', 'tajul8463@gmail.com', '123456', 'CSE', 'Full Stack Web Development', 'Gopalganj Science and Technology University')
ON DUPLICATE KEY UPDATE name='TAJUL';

-- Get the ID of the dummy user
SET @tajul_id = (SELECT id FROM alumni WHERE email='tajul8463@gmail.com');

-- Seed 10 Tech-related Job Posts
INSERT INTO jobs (title, company, description, posted_by) VALUES 
('Software Engineer', 'Google', 'Join our core search team to build next-gen algorithms.', @tajul_id),
('Frontend Developer', 'Meta', 'Build immersive user experiences for billions of users.', @tajul_id),
('Backend Engineer', 'Amazon', 'Scale our global e-commerce infrastructure.', @tajul_id),
('Data Scientist', 'Netflix', 'Optimize content recommendations using machine learning.', @tajul_id),
('DevOps Engineer', 'Microsoft', 'Manage and scale Azure cloud services.', @tajul_id),
('Full Stack Developer', 'Tesla', 'Develop software for autonomous vehicle systems.', @tajul_id),
('Mobile App Developer', 'Apple', 'Craft premium iOS experiences for the next iPhone.', @tajul_id),
('UI/UX Designer', 'Adobe', 'Design the future of creative tools.', @tajul_id),
('Cybersecurity Analyst', 'Cisco', 'Protect global networks from advanced threats.', @tajul_id),
('AI Research Engineer', 'OpenAI', 'Push the boundaries of artificial general intelligence.', @tajul_id);

-- Seed 10 Donation History Entries
-- Seed 10+ Diverse Alumni (Users)
INSERT INTO alumni (name, email, password, course, skills, university) VALUES 
('Tajul', 'tajul@example.com', '123456', 'Computer Science', 'Web Development', 'Gopalganj Science and Technology University'),
('Shamim', 'shamim@example.com', '123456', 'Mechanical Engineering', 'CAD Design', 'Gopalganj Science and Technology University'),
('Ismail', 'ismail@example.com', '123456', 'Business', 'Marketing', 'Gopalganj Science and Technology University'),
('Rawnak', 'rawnak@example.com', '123456', 'EEE', 'Circuit Analysis', 'Gopalganj Science and Technology University'),
('Jishan', 'jishan@example.com', '123456', 'Pharmacy', 'Lab Research', 'Gopalganj Science and Technology University'),
('Alif', 'alif@example.com', '123456', 'Civil Engineering', 'Architecture', 'Gopalganj Science and Technology University'),
('Tanmoy', 'tanmoy@example.com', '123456', 'Mathematics', 'Statistics', 'Gopalganj Science and Technology University'),
('Anika Sharma', 'anika@example.com', '123456', 'Physics', 'Quantum Computing', 'Gopalganj Science and Technology University'),
('Sajid Ahmed', 'sajid@example.com', '123456', 'English', 'Content Writing', 'Gopalganj Science and Technology University'),
('Lipa Khatun', 'lipa@example.com', '123456', 'Economics', 'Public Policy', 'Gopalganj Science and Technology University');

-- Get IDs for seeding other tables
SET @id1 = (SELECT id FROM alumni WHERE email = 'tajul@example.com');
SET @id2 = (SELECT id FROM alumni WHERE email = 'shamim@example.com');
SET @id3 = (SELECT id FROM alumni WHERE email = 'ismail@example.com');
SET @id4 = (SELECT id FROM alumni WHERE email = 'rawnak@example.com');
SET @id5 = (SELECT id FROM alumni WHERE email = 'jishan@example.com');

-- Seed 10 Tech-related Job Posts
INSERT INTO jobs (title, company, description, posted_by) VALUES 
('Software Engineer', 'Google', 'Join our core search team to build next-gen algorithms.', @id1),
('Frontend Developer', 'Meta', 'Build immersive user experiences for billions of users.', @id2),
('Backend Engineer', 'Amazon', 'Scale our global e-commerce infrastructure.', @id3),
('Data Scientist', 'Netflix', 'Optimize content recommendations using machine learning.', @id4),
('DevOps Engineer', 'Microsoft', 'Manage and scale Azure cloud services.', @id5),
('Full Stack Developer', 'Tesla', 'Develop software for autonomous vehicle systems.', @id1),
('Mobile App Developer', 'Apple', 'Craft premium iOS experiences for the next iPhone.', @id2),
('UI/UX Designer', 'Adobe', 'Design the future of creative tools.', @id3),
('Cybersecurity Analyst', 'Cisco', 'Protect global networks from advanced threats.', @id4),
('AI Research Engineer', 'OpenAI', 'Push the boundaries of artificial general intelligence.', @id5);

-- Seed Donation History for these Specific Alumni
INSERT INTO donations (alumni_id, cause, amount, payment_method, donation_date) VALUES
(@id1, 'Education Support', 100.00, 'bKash', '2026-05-01 10:00:00'),
(@id2, 'Medical Aid', 150.00, 'Credit/Debit Card', '2026-05-02 11:30:00'),
(@id3, 'Disaster Relief', 50.00, 'Nagad', '2026-05-03 14:15:00'),
(@id4, 'Infrastructure', 500.00, 'Bank Transfer', '2026-05-04 09:45:00'),
(@id5, 'Scholarship Fund', 200.00, 'bKash', '2026-05-05 16:20:00'),
((SELECT id FROM alumni WHERE email = 'alif@example.com'), 'Education Support', 75.00, 'Nagad', '2026-05-06 12:00:00'),
((SELECT id FROM alumni WHERE email = 'tanmoy@example.com'), 'Medical Aid', 300.00, 'Credit/Debit Card', '2026-05-07 18:10:00'),
((SELECT id FROM alumni WHERE email = 'anika@example.com'), 'Disaster Relief', 120.00, 'bKash', '2026-05-08 20:05:00');

-- Seed Events
INSERT INTO events (title, description, event_date, location, event_type, created_by) VALUES
('Annual Alumni Meet 2026', 'A grand gathering for all alumni to network and share memories.', '2026-12-15 10:00:00', 'GSTU Auditorium', 'Reunion', @id1),
('Tech Symposium', 'Discussion on the latest trends in AI and Web 3.0.', '2026-07-20 14:00:00', 'Virtual Meet', 'Seminar', @id2),
('Career Workshop', 'Guidance for graduating students on finding the right career path.', '2026-08-05 11:00:00', 'Hall A, GSTU', 'Workshop', @id3),
('Charity Cricket Match', 'A friendly match to raise funds for the scholarship program.', '2026-10-10 09:00:00', 'University Grounds', 'Sports', @id4);

-- Seed Success Stories
INSERT INTO success_stories (alumni_id, title, content, achievement) VALUES
(@id1, 'From Student to CEO', 'My journey started at GSTU where I learned the fundamentals of leadership.', 'CEO at TechNova'),
(@id2, 'Breaking Barriers in Engineering', 'Engineering at GSTU taught me how to solve complex problems under pressure.', 'Lead Engineer at Meta'),
(@id3, 'Impact through Marketing', 'The business department at GSTU shaped my understanding of global markets.', 'Marketing Director at Coca-Cola');

-- Seed Feedbacks
INSERT INTO feedbacks (alumni_id, category, rating, subject, message) VALUES
(@id1, 'General', 5, 'Great Initiative', 'The alumni portal is a wonderful way to stay connected.'),
(@id2, 'Networking', 4, 'Excellent Connections', 'I found a mentor through the networking hub within a week!'),
(@id3, 'Donations', 5, 'Transparent Process', 'The donation process is very smooth and transparent.');


