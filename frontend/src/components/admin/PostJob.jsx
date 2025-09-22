import React, { useState } from 'react'
import Navbar from '../shared/Navbar'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useSelector } from 'react-redux'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import axios from 'axios'
import { JOB_API_END_POINT } from '@/utils/constant'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import { Loader2, Sparkles, Wand2 } from 'lucide-react'
import { motion } from 'framer-motion'

const companyArray = [];

const PostJob = () => {
    const [input, setInput] = useState({
        title: "",
        description: "",
        requirements: "",
        salary: "",
        location: "",
        jobType: "",
        experience: "",
        position: 0,
        companyId: ""
    });
    const [loading, setLoading]= useState(false);
    const [aiLoading, setAiLoading] = useState(false);
    const navigate = useNavigate();

    const { companies } = useSelector(store => store.company);
    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const selectChangeHandler = (value) => {
        const selectedCompany = companies.find((company)=> company.name.toLowerCase() === value);
        setInput({...input, companyId:selectedCompany._id});
    };

    const generateAIDescription = async () => {
        if (!input.title || !input.companyId) {
            toast.error("Please provide job title and select a company first.");
            return;
        }

        try {
            setAiLoading(true);
            const selectedCompany = companies.find(company => company._id === input.companyId);
            
            const response = await axios.post(`${JOB_API_END_POINT}/generate-description`, {
                title: input.title,
                companyName: selectedCompany?.name || 'Company',
                jobType: input.jobType || 'Full-time',
                experienceLevel: input.experience || 'Mid-level',
                location: input.location || 'Remote',
                skills: input.requirements ? input.requirements.split(',').map(skill => skill.trim()) : []
            }, {
                headers: {
                    'Content-Type': 'application/json'
                },
                withCredentials: true
            });

            if (response.data.success) {
                const aiData = response.data.data;

                // Update description with AI generated content
                if (aiData.summary) {
                    setInput(prev => ({
                        ...prev,
                        description: aiData.summary
                    }));
                }

                // Update requirements if AI provided them
                if (aiData.requiredQualifications && aiData.requiredQualifications.length > 0) {
                    setInput(prev => ({
                        ...prev,
                        requirements: aiData.requiredQualifications.join(', ')
                    }));
                }

                // Show appropriate success message based on whether fallback was used
                if (response.data.fallback) {
                    toast.success("Job description generated successfully using template!");
                } else {
                    toast.success("AI job description generated successfully!");
                }
            } else {
                toast.error(response.data.message || "Failed to generate job description. Please try again.");
            }
        } catch (error) {
            console.error("AI Generation Error:", error.response?.data || error.message || error);
            toast.error("Failed to generate job description. Please try again.");
        } finally {
            setAiLoading(false);
        }
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        // Client-side validation for salary and experience
        const salaryNum = Number(input.salary);
        if (isNaN(salaryNum)) {
            toast.error("Invalid salary. Please enter digits only.");
            return;
        }
        const experienceMatch = input.experience.match(/\d+/);
        if (!experienceMatch) {
            toast.error("Invalid experience. Please enter years of experience as a number.");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(`${JOB_API_END_POINT}/post`, input,{
                headers:{
                    'Content-Type':'application/json'
                },
                withCredentials:true
            });
            if(res.data.success){
                toast.success(res.data.message);
                navigate("/admin/jobs");
            }
        } catch (error) {
            toast.error(error.response.data.message);
        } finally{
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#6366f1]/10 via-[#8b5cf6]/10 to-[#ec4899]/10">
            <Navbar />
            <div className='flex items-center justify-center w-screen py-8'>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-4xl"
                >
                    <div className="bg-white/95 backdrop-blur-md border border-[#6366f1]/20 rounded-2xl p-8 shadow-xl">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent mb-2">
                                Post New Job
                            </h1>
                            <p className="text-gray-600">Create an amazing job opportunity for talented professionals</p>
                        </div>

                        <form onSubmit={submitHandler} className='space-y-6'>
                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                <div>
                                    <Label className="text-gray-700 font-semibold">Job Title</Label>
                                    <Input
                                        type="text"
                                        name="title"
                                        value={input.title}
                                        onChange={changeEventHandler}
                                        className="focus-visible:ring-offset-0 focus-visible:ring-2 focus-visible:ring-[#6366f1] my-1"
                                        placeholder="e.g., Senior Software Engineer"
                                    />
                                </div>
                                <div>
                                    <div className="flex items-center justify-between mb-1">
                                        <Label className="text-gray-700 font-semibold">Job Description</Label>
                                        <Button
                                            type="button"
                                            onClick={generateAIDescription}
                                            disabled={aiLoading || !input.title}
                                            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-4 py-1 rounded-lg text-sm transition-all duration-300"
                                        >
                                            {aiLoading ? (
                                                <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                                            ) : (
                                                <Sparkles className="mr-2 h-4 w-4" />
                                            )}
                                            {aiLoading ? 'Generating...' : 'AI Generate'}
                                        </Button>
                                    </div>
                                    <Input
                                        type="text"
                                        name="description"
                                        value={input.description}
                                        onChange={changeEventHandler}
                                        className="focus-visible:ring-offset-0 focus-visible:ring-2 focus-visible:ring-[#6366f1] my-1"
                                        placeholder="Brief description of the role"
                                    />
                                </div>
                                <div>
                                    <Label className="text-gray-700 font-semibold">Requirements (comma-separated)</Label>
                                    <Input
                                        type="text"
                                        name="requirements"
                                        value={input.requirements}
                                        onChange={changeEventHandler}
                                        className="focus-visible:ring-offset-0 focus-visible:ring-2 focus-visible:ring-[#6366f1] my-1"
                                        placeholder="e.g., React, Node.js, MongoDB"
                                    />
                                </div>
                                <div>
                                    <Label className="text-gray-700 font-semibold">Salary (Annual)</Label>
                                    <Input
                                        type="text"
                                        name="salary"
                                        placeholder="e.g., 500000"
                                        value={input.salary}
                                        onChange={changeEventHandler}
                                        className="focus-visible:ring-offset-0 focus-visible:ring-2 focus-visible:ring-[#6366f1] my-1"
                                    />
                                </div>
                                <div>
                                    <Label className="text-gray-700 font-semibold">Location</Label>
                                    <Input
                                        type="text"
                                        name="location"
                                        value={input.location}
                                        onChange={changeEventHandler}
                                        className="focus-visible:ring-offset-0 focus-visible:ring-2 focus-visible:ring-[#6366f1] my-1"
                                        placeholder="e.g., Bangalore, Remote"
                                    />
                                </div>
                                <div>
                                    <Label className="text-gray-700 font-semibold">Job Type</Label>
                                    <Input
                                        type="text"
                                        name="jobType"
                                        value={input.jobType}
                                        onChange={changeEventHandler}
                                        className="focus-visible:ring-offset-0 focus-visible:ring-2 focus-visible:ring-[#6366f1] my-1"
                                        placeholder="e.g., Full-time, Part-time"
                                    />
                                </div>
                                <div>
                                    <Label className="text-gray-700 font-semibold">Experience Level (years)</Label>
                                    <Input
                                        type="text"
                                        name="experience"
                                        placeholder="e.g., 3"
                                        value={input.experience}
                                        onChange={changeEventHandler}
                                        className="focus-visible:ring-offset-0 focus-visible:ring-2 focus-visible:ring-[#6366f1] my-1"
                                    />
                                </div>
                                <div>
                                    <Label className="text-gray-700 font-semibold">Number of Positions</Label>
                                    <Input
                                        type="number"
                                        name="position"
                                        value={input.position}
                                        onChange={changeEventHandler}
                                        className="focus-visible:ring-offset-0 focus-visible:ring-2 focus-visible:ring-[#6366f1] my-1"
                                        placeholder="e.g., 2"
                                    />
                                </div>
                            </div>

                            {companies.length > 0 && (
                                <div className="mt-6">
                                    <Label className="text-gray-700 font-semibold">Select Company</Label>
                                    <Select onValueChange={selectChangeHandler}>
                                        <SelectTrigger className="w-full mt-2 focus:ring-2 focus:ring-[#6366f1] border-gray-300">
                                            <SelectValue placeholder="Choose a company" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {companies.map((company, index) => (
                                                    <SelectItem 
                                                        key={company._id} 
                                                        value={company?.name?.toLowerCase()}
                                                    >
                                                        {company.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}

                            <div className="mt-8">
                                {loading ? (
                                    <Button 
                                        disabled 
                                        className="w-full bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#8b5cf6] hover:to-[#ec4899] text-white py-3 rounded-xl font-bold transition-all duration-300"
                                    >
                                        <Loader2 className='mr-2 h-4 w-4 animate-spin' />
                                        Posting Job...
                                    </Button>
                                ) : (
                                    <Button 
                                        type="submit" 
                                        className="w-full bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#8b5cf6] hover:to-[#ec4899] text-white py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105"
                                    >
                                        <Wand2 className="mr-2 h-5 w-5" />
                                        Post New Job
                                    </Button>
                                )}
                            </div>

                            {companies.length === 0 && (
                                <div className="text-center mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                                    <p className='text-sm text-red-600 font-semibold'>
                                        ⚠️ Please register a company first before posting jobs
                                    </p>
                                </div>
                            )}
                        </form>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default PostJob