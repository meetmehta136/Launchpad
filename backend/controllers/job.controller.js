import { Job } from "../models/job.model.js";
import { User } from "../models/user.model.js";
import axios from "axios";

export const postJob = async (req, res) => {
    try {
        const { title, description, requirements, salary, location, jobType, experience, position, companyId } = req.body;
        const userId = req.id;

        if (!title || !description || !requirements || !salary || !location || !jobType || !experience || !position || !companyId) {
            return res.status(400).json({
                message: "Something is missing.",
                success: false
            });
        }

        // Parse salary to number and validate
        const parsedSalary = Number(salary);
        if (isNaN(parsedSalary)) {
            return res.status(400).json({
                message: "Invalid salary. Please enter a valid number.",
                success: false
            });
        }

        // Parse experience string to extract number (e.g., "4 years" -> 4)
        const experienceMatch = experience.match(/\d+/);
        if (!experienceMatch) {
            return res.status(400).json({
                message: "Invalid experience level. Please enter a numeric value.",
                success: false
            });
        }
        const parsedExperience = Number(experienceMatch[0]);

        const job = await Job.create({
            title,
            description,
            requirements: requirements.split(","),
            salary: parsedSalary,
            location,
            jobType,
            experienceLevel: parsedExperience,
            position,
            company: companyId,
            created_by: userId
        });

        return res.status(201).json({
            message: "New job created successfully.",
            job,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error while creating job.",
            success: false
        });
    }
}
export const getAllJobs = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        const query = {
            $or: [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
            ]
        };
        const jobs = await Job.find(query).populate({
            path: "company"
        }).sort({ createdAt: -1 });
        if (!jobs) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            })
        };
        return res.status(200).json({
            jobs,
            success: true
        })
    } catch (error) {
        console.log(error);
    }
}
export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.id;
        const job = await Job.findById(jobId).populate({
            path:"applications"
        });
        if (!job) {
            return res.status(404).json({
                message: "Jobs not found.",
                success: false
            })
        };
        return res.status(200).json({ job, success: true });
    } catch (error) {
        console.log(error);
    }
}

export const getAdminJobs = async (req, res) => {
    try {
        const userId = req.id;
        const jobs = await Job.find({ created_by: userId }).populate({
            path: "company"
        }).sort({ createdAt: -1 });
        
        if (!jobs) {
            return res.status(404).json({
                message: "No jobs found for this admin.",
                success: false
            });
        }
        
        return res.status(200).json({
            jobs,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error while fetching admin jobs.",
            success: false
        });
    }
}
export const generateJobDescription = async (req, res) => {
    try {
        const { title, companyName, jobType, experienceLevel, location, skills } = req.body;

        if (!title || !companyName) {
            return res.status(400).json({
                message: "Job title and company name are required.",
                success: false
            });
        }

        // Check if AI API key is available
        if (!process.env.AI_API_KEY) {
            console.log("AI_API_KEY not found, using fallback generation");
            const fallbackData = generateFallbackJobDescription(title, companyName, jobType, experienceLevel, location, skills);
            return res.status(200).json({
                message: "Job description generated successfully (fallback mode).",
                data: fallbackData,
                success: true,
                fallback: true
            });
        }

        try {
            const prompt = `Generate a professional job description for the following position:

Job Title: ${title}
Company: ${companyName}
Job Type: ${jobType || 'Full-time'}
Experience Level: ${experienceLevel || 'Mid-level'}
Location: ${location || 'Remote'}
Required Skills: ${skills ? skills.join(', ') : 'Not specified'}

Please generate:
1. A compelling job summary (2-3 sentences)
2. Key responsibilities (5-7 bullet points)
3. Required qualifications (4-6 bullet points)
4. Preferred qualifications (2-3 bullet points)
5. Company benefits (3-4 bullet points)

Format the response as JSON with the following structure:
{
  "summary": "Job summary here",
  "responsibilities": ["responsibility 1", "responsibility 2", ...],
  "requiredQualifications": ["qualification 1", "qualification 2", ...],
  "preferredQualifications": ["preferred 1", "preferred 2", ...],
  "benefits": ["benefit 1", "benefit 2", ...]
}`;

            const response = await axios.post('https://api.openai.com/v1/chat/completions', {
                model: "gpt-3.5-turbo",
                messages: [
                    {
                        role: "system",
                        content: "You are a professional HR specialist who writes compelling job descriptions. Always respond with valid JSON format."
                    },
                    {
                        role: "user",
                        content: prompt
                    }
                ],
                max_tokens: 1000,
                temperature: 0.7
            }, {
                headers: {
                    'Authorization': `Bearer ${process.env.AI_API_KEY}`,
                    'Content-Type': 'application/json'
                }
            });

            const aiResponse = response.data.choices[0].message.content;

            try {
                const parsedResponse = JSON.parse(aiResponse);
                return res.status(200).json({
                    message: "Job description generated successfully.",
                    data: parsedResponse,
                    success: true
                });
            } catch (parseError) {
                // Fallback if AI doesn't return valid JSON
                return res.status(200).json({
                    message: "Job description generated successfully.",
                    data: {
                        summary: aiResponse,
                        responsibilities: [],
                        requiredQualifications: [],
                        preferredQualifications: [],
                        benefits: []
                    },
                    success: true
                });
            }

        } catch (aiError) {
            console.log("AI API Error:", aiError.response?.data || aiError.message);
            // Fallback when AI API fails
            const fallbackData = generateFallbackJobDescription(title, companyName, jobType, experienceLevel, location, skills);
            return res.status(200).json({
                message: "Job description generated successfully (fallback mode).",
                data: fallbackData,
                success: true,
                fallback: true
            });
        }

    } catch (error) {
        console.log("Job Description Generation Error:", error.message);
        return res.status(500).json({
            message: "Failed to generate job description. Please try again.",
            success: false
        });
    }
};

