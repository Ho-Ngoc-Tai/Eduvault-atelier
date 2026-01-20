// MongoDB initialization script for Course Service
db = db.getSiblingDB('lms_courses');

// Create indexes
db.courses.createIndex({ title: 1 });
db.courses.createIndex({ level: 1 });
db.courses.createIndex({ instructor: 1 });

print('✅ Course database initialized with indexes');
