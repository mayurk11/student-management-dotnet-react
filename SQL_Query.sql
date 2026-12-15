CREATE TABLE Courses
(
    CourseId INT IDENTITY(1,1) PRIMARY KEY,
    CourseName NVARCHAR(100) NOT NULL UNIQUE,
    Duration NVARCHAR(50) NOT NULL,
    Fees DECIMAL(10,2) NOT NULL
);

CREATE TABLE Students
(
    StudentId INT IDENTITY(1,1) PRIMARY KEY,
    FullName NVARCHAR(100) NOT NULL,
    Email NVARCHAR(100) NOT NULL UNIQUE,
    Phone NVARCHAR(15) NOT NULL,
    DateOfBirth DATE NOT NULL,
    Gender NVARCHAR(10) NOT NULL,

    CourseId INT NOT NULL,

    CONSTRAINT FK_Students_Courses
    FOREIGN KEY (CourseId)
    REFERENCES Courses(CourseId)
);



INSERT INTO Courses (CourseName, Duration, Fees)
VALUES
('Java Full Stack', '6 Months', 25000),
('Dot Net Full Stack', '6 Months', 30000),
('Python Full Stack', '5 Months', 22000),
('Data Science', '8 Months', 40000);



INSERT INTO Students
(FullName, Email, Phone, DateOfBirth, Gender, CourseId)
VALUES
('Rahul Sharma', 'rahul@gmail.com', '9876543210', '2003-05-12', 'Male', 1),

('Priya Patil', 'priya@gmail.com', '9876543211', '2002-08-20', 'Female', 2),

('Amit Kumar', 'amit@gmail.com', '9876543212', '2003-02-15', 'Male', 3),

('Sneha Joshi', 'sneha@gmail.com', '9876543213', '2002-11-10', 'Female', 1);
