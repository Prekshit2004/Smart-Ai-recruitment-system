const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// File path helpers
const getPath = (collection) => path.join(DATA_DIR, `${collection}.json`);

// Generic read/write helpers
const readCollection = (collection) => {
  const filePath = getPath(collection);
  if (!fs.existsSync(filePath)) {
    return [];
  }
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    console.error(`Error reading database file: ${filePath}`, err);
    return [];
  }
};

const writeCollection = (collection, data) => {
  const filePath = getPath(collection);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
};

// Seed function to initialize default database state
const seedDatabase = () => {
  // 1. Seed Users
  const usersPath = getPath('users');
  if (!fs.existsSync(usersPath)) {
    const salt = bcrypt.genSaltSync(10);
    const hashedPassword = bcrypt.hashSync('SecurePassword123!', salt);
    const initialUsers = [
      {
        userId: 'USR001',
        email: 'recruiter@company.com',
        password: hashedPassword,
        role: 'Recruiter',
        organizationId: 'ORG001',
        name: 'Emily Rose'
      },
      {
        userId: 'USR002',
        email: 'hiringmanager@company.com',
        password: hashedPassword,
        role: 'Hiring Manager',
        organizationId: 'ORG001',
        name: 'Dan Kowalski'
      },
      {
        userId: 'USR003',
        email: 'admin@company.com',
        password: hashedPassword,
        role: 'Organization Administrator',
        organizationId: 'ORG001',
        name: 'Prekshit Jain'
      }
    ];
    writeCollection('users', initialUsers);
    console.log('Seeded default user accounts.');
  }

  // 2. Seed Candidates (Load the 30 profiles from the frontend candidates file)
  const candidatesPath = getPath('candidates');
  if (!fs.existsSync(candidatesPath)) {
    const frontendDbPath = path.join(__dirname, 'candidates-seed.js');
    let loadedCandidates = [];
    if (fs.existsSync(frontendDbPath)) {
      try {
        const frontendContent = fs.readFileSync(frontendDbPath, 'utf8');
        // Simple regex/eval or temp file require to load candidate array
        const tempFilePath = path.join(__dirname, 'temp_candidates_load.js');
        fs.writeFileSync(tempFilePath, frontendContent.replace('export const candidates =', 'module.exports.candidates ='), 'utf8');
        const { candidates } = require(tempFilePath);
        fs.unlinkSync(tempFilePath);
        loadedCandidates = candidates;
      } catch (err) {
        console.error('Failed to parse frontend candidates array for seeding', err);
      }
    }
    
    // Fallback if load failed
    if (loadedCandidates.length === 0) {
      loadedCandidates = [
        {
          id: 'E01',
          name: 'Aarav Mehta',
          email: 'aarav.mehta@gmail.com',
          phone: '+91 98765 43210',
          location: 'Delhi, India',
          education: 'B.Tech, Computer Science, IIT Delhi (2022)',
          experience: '5 years',
          role: 'Senior Software Engineer',
          job: 'Senior Full Stack Engineer',
          skills: ['Java', 'Spring Boot', 'Microservices', 'Docker', 'Kubernetes', 'AWS', 'MongoDB', 'PostgreSQL'],
          projects: ['Enterprise HRMS Platform', 'Cloud-Based Payroll System'],
          certifications: ['AWS Certified Developer Associate', 'Oracle Java Professional'],
          achievements: ['Led migration to microservices', 'Reduced API response time by 40%', 'Employee Excellence Award (2025)'],
          score: 98,
          status: 'Technical Interview',
          match: 'High',
          avatarInitials: 'AM',
          summary: 'Lead Developer specializing in backend engineering, database optimizations, and microservices architecture.',
          atsScore: 98,
          recommendation: 'Strong Proceed',
          recommendationReasoning: 'Checks every required and preferred tech stack box, possesses elite academics, and demonstrates measurable optimization achievements.',
          strengths: '5 years experience exceeds the 3-year minimum requirement. Exceptional stack match including all preferred infrastructure skills (Docker, Kubernetes, AWS, Microservices).',
          weaknesses: 'Heavily anchored to the Java/Spring ecosystem; less exposure to secondary languages (Go/TypeScript).',
          missingSkills: 'None from the required checklist.'
        }
      ];
    }
    writeCollection('candidates', loadedCandidates);
    console.log(`Seeded ${loadedCandidates.length} candidate profiles.`);
  }

  // 3. Seed Jobs
  const jobsPath = getPath('jobs');
  if (!fs.existsSync(jobsPath)) {
    const initialJobs = [
      {
        jobId: 'JOB001',
        jobTitle: 'Software Engineer',
        departmentId: 'DEP001',
        departmentName: 'Engineering',
        location: 'San Francisco, CA (Hybrid)',
        employmentType: 'Full-Time',
        experience: 3,
        requiredSkills: ['Java', 'Python', 'Go', 'TypeScript', 'RESTful APIs', 'Databases', 'Git', 'CI/CD'],
        salaryRange: { min: 160000, max: 190000 },
        status: 'Active',
        postedDate: '2026-06-18'
      },
      {
        jobId: 'JOB002',
        jobTitle: 'Data Analyst',
        departmentId: 'DEP005',
        departmentName: 'Data & Analytics',
        location: 'Remote (US)',
        employmentType: 'Full-Time',
        experience: 1,
        requiredSkills: ['SQL', 'Tableau', 'Power BI', 'Looker', 'Advanced Excel'],
        salaryRange: { min: 140000, max: 160000 },
        status: 'Active',
        postedDate: '2026-06-20'
      },
      {
        jobId: 'JOB003',
        jobTitle: 'Product Manager',
        departmentId: 'DEP004',
        departmentName: 'Product',
        location: 'Remote (US)',
        employmentType: 'Full-Time',
        experience: 4,
        requiredSkills: ['Product Roadmap', 'Analytics', 'Agile/Scrum', 'Stakeholder Management', 'Discovery Sessions'],
        salaryRange: { min: 150000, max: 180000 },
        status: 'Active',
        postedDate: '2026-06-21'
      },
      {
        jobId: 'JOB004',
        jobTitle: 'AI Engineer',
        departmentId: 'DEP006',
        departmentName: 'Engineering — AI/ML',
        location: 'Remote (US)',
        employmentType: 'Full-Time',
        experience: 3,
        requiredSkills: ['Python', 'PyTorch', 'TensorFlow', 'MLOps', 'AWS SageMaker', 'Vertex AI', 'Azure ML'],
        salaryRange: { min: 170000, max: 200000 },
        status: 'Active',
        postedDate: '2026-06-22'
      },
      {
        jobId: 'JOB005',
        jobTitle: 'Business Analyst',
        departmentId: 'DEP007',
        departmentName: 'Business Operations',
        location: 'London, UK (Hybrid)',
        employmentType: 'Full-Time',
        experience: 3,
        requiredSkills: ['Excel', 'Visio', 'Lucidchart', 'Process Mapping', 'Agile/Waterfall'],
        salaryRange: { min: 150000, max: 180000 },
        status: 'Active',
        postedDate: '2026-06-23'
      }
    ];
    writeCollection('jobs', initialJobs);
    console.log('Seeded default job posts.');
  }

  // 4. Seed Interviews
  const interviewsPath = getPath('interviews');
  if (!fs.existsSync(interviewsPath)) {
    const initialInterviews = [
      {
        interviewId: 'INT001',
        applicationId: 'APP001',
        candidateId: 'E01',
        candidateName: 'Aarav Mehta',
        jobId: 'JOB001',
        jobTitle: 'Software Engineer',
        interviewType: 'Technical',
        interviewerIds: ['USR001'],
        interviewerNames: ['Prekshit Jain'],
        scheduledDateTime: '2026-07-10T14:00:00Z',
        meetingPlatform: 'Google Meet',
        status: 'Scheduled'
      },
      {
        interviewId: 'INT002',
        applicationId: 'APP002',
        candidateId: 'A01',
        candidateName: 'Rahul Sharma',
        jobId: 'JOB001',
        jobTitle: 'Software Engineer',
        interviewType: 'Technical',
        interviewerIds: ['USR001', 'USR002'],
        interviewerNames: ['Prekshit Jain', 'Dan Kowalski'],
        scheduledDateTime: '2026-07-06T10:00:00Z',
        meetingPlatform: 'Google Meet',
        status: 'Completed',
        feedback: {
          technicalScore: 7,
          communicationScore: 8,
          problemSolvingScore: 6,
          comments: 'Decent communication, but lacks microservices and distributed cloud stack knowledge.',
          recommendation: 'Hold'
        }
      }
    ];
    writeCollection('interviews', initialInterviews);
    console.log('Seeded initial interviews list.');
  }
};

// Auto seed on import
seedDatabase();

// Export the db operations
module.exports = {
  get: (collection) => readCollection(collection),
  save: (collection, data) => writeCollection(collection, data),
  find: (collection, queryFn) => readCollection(collection).find(queryFn),
  filter: (collection, queryFn) => readCollection(collection).filter(queryFn),
  insert: (collection, record) => {
    const data = readCollection(collection);
    data.push(record);
    writeCollection(collection, data);
    return record;
  },
  update: (collection, keyName, keyValue, updates) => {
    const data = readCollection(collection);
    const index = data.findIndex(item => item[keyName] === keyValue);
    if (index !== -1) {
      data[index] = { ...data[index], ...updates };
      writeCollection(collection, data);
      return data[index];
    }
    return null;
  },
  delete: (collection, keyName, keyValue) => {
    const data = readCollection(collection);
    const filtered = data.filter(item => item[keyName] !== keyValue);
    writeCollection(collection, filtered);
    return filtered.length < data.length;
  }
};
