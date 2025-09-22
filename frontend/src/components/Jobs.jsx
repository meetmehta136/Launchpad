import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import EnhancedJobCard from './EnhancedJobCard'
import { useSelector, useDispatch } from 'react-redux'
import { motion } from 'framer-motion'
import { Search, Filter, SortAsc, Grid, List } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { setSearchedQuery } from '@/redux/jobSlice'

const Jobs = () => {
    const { allJobs, searchedQuery } = useSelector(store => store.job);
    const [filterJobs, setFilterJobs] = useState(allJobs);
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('newest');
    const [viewMode, setViewMode] = useState('grid');
    const [showFilters, setShowFilters] = useState(false);
    const dispatch = useDispatch();

    // Mock user skills for skill matching demonstration
    const userSkills = ['JavaScript', 'React', 'Node.js', 'Python', 'MongoDB', 'Express'];

    const handleSearch = () => {
        dispatch(setSearchedQuery(searchQuery));
    };

    const handleSort = (value) => {
        setSortBy(value);
        let sortedJobs = [...filterJobs];
        
        switch(value) {
            case 'newest':
                sortedJobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'oldest':
                sortedJobs.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
                break;
            case 'salary-high':
                sortedJobs.sort((a, b) => b.salary - a.salary);
                break;
            case 'salary-low':
                sortedJobs.sort((a, b) => a.salary - b.salary);
                break;
            case 'title':
                sortedJobs.sort((a, b) => a.title.localeCompare(b.title));
                break;
            default:
                break;
        }
        
        setFilterJobs(sortedJobs);
    };

    useEffect(() => {
        if (searchedQuery) {
            const filteredJobs = allJobs.filter((job) => {
                return job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                    job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                    job.location.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                    job.jobType.toLowerCase().includes(searchedQuery.toLowerCase())
            });
            setFilterJobs(filteredJobs);
        } else {
            setFilterJobs(allJobs);
        }
    }, [allJobs, searchedQuery]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#6366f1]/10 via-[#8b5cf6]/10 to-[#ec4899]/10 relative overflow-hidden">
            {/* Enhanced background elements */}
            <div className="absolute inset-0">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#6366f1]/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#8b5cf6]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#ec4899]/8 rounded-full blur-3xl animate-pulse delay-500"></div>
            </div>

            <Navbar />

            <div className="max-w-7xl mx-auto px-4 py-8 relative z-10">
                {/* Enhanced Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Discover Your
                        <span className="bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">
                            {" "}Dream Job
                        </span>
                    </h1>
                    <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
                        Explore thousands of opportunities from top companies worldwide.
                        Find the perfect role that matches your skills and career goals.
                    </p>
                </motion.div>

                {/* Enhanced Search Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mb-8"
                >
                    <div className="flex flex-col md:flex-row gap-4 max-w-4xl mx-auto">
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <Input
                                type="text"
                                placeholder="Search jobs by title, company, or skills..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                                className="pl-12 pr-4 py-3 text-lg bg-white/95 backdrop-blur-sm border-2 border-gray-200 focus:border-[#6366f1] rounded-xl shadow-lg"
                            />
                        </div>
                        <Button
                            onClick={handleSearch}
                            className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#8b5cf6] hover:to-[#ec4899] text-white px-8 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105"
                        >
                            <Search className="h-5 w-5 mr-2" />
                            Search
                        </Button>
                    </div>
                </motion.div>

                {/* Controls Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4"
                >
                    <div className="flex items-center gap-4">
                        <Button
                            onClick={() => setShowFilters(!showFilters)}
                            variant="outline"
                            className="border-[#6366f1]/30 text-[#6366f1] hover:bg-[#6366f1] hover:text-white"
                        >
                            <Filter className="h-4 w-4 mr-2" />
                            {showFilters ? 'Hide' : 'Show'} Filters
                        </Button>
                        <div className="text-sm text-gray-600">
                            {filterJobs.length} {filterJobs.length === 1 ? 'Job' : 'Jobs'} Found
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Select value={sortBy} onValueChange={handleSort}>
                            <SelectTrigger className="w-48 border-[#6366f1]/30">
                                <SortAsc className="h-4 w-4 mr-2" />
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="newest">Newest First</SelectItem>
                                <SelectItem value="oldest">Oldest First</SelectItem>
                                <SelectItem value="salary-high">Salary: High to Low</SelectItem>
                                <SelectItem value="salary-low">Salary: Low to High</SelectItem>
                                <SelectItem value="title">Title A-Z</SelectItem>
                            </SelectContent>
                        </Select>

                        <div className="flex border border-gray-200 rounded-lg">
                            <Button
                                onClick={() => setViewMode('grid')}
                                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                                size="sm"
                                className="rounded-r-none"
                            >
                                <Grid className="h-4 w-4" />
                            </Button>
                            <Button
                                onClick={() => setViewMode('list')}
                                variant={viewMode === 'list' ? 'default' : 'ghost'}
                                size="sm"
                                className="rounded-l-none"
                            >
                                <List className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Enhanced Filter Sidebar */}
                    {showFilters && (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="lg:w-1/4"
                        >
                            <div className="sticky top-24">
                                <FilterCard />
                            </div>
                        </motion.div>
                    )}

                    {/* Enhanced Job Results */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className={showFilters ? "lg:w-3/4" : "w-full"}
                    >
                        <div className="bg-white/95 backdrop-blur-md border border-[#6366f1]/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent">
                                    {searchedQuery ? `Search Results for "${searchedQuery}"` : "Latest Job Opportunities"}
                                </h2>
                            </div>

                            {filterJobs.length <= 0 ? (
                                <div className="text-center py-12">
                                    <div className="w-24 h-24 bg-gradient-to-r from-[#6366f1]/20 to-[#8b5cf6]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <span className="text-4xl">🔍</span>
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-700 mb-2">No jobs found</h3>
                                    <p className="text-gray-600">Try adjusting your search criteria or filters</p>
                                </div>
                            ) : (
                                <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                                    {filterJobs.map((job, index) => (
                                        <motion.div
                                            key={job._id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5, delay: index * 0.1 }}
                                            whileHover={{ y: -5 }}
                                            className="h-full"
                                        >
                                            <EnhancedJobCard
                                                job={job}
                                                userSkills={userSkills}
                                            />
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}

export default Jobs
