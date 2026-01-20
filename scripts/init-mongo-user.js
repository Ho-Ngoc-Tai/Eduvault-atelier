// MongoDB initialization script for User Service
db = db.getSiblingDB('lms_users');

// Create indexes
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ username: 1 }, { unique: true });

print('✅ User database initialized with indexes');
