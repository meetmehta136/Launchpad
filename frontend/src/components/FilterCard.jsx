import React, { useEffect, useState } from 'react'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { Label } from './ui/label'
import { Button } from './ui/button'
import { useDispatch } from 'react-redux'
import { setSearchedQuery } from '@/redux/jobSlice'
import { X, Filter } from 'lucide-react'
import { motion } from 'framer-motion'

const filterData = [
    {
        filterType: "Location",
        array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai", "Chennai", "Kolkata", "Remote"]
    },
    {
        filterType: "Job Type",
        array: ["Full-time", "Part-time", "Contract", "Internship", "Freelance"]
    },
    {
        filterType: "Experience Level",
        array: ["Entry Level (0-2 years)", "Mid Level (3-5 years)", "Senior Level (6+ years)"]
    },
    {
        filterType: "Salary Range",
        array: ["0-3 LPA", "3-6 LPA", "6-10 LPA", "10-15 LPA", "15+ LPA"]
    },
    {
        filterType: "Industry",
        array: ["Technology", "Finance", "Healthcare", "Education", "E-commerce", "Manufacturing"]
    }
]

const FilterCard = () => {
    const [selectedFilters, setSelectedFilters] = useState({});
    const [isExpanded, setIsExpanded] = useState(false);
    const dispatch = useDispatch();

    const changeHandler = (filterType, value) => {
        setSelectedFilters(prev => ({
            ...prev,
            [filterType]: value
        }));
    }

    const clearFilters = () => {
        setSelectedFilters({});
        dispatch(setSearchedQuery(''));
    }

    const applyFilters = () => {
        const filterString = Object.entries(selectedFilters)
            .filter(([_, value]) => value)
            .map(([key, value]) => `${key}: ${value}`)
            .join(', ');
        
        dispatch(setSearchedQuery(filterString));
    }

    useEffect(() => {
        applyFilters();
    }, [selectedFilters]);

    const activeFiltersCount = Object.values(selectedFilters).filter(Boolean).length;

    return (
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className='w-full bg-white/95 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-gray-200/50'
        >
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                    <Filter className="h-5 w-5 text-[#6366f1]" />
                    <h1 className='font-bold text-xl text-gray-800'>Filter Jobs</h1>
                </div>
                {activeFiltersCount > 0 && (
                    <div className="flex items-center gap-2">
                        <span className="bg-[#6366f1] text-white text-xs px-2 py-1 rounded-full">
                            {activeFiltersCount}
                        </span>
                        <Button
                            onClick={clearFilters}
                            variant="ghost"
                            size="sm"
                            className="text-gray-500 hover:text-red-500"
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                )}
            </div>

            <div className="space-y-6">
                {filterData.map((data, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                        <h2 className='font-semibold text-lg text-gray-700 mb-3 flex items-center gap-2'>
                            <div className="w-2 h-2 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-full"></div>
                            {data.filterType}
                        </h2>
                        <RadioGroup 
                            value={selectedFilters[data.filterType] || ''} 
                            onValueChange={(value) => changeHandler(data.filterType, value)}
                        >
                            <div className="space-y-2">
                                {data.array.map((item, idx) => {
                                    const itemId = `${data.filterType}-${idx}`;
                                    return (
                                        <motion.div 
                                            key={idx}
                                            whileHover={{ x: 5 }}
                                            className='flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors duration-200'
                                        >
                                            <RadioGroupItem 
                                                value={item} 
                                                id={itemId}
                                                className="border-[#6366f1] text-[#6366f1]"
                                            />
                                            <Label 
                                                htmlFor={itemId}
                                                className="text-gray-700 cursor-pointer hover:text-[#6366f1] transition-colors duration-200"
                                            >
                                                {item}
                                            </Label>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </RadioGroup>
                        {index < filterData.length - 1 && (
                            <hr className="mt-4 border-gray-200" />
                        )}
                    </motion.div>
                ))}
            </div>

            {activeFiltersCount > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="mt-6 pt-4 border-t border-gray-200"
                >
                    <div className="text-sm text-gray-600 mb-3">
                        Active filters: {activeFiltersCount}
                    </div>
                    <Button
                        onClick={clearFilters}
                        variant="outline"
                        className="w-full border-[#6366f1]/30 text-[#6366f1] hover:bg-[#6366f1] hover:text-white transition-all duration-300"
                    >
                        Clear All Filters
                    </Button>
                </motion.div>
            )}
        </motion.div>
    )
}

export default FilterCard