// Fallback function to generate job description without AI
const generateFallbackJobDescription = (title, companyName, jobType, experienceLevel, location, skills) => {
    const skillsText = skills && skills.length > 0 ? skills.join(', ') : 'relevant technical skills';

    return {
        summary: `Join ${companyName} as a ${title} and contribute to exciting projects in a ${jobType || 'full-time'} capacity. This role offers an opportunity to work with cutting-edge technologies and grow your career in a supportive environment located in ${location || 'our office'}.`,
        responsibilities: [
            `Develop and maintain ${title.toLowerCase()} applications and systems`,
            `Collaborate with cross-functional teams to deliver high-quality software solutions`,
            `Participate in code reviews and contribute to technical discussions`,
            `Write clean, maintainable, and well-documented code`,
            `Troubleshoot and resolve technical issues as they arise`,
            `Stay updated with industry best practices and emerging technologies`,
            `Contribute to the continuous improvement of development processes`
        ],
        requiredQualifications: [
            `Bachelor's degree in Computer Science, Engineering, or related field`,
            `Strong proficiency in ${skillsText}`,
            `${experienceLevel || 'Mid-level'} experience in software development`,
            `Good understanding of software development principles and practices`,
            `Excellent problem-solving and analytical skills`,
            `Strong communication and teamwork abilities`
        ],
        preferredQualifications: [
            `Experience with agile development methodologies`,
            `Knowledge of cloud platforms and services`,
            `Familiarity with DevOps practices and tools`
        ],
        benefits: [
            `Competitive salary and performance-based bonuses`,
            `Comprehensive health, dental, and vision insurance`,
            `Flexible work arrangements and remote work options`,
            `Professional development opportunities and training budget`,
            `Collaborative and inclusive work environment`
        ]
    };
};

