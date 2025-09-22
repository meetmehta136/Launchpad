import React, { useState } from 'react'
import { Button } from './ui/button'
import { Bookmark, BookmarkCheck, MapPin, Clock, DollarSign, Users, TrendingUp } from 'lucide-react'
import { Avatar, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const EnhancedJobCard = ({ job, userSkills = [] }) => {
    const navigate = useNavigate();
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const daysAgoFunction = (mongodbTime) => {
        const createdAt = new Date(mongodbTime);
        const currentTime = new Date();
        const timeDifference = currentTime - createdAt;
        return Math.floor(timeDifference/(1000*24*60*60));
    }

    // Calculate skill match percentage (mock implementation)
    const calculateSkillMatch = () => {
        const jobSkills = job?.requirements || ['JavaScript', 'React', 'Node.js'];
        const matchedSkills = jobSkills.filter(skill =>
            userSkills.some(userSkill =>
                userSkill.toLowerCase().includes(skill.toLowerCase()) ||
                skill.toLowerCase().includes(userSkill.toLowerCase())
            )
        );
        return Math.round((matchedSkills.length / jobSkills.length) * 100);
    };

    const skillMatch = calculateSkillMatch();

    const handleBookmark = (e) => {
        e.stopPropagation();
        setIsBookmarked(!isBookmarked);
        // Here you would typically call an API to save/unsave the job
    };

    const getMatchColor = (percentage) => {
        if (percentage >= 80) return 'text-green-600 bg-green-100 border-green-300';
        if (percentage >= 60) return 'text-blue-600 bg-blue-100 border-blue-300';
        if (percentage >= 40) return 'text-yellow-600 bg-yellow-100 border-yellow-300';
        return 'text-red-600 bg-red-100 border-red-300';
    };

    return (
        <motion.div
            className="group relative bg-white/95 backdrop-blur-md border border-[#6366f1]/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            whileHover={{ y: -8, scale: 1.02 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            onClick={() => navigate(`/description/${job?._id}`)}
        >
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/5 via-[#8b5cf6]/5 to-[#ec4899]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Trending indicator */}
            {job?.isTrending && (
                <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        Trending
                    </Badge>
                </div>
            )}

            <div className="relative z-10">
                {/* Header with time and bookmark */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span>{daysAgoFunction(job?.createdAt) === 0 ? "Today" : `${daysAgoFunction(job?.createdAt)} days ago`}</span>
                    </div>
                    <motion.button
                        onClick={handleBookmark}
                        className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-300"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                    >
                        {isBookmarked ? (
                            <BookmarkCheck className="w-5 h-5 text-[#6366f1]" />
                        ) : (
                            <Bookmark className="w-5 h-5 text-gray-400 hover:text-[#6366f1] transition-colors" />
                        )}
                    </motion.button>
                </div>

                {/* Company info */}
                <div className="flex items-center gap-4 mb-4">
                    <motion.div
                        className="p-3 rounded-xl bg-gradient-to-br from-[#6366f1]/10 to-[#8b5cf6]/10 border border-[#6366f1]/20"
                        whileHover={{ scale: 1.05 }}
                    >
                        <Avatar className="w-12 h-12">
                            <AvatarImage src={job?.company?.logo} />
                        </Avatar>
                    </motion.div>
                    <div>
                        <h3 className="font-bold text-lg text-gray-800 group-hover:text-[#6366f1] transition-colors">
                            {job?.company?.name}
                        </h3>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                            <MapPin className="w-4 h-4" />
                            <span>{job?.location || 'Remote'}</span>
                        </div>
                    </div>
                </div>

                {/* Job title and description */}
                <div className="mb-4">
                    <h2 className="font-bold text-xl text-gray-800 mb-2 group-hover:text-[#6366f1] transition-colors">
                        {job?.title}
                    </h2>
                    <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                        {job?.description}
                    </p>
                </div>

                {/* Skill match indicator */}
                <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-gray-700">Skill Match</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-bold border ${getMatchColor(skillMatch)}`}>
                            {skillMatch}%
                        </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: isHovered ? `${skillMatch}%` : `${Math.max(skillMatch - 20, 0)}%` }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                    </div>
                </div>

                {/* Job details */}
                <div className="flex flex-wrap items-center gap-2 mb-6">
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors">
                        <Users className="w-3 h-3 mr-1" />
                        {job?.position} Positions
                    </Badge>
                    <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-200 transition-colors">
                        <Clock className="w-3 h-3 mr-1" />
                        {job?.jobType}
                    </Badge>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-200 transition-colors">
                        <DollarSign className="w-3 h-3 mr-1" />
                        {job?.salary} LPA
                    </Badge>
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-3">
                    <Button
                        variant="outline"
                        className="flex-1 border-[#6366f1]/30 text-[#6366f1] hover:bg-[#6366f1] hover:text-white transition-all duration-300"
                        onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/description/${job?._id}`);
                        }}
                    >
                        View Details
                    </Button>
                    <Button
                        className="flex-1 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#8b5cf6] hover:to-[#ec4899] text-white transition-all duration-300 transform hover:scale-105"
                    >
                        Apply Now
                    </Button>
                </div>
            </div>

            {/* Hover effect overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#6366f1]/5 to-[#ec4899]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </motion.div>
    )
}

export default EnhancedJobCard
