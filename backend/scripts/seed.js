import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User } from '../models/user.model.js';
import { Company } from '../models/company.model.js';
import { Job } from '../models/job.model.js';
import { Application } from '../models/application.model.js';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ MongoDB connected for seeding');
    } catch (error) {
        console.error('❌ MongoDB connection failed:', error);
        process.exit(1);
    }
};

const seedUsers = async () => {
    console.log('🌱 Seeding users...');
    
    const hashedPassword = await bcrypt.hash('password123', 10);
    
    const users = [
        // Students
        {
            fullname: 'John Doe',
            email: 'john@example.com',
            phoneNumber: 9876543210,
            password: hashedPassword,
            role: 'student',
            profile: {
                bio: 'Passionate full-stack developer with 2 years of experience',
                skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Express'],
                profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
            }
        },
        {
            fullname: 'Jane Smith',
            email: 'jane@example.com',
            phoneNumber: 9876543211,
            password: hashedPassword,
            role: 'student',
            profile: {
                bio: 'Frontend developer specializing in React and modern web technologies',
                skills: ['React', 'TypeScript', 'CSS', 'HTML', 'JavaScript', 'Tailwind CSS'],
                profilePhoto: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
            }
        },
        {
            fullname: 'Mike Johnson',
            email: 'mike@example.com',
            phoneNumber: 9876543212,
            password: hashedPassword,
            role: 'student',
            profile: {
                bio: 'Backend developer with expertise in Python and cloud technologies',
                skills: ['Python', 'Django', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes'],
                profilePhoto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
            }
        },
        {
            fullname: 'Sarah Wilson',
            email: 'sarah@example.com',
            phoneNumber: 9876543213,
            password: hashedPassword,
            role: 'student',
            profile: {
                bio: 'Data scientist passionate about machine learning and AI',
                skills: ['Python', 'Machine Learning', 'TensorFlow', 'Pandas', 'NumPy', 'SQL'],
                profilePhoto: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
            }
        },
        // Recruiters
        {
            fullname: 'David Brown',
            email: 'david@techcorp.com',
            phoneNumber: 9876543214,
            password: hashedPassword,
            role: 'recruiter',
            profile: {
                bio: 'Senior Technical Recruiter at TechCorp',
                profilePhoto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
            }
        },
        {
            fullname: 'Lisa Anderson',
            email: 'lisa@innovate.com',
            phoneNumber: 9876543215,
            password: hashedPassword,
            role: 'recruiter',
            profile: {
                bio: 'Head of Talent Acquisition at InnovateTech',
                profilePhoto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
            }
        }
    ];

    await User.deleteMany({});
    const createdUsers = await User.insertMany(users);
    console.log(`✅ Created ${createdUsers.length} users`);
    return createdUsers;
};

const seedCompanies = async (recruiters) => {
    console.log('🌱 Seeding companies...');
    
    const companies = [
        {
            name: 'TechCorp',
            description: 'Leading technology company specializing in AI and machine learning solutions',
            website: 'https://techcorp.com',
            location: 'San Francisco, CA',
            logo: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=200&h=200&fit=crop',
            userId: recruiters[0]._id
        },
        {
            name: 'InnovateTech',
            description: 'Innovative startup building the future of web applications',
            website: 'https://innovatetech.com',
            location: 'Austin, TX',
            logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop',
            userId: recruiters[1]._id
        },
        {
            name: 'DataFlow Systems',
            description: 'Enterprise data analytics and business intelligence platform',
            website: 'https://dataflow.com',
            location: 'Seattle, WA',
            logo: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=200&h=200&fit=crop',
            userId: recruiters[0]._id
        },
        {
            name: 'CloudVision',
            description: 'Cloud infrastructure and DevOps automation specialists',
            website: 'https://cloudvision.com',
            location: 'New York, NY',
            logo: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=200&h=200&fit=crop',
            userId: recruiters[1]._id
        },
        {
            name: 'AI Dynamics',
            description: 'Artificial intelligence research and development company',
            website: 'https://aidynamics.com',
            location: 'Boston, MA',
            logo: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=200&h=200&fit=crop',
            userId: recruiters[0]._id
        }
    ];

    await Company.deleteMany({});
    const createdCompanies = await Company.insertMany(companies);
    console.log(`✅ Created ${createdCompanies.length} companies`);
    return createdCompanies;
};

const seedJobs = async (companies, recruiters) => {
    console.log('🌱 Seeding jobs...');
    
    const jobs = [
        {
            title: 'Senior Full Stack Developer',
            description: 'We are looking for a talented Senior Full Stack Developer to join our dynamic team. You will be responsible for developing and maintaining web applications using modern technologies.',
            requirements: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Express', 'TypeScript'],
            salary: 1200000,
            experienceLevel: 5,
            location: 'San Francisco, CA',
            jobType: 'Full-time',
            position: 2,
            company: companies[0]._id,
            created_by: recruiters[0]._id
        },
        {
            title: 'Frontend React Developer',
            description: 'Join our team as a Frontend Developer specializing in React. You will create stunning user interfaces and contribute to our product\'s user experience.',
            requirements: ['React', 'JavaScript', 'HTML', 'CSS', 'TypeScript', 'Redux'],
            salary: 800000,
            experienceLevel: 3,
            location: 'Austin, TX',
            jobType: 'Full-time',
            position: 1,
            company: companies[1]._id,
            created_by: recruiters[1]._id
        },
        {
            title: 'Backend Python Developer',
            description: 'We need a skilled Backend Developer with Python expertise to build scalable server-side applications and APIs.',
            requirements: ['Python', 'Django', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
            salary: 1000000,
            experienceLevel: 4,
            location: 'Seattle, WA',
            jobType: 'Full-time',
            position: 1,
            company: companies[2]._id,
            created_by: recruiters[0]._id
        },
        {
            title: 'DevOps Engineer',
            description: 'Looking for a DevOps Engineer to manage our cloud infrastructure and automate deployment processes.',
            requirements: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Linux'],
            salary: 1400000,
            experienceLevel: 6,
            location: 'New York, NY',
            jobType: 'Full-time',
            position: 1,
            company: companies[3]._id,
            created_by: recruiters[1]._id
        },
        {
            title: 'Data Scientist',
            description: 'Join our AI team as a Data Scientist. Work on cutting-edge machine learning projects and drive data-driven insights.',
            requirements: ['Python', 'Machine Learning', 'TensorFlow', 'Pandas', 'NumPy', 'SQL'],
            salary: 1600000,
            experienceLevel: 4,
            location: 'Boston, MA',
            jobType: 'Full-time',
            position: 2,
            company: companies[4]._id,
            created_by: recruiters[0]._id
        },
        {
            title: 'Junior Frontend Developer',
            description: 'Entry-level position for a Frontend Developer. Perfect for recent graduates looking to start their career in web development.',
            requirements: ['HTML', 'CSS', 'JavaScript', 'React', 'Git'],
            salary: 500000,
            experienceLevel: 1,
            location: 'Remote',
            jobType: 'Full-time',
            position: 3,
            company: companies[1]._id,
            created_by: recruiters[1]._id
        },
        {
            title: 'Mobile App Developer',
            description: 'Develop cross-platform mobile applications using React Native. Work with our product team to create amazing mobile experiences.',
            requirements: ['React Native', 'JavaScript', 'iOS', 'Android', 'Redux', 'Firebase'],
            salary: 900000,
            experienceLevel: 3,
            location: 'San Francisco, CA',
            jobType: 'Full-time',
            position: 1,
            company: companies[0]._id,
            created_by: recruiters[0]._id
        },
        {
            title: 'UI/UX Designer',
            description: 'Create beautiful and intuitive user interfaces. Collaborate with developers to bring designs to life.',
            requirements: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping', 'User Research', 'HTML/CSS'],
            salary: 700000,
            experienceLevel: 2,
            location: 'Austin, TX',
            jobType: 'Full-time',
            position: 1,
            company: companies[1]._id,
            created_by: recruiters[1]._id
        },
        {
            title: 'Product Manager',
            description: 'Lead product development initiatives and work with cross-functional teams to deliver exceptional products.',
            requirements: ['Product Management', 'Agile', 'Analytics', 'User Research', 'Communication'],
            salary: 1800000,
            experienceLevel: 5,
            location: 'Seattle, WA',
            jobType: 'Full-time',
            position: 1,
            company: companies[2]._id,
            created_by: recruiters[0]._id
        },
        {
            title: 'Intern Software Developer',
            description: 'Summer internship opportunity for computer science students. Gain hands-on experience in software development.',
            requirements: ['Programming Fundamentals', 'Git', 'Problem Solving', 'Any Programming Language'],
            salary: 200000,
            experienceLevel: 0,
            location: 'New York, NY',
            jobType: 'Internship',
            position: 5,
            company: companies[3]._id,
            created_by: recruiters[1]._id
        }
    ];

    await Job.deleteMany({});
    const createdJobs = await Job.insertMany(jobs);
    console.log(`✅ Created ${createdJobs.length} jobs`);
    return createdJobs;
};

const seedApplications = async (jobs, students) => {
    console.log('🌱 Seeding applications...');
    
    const applications = [
        {
            job: jobs[0]._id,
            applicant: students[0]._id,
            status: 'pending'
        },
        {
            job: jobs[1]._id,
            applicant: students[1]._id,
            status: 'accepted'
        },
        {
            job: jobs[2]._id,
            applicant: students[2]._id,
            status: 'pending'
        },
        {
            job: jobs[3]._id,
            applicant: students[0]._id,
            status: 'rejected'
        },
        {
            job: jobs[4]._id,
            applicant: students[3]._id,
            status: 'pending'
        },
        {
            job: jobs[5]._id,
            applicant: students[1]._id,
            status: 'pending'
        },
        {
            job: jobs[0]._id,
            applicant: students[2]._id,
            status: 'pending'
        },
        {
            job: jobs[6]._id,
            applicant: students[0]._id,
            status: 'accepted'
        }
    ];

    await Application.deleteMany({});
    const createdApplications = await Application.insertMany(applications);
    console.log(`✅ Created ${createdApplications.length} applications`);

    // Update jobs with application references
    for (const app of createdApplications) {
        await Job.findByIdAndUpdate(app.job, {
            $push: { applications: app._id }
        });
    }
    
    return createdApplications;
};

const addSavedJobs = async (students, jobs) => {
    console.log('🌱 Adding saved jobs...');
    
    // Add some saved jobs for students
    await User.findByIdAndUpdate(students[0]._id, {
        savedJobs: [jobs[1]._id, jobs[4]._id, jobs[7]._id]
    });
    
    await User.findByIdAndUpdate(students[1]._id, {
        savedJobs: [jobs[0]._id, jobs[2]._id]
    });
    
    await User.findByIdAndUpdate(students[2]._id, {
        savedJobs: [jobs[3]._id, jobs[6]._id, jobs[8]._id]
    });
    
    console.log('✅ Added saved jobs for students');
};

const seedDatabase = async () => {
    try {
        await connectDB();
        
        console.log('🚀 Starting database seeding...');
        
        const users = await seedUsers();
        const students = users.filter(user => user.role === 'student');
        const recruiters = users.filter(user => user.role === 'recruiter');
        
        const companies = await seedCompanies(recruiters);
        
        // Update recruiters with company references
        for (let i = 0; i < companies.length; i++) {
            const company = companies[i];
            await User.findByIdAndUpdate(company.userId, {
                'profile.company': company._id
            });
        }
        
        const jobs = await seedJobs(companies, recruiters);
        const applications = await seedApplications(jobs, students);
        await addSavedJobs(students, jobs);
        
        console.log('🎉 Database seeding completed successfully!');
        console.log('\n📊 Summary:');
        console.log(`   👥 Users: ${users.length} (${students.length} students, ${recruiters.length} recruiters)`);
        console.log(`   🏢 Companies: ${companies.length}`);
        console.log(`   💼 Jobs: ${jobs.length}`);
        console.log(`   📋 Applications: ${applications.length}`);
        console.log('\n🔐 Login Credentials:');
        console.log('   Student: john@example.com / password123');
        console.log('   Recruiter: david@techcorp.com / password123');
        
    } catch (error) {
        console.error('❌ Seeding failed:', error);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 Database connection closed');
        process.exit(0);
    }
};

// Run seeding if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
    seedDatabase();
}

export default seedDatabase;