export const searchJobs = async (req, res) => {
    try {
        const { 
            keyword = "", 
            location = "", 
            jobType = "", 
            experienceLevel = "", 
            salaryMin = 0, 
            salaryMax = 999999999,
            skills = [],
            sortBy = "newest",
            page = 1,
            limit = 10
        } = req.query;

        // Build search query
        let query = {};

        // Text search
        if (keyword) {
            query.$or = [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
                { requirements: { $in: [new RegExp(keyword, "i")] } }
            ];
        }

        // Location filter
        if (location) {
            query.location = { $regex: location, $options: "i" };
        }

        // Job type filter
        if (jobType) {
            query.jobType = { $regex: jobType, $options: "i" };
        }

        // Experience level filter
        if (experienceLevel) {
            const expMatch = experienceLevel.match(/\d+/);
            if (expMatch) {
                const exp = parseInt(expMatch[0]);
                query.experienceLevel = { $gte: exp - 1, $lte: exp + 1 };
            }
        }

        // Salary range filter
        if (salaryMin || salaryMax) {
            query.salary = {};
            if (salaryMin) query.salary.$gte = parseInt(salaryMin);
            if (salaryMax) query.salary.$lte = parseInt(salaryMax);
        }

        // Skills filter
        if (skills && skills.length > 0) {
            query.requirements = { $in: skills.map(skill => new RegExp(skill, "i")) };
        }

        // Build sort object
        let sort = {};
        switch (sortBy) {
            case 'newest':
                sort.createdAt = -1;
                break;
            case 'oldest':
                sort.createdAt = 1;
                break;
            case 'salary-high':
                sort.salary = -1;
                break;
            case 'salary-low':
                sort.salary = 1;
                break;
            case 'title':
                sort.title = 1;
                break;
            default:
                sort.createdAt = -1;
        }

        // Pagination
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const jobs = await Job.find(query)
            .populate('company')
            .sort(sort)
            .skip(skip)
            .limit(parseInt(limit));

        const totalJobs = await Job.countDocuments(query);

        return res.status(200).json({
            jobs,
            totalJobs,
            currentPage: parseInt(page),
            totalPages: Math.ceil(totalJobs / parseInt(limit)),
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error while searching jobs.",
            success: false
        });
    }
};

export const getSavedJobs = async (req, res) => {
    try {
        const userId = req.id;
        const user = await User.findById(userId);
        
        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }

        const savedJobIds = user.savedJobs || [];
        const jobs = await Job.find({ _id: { $in: savedJobIds } })
            .populate('company')
            .sort({ createdAt: -1 });

        return res.status(200).json({
            jobs,
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error while fetching saved jobs.",
            success: false
        });
    }
};

export const saveJob = async (req, res) => {
    try {
        const userId = req.id;
        const { jobId } = req.params;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }

        const job = await Job.findById(jobId);
        if (!job) {
            return res.status(404).json({
                message: "Job not found.",
                success: false
            });
        }

        // Check if job is already saved
        if (user.savedJobs && user.savedJobs.includes(jobId)) {
            return res.status(400).json({
                message: "Job already saved.",
                success: false
            });
        }

        // Add job to saved jobs
        if (!user.savedJobs) {
            user.savedJobs = [];
        }
        user.savedJobs.push(jobId);
        await user.save();

        return res.status(200).json({
            message: "Job saved successfully.",
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error while saving job.",
            success: false
        });
    }
};

export const unsaveJob = async (req, res) => {
    try {
        const userId = req.id;
        const { jobId } = req.params;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }

        // Remove job from saved jobs
        if (user.savedJobs) {
            user.savedJobs = user.savedJobs.filter(id => id.toString() !== jobId);
            await user.save();
        }

        return res.status(200).json({
            message: "Job removed from saved jobs.",
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error while removing saved job.",
            success: false
        });
    }
};

export const getJobRecommendations = async (req, res) => {
    try {
        const userId = req.id;
        const user = await User.findById(userId);
        
        if (!user) {
            return res.status(404).json({
                message: "User not found.",
                success: false
            });
        }

        const userSkills = user.profile?.skills || [];
        
        if (userSkills.length === 0) {
            // If no skills, return recent jobs
            const jobs = await Job.find({})
                .populate('company')
                .sort({ createdAt: -1 })
                .limit(10);
            
            return res.status(200).json({
                jobs,
                message: "Showing recent jobs (no skills specified)",
                success: true
            });
        }

        // Find jobs that match user skills
        const jobs = await Job.find({
            requirements: { $in: userSkills.map(skill => new RegExp(skill, "i")) }
        })
        .populate('company')
        .sort({ createdAt: -1 })
        .limit(10);

        return res.status(200).json({
            jobs,
            matchedSkills: userSkills,
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error while fetching job recommendations.",
            success: false
        });
    }
};

