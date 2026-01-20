const { MongoClient } = require('mongodb');
const bcrypt = require('bcrypt');

// MongoDB connection URIs
const USER_DB_URI = 'mongodb://localhost:27017';
const COURSE_DB_URI = 'mongodb://localhost:27017';

// Sample users data
const sampleUsers = [
  {
    username: 'admin',
    email: 'admin@lms.com',
    password: 'admin123',
    role: 'admin',
  },
  {
    username: 'john_instructor',
    email: 'john@lms.com',
    password: 'instructor123',
    role: 'instructor',
  },
  {
    username: 'jane_instructor',
    email: 'jane@lms.com',
    password: 'instructor123',
    role: 'instructor',
  },
  {
    username: 'alice_student',
    email: 'alice@lms.com',
    password: 'student123',
    role: 'student',
  },
  {
    username: 'bob_student',
    email: 'bob@lms.com',
    password: 'student123',
    role: 'student',
  },
];

// Sample courses data
const sampleCourses = [
  {
    title: 'Introduction to JavaScript',
    description: 'Learn the fundamentals of JavaScript programming',
    instructor: 'John Smith',
    duration: 20,
    level: 'beginner',
    price: 49.99,
    isActive: true,
  },
  {
    title: 'Advanced Node.js Development',
    description: 'Master Node.js and build scalable backend applications',
    instructor: 'John Smith',
    duration: 35,
    level: 'advanced',
    price: 99.99,
    isActive: true,
  },
  {
    title: 'React for Beginners',
    description: 'Build modern web applications with React',
    instructor: 'Jane Doe',
    duration: 25,
    level: 'beginner',
    price: 59.99,
    isActive: true,
  },
  {
    title: 'MongoDB Essentials',
    description: 'Learn NoSQL database design with MongoDB',
    instructor: 'Jane Doe',
    duration: 15,
    level: 'intermediate',
    price: 44.99,
    isActive: true,
  },
  {
    title: 'Python Programming Masterclass',
    description: 'Complete Python programming from basics to advanced',
    instructor: 'John Smith',
    duration: 40,
    level: 'intermediate',
    price: 79.99,
    isActive: true,
  },
  {
    title: 'Docker and Kubernetes',
    description: 'Container orchestration and deployment',
    instructor: 'Jane Doe',
    duration: 30,
    level: 'advanced',
    price: 89.99,
    isActive: true,
  },
  {
    title: 'Web Design Fundamentals',
    description: 'Learn HTML, CSS, and responsive design',
    instructor: 'John Smith',
    duration: 18,
    level: 'beginner',
    price: 39.99,
    isActive: true,
  },
  {
    title: 'TypeScript Deep Dive',
    description: 'Advanced TypeScript patterns and best practices',
    instructor: 'Jane Doe',
    duration: 22,
    level: 'intermediate',
    price: 69.99,
    isActive: true,
  },
  {
    title: 'GraphQL API Development',
    description: 'Build modern APIs with GraphQL',
    instructor: 'John Smith',
    duration: 28,
    level: 'advanced',
    price: 94.99,
    isActive: true,
  },
  {
    title: 'Git and GitHub Essentials',
    description: 'Version control for developers',
    instructor: 'Jane Doe',
    duration: 12,
    level: 'beginner',
    price: 29.99,
    isActive: true,
  },
];

async function seedUsers() {
  const client = new MongoClient(USER_DB_URI);

  try {
    await client.connect();
    console.log('📦 Connected to User Database');

    const db = client.db('lms_users');
    const usersCollection = db.collection('users');

    // Clear existing users
    await usersCollection.deleteMany({});
    console.log('🗑️  Cleared existing users');

    // Hash passwords and insert users
    const usersWithHashedPasswords = await Promise.all(
      sampleUsers.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10),
        createdAt: new Date(),
        updatedAt: new Date(),
      }))
    );

    const result = await usersCollection.insertMany(usersWithHashedPasswords);
    console.log(`✅ Inserted ${result.insertedCount} users`);

    // Display credentials
    console.log('\n📋 Sample User Credentials:');
    sampleUsers.forEach((user) => {
      console.log(`   ${user.role.toUpperCase()}: ${user.email} / ${user.password}`);
    });

  } catch (error) {
    console.error('❌ Error seeding users:', error);
  } finally {
    await client.close();
  }
}

async function seedCourses() {
  const client = new MongoClient(COURSE_DB_URI);

  try {
    await client.connect();
    console.log('\n📦 Connected to Course Database');

    const db = client.db('lms_courses');
    const coursesCollection = db.collection('courses');

    // Clear existing courses
    await coursesCollection.deleteMany({});
    console.log('🗑️  Cleared existing courses');

    // Add timestamps to courses
    const coursesWithTimestamps = sampleCourses.map((course) => ({
      ...course,
      createdAt: new Date(),
      updatedAt: new Date(),
    }));

    const result = await coursesCollection.insertMany(coursesWithTimestamps);
    console.log(`✅ Inserted ${result.insertedCount} courses`);

  } catch (error) {
    console.error('❌ Error seeding courses:', error);
  } finally {
    await client.close();
  }
}

async function main() {
  console.log('🌱 Starting database seeding...\n');
  
  await seedUsers();
  await seedCourses();
  
  console.log('\n✨ Database seeding completed successfully!\n');
}

main();