export const getPlacementPrediction = async (req, res) => {
    try {
        const { age, gender, stream, internships, cgpa, history_of_backlogs } = req.body;

        if (!age || !gender || !stream || internships === undefined || !cgpa || history_of_backlogs === undefined) {
            return res.status(400).json({
                message: "All fields are required for placement prediction.",
                success: false
            });
        }

        // Call ML microservice
        const mlServiceUrl = process.env.ML_SERVICE_URL || 'http://localhost:5000';
        
        try {
            const response = await axios.post(`${mlServiceUrl}/predict`, {
                age: parseInt(age),
                gender: gender.toLowerCase(),
                stream: stream.toLowerCase(),
                internships: parseInt(internships),
                cgpa: parseFloat(cgpa),
                history_of_backlogs: parseInt(history_of_backlogs)
            }, {
                headers: {
                    'Content-Type': 'application/json'
                },
                timeout: 10000 // 10 second timeout
            });

            if (response.data.success) {
                return res.status(200).json({
                    message: "Placement prediction generated successfully.",
                    data: response.data,
                    success: true
                });
            } else {
                return res.status(400).json({
                    message: response.data.error || "ML prediction failed.",
                    success: false
                });
            }
        } catch (mlError) {
            console.log("ML Service Error:", mlError.message);
            
            // Fallback prediction if ML service is unavailable
            const fallbackScore = calculateFallbackScore(cgpa, internships, history_of_backlogs);
            
            return res.status(200).json({
                message: "Placement prediction generated (fallback mode).",
                data: {
                    prediction: fallbackScore >= 70 ? 1 : 0,
                    placement_score: fallbackScore,
                    probability: {
                        not_placed: (100 - fallbackScore) / 100,
                        placed: fallbackScore / 100
                    },
                    insights: generateFallbackInsights(cgpa, internships, history_of_backlogs),
                    fallback: true
                },
                success: true
            });
        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error while generating placement prediction.",
            success: false
        });
    }
};

const calculateFallbackScore = (cgpa, internships, backlogs) => {
    let score = 50; // Base score
    
    // CGPA contribution (40% weight)
    if (cgpa >= 9.0) score += 30;
    else if (cgpa >= 8.0) score += 25;
    else if (cgpa >= 7.0) score += 15;
    else if (cgpa >= 6.0) score += 5;
    else score -= 10;
    
    // Internship contribution (30% weight)
    if (internships >= 3) score += 20;
    else if (internships >= 2) score += 15;
    else if (internships >= 1) score += 10;
    else score -= 5;
    
    // Backlog penalty (30% weight)
    if (backlogs === 0) score += 15;
    else if (backlogs === 1) score += 5;
    else if (backlogs >= 2) score -= 10;
    
    return Math.max(0, Math.min(100, score));
};

const generateFallbackInsights = (cgpa, internships, backlogs) => {
    const insights = [];
    
    if (cgpa >= 8.0) {
        insights.push("Excellent academic performance! Your high CGPA significantly improves placement chances.");
    } else if (cgpa >= 7.0) {
        insights.push("Good academic performance. Consider improving CGPA for better opportunities.");
    } else {
        insights.push("Consider focusing on improving your CGPA to increase placement chances.");
    }
    
    if (internships >= 2) {
        insights.push("Great practical experience! Multiple internships show strong industry exposure.");
    } else if (internships === 1) {
        insights.push("Good start with internships. Consider gaining more practical experience.");
    } else {
        insights.push("Consider doing internships to gain practical experience and improve placement chances.");
    }
    
    if (backlogs === 0) {
        insights.push("Clean academic record! No backlogs significantly improve your profile.");
    } else {
        insights.push("Work on clearing any remaining backlogs to improve your academic standing.");
    }
    
    return insights;
};
