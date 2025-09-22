import React, { useState } from 'react'
import { Button } from './ui/button'
import { Search } from 'lucide-react'
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
    const [query, setQuery] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const searchJobHandler = () => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <div className='text-center relative overflow-hidden bg-gradient-to-br from-[#6366f1]/40 via-[#8b5cf6]/35 to-[#ec4899]/40'>
            {/* Enhanced animated background elements */}
            <div className='absolute inset-0'>
                <div className='absolute top-0 left-1/4 w-96 h-96 bg-[#6366f1]/20 rounded-full blur-3xl animate-pulse'></div>
                <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-[#8b5cf6]/20 rounded-full blur-3xl animate-pulse delay-1000'></div>
                <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#ec4899]/15 rounded-full blur-3xl animate-pulse delay-500'></div>
            </div>

            {/* Floating vibrant shapes */}
            <div className='absolute inset-0 overflow-hidden'>
                <div className='absolute top-20 left-10 w-6 h-6 bg-[#6366f1] rounded-full animate-float opacity-80'></div>
                <div className='absolute top-40 right-20 w-8 h-8 bg-[#8b5cf6] rounded-full animate-float delay-300 opacity-70'></div>
                <div className='absolute bottom-32 left-20 w-5 h-5 bg-[#ec4899] rounded-full animate-float delay-700 opacity-75'></div>
                <div className='absolute bottom-20 right-10 w-7 h-7 bg-[#10b981] rounded-full animate-float delay-1000 opacity-60'></div>
                <div className='absolute top-60 left-1/3 w-4 h-4 bg-[#f59e0b] rounded-full animate-float delay-500 opacity-65'></div>
            </div>

            <div className='flex flex-col gap-6 my-16 relative z-10'>
                <div className='inline-flex items-center justify-center'>
                    <span className='px-8 py-4 rounded-full bg-gradient-to-r from-[#6366f1]/20 to-[#8b5cf6]/20 border border-[#6366f1]/30 text-[#6366f1] font-bold text-lg tracking-wide animate-fade-in backdrop-blur-sm'>
                        🚀 Welcome to Launchpad - Your Career Launch Platform
                    </span>
                </div>

                <h1 className='text-6xl md:text-7xl font-bold leading-tight animate-slide-up'>
                    Discover, Apply & <br />
                    <span className='bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent'>
                        Launch Your Career
                    </span>
                </h1>

                <p className='text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed animate-fade-in delay-300 font-medium'>
                    Join thousands of professionals who have transformed their careers through our AI-powered platform.
                    Find opportunities that match your skills and accelerate your professional journey.
                </p>

                <div className='flex w-full max-w-2xl shadow-2xl border border-[#6366f1]/20 pl-6 rounded-2xl items-center gap-4 mx-auto bg-white/90 backdrop-blur-md hover:shadow-3xl transition-all duration-500 hover:border-[#6366f1]/40'>
                    <input
                        type="text"
                        placeholder='Search for your dream role...'
                        onChange={(e) => setQuery(e.target.value)}
                        className='outline-none border-none w-full py-4 text-lg bg-transparent placeholder-gray-500 focus:placeholder-gray-400 transition-colors'
                        aria-label="Search for jobs"
                        role="searchbox"
                    />
                    <Button
                        onClick={searchJobHandler}
                        className="rounded-xl bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#8b5cf6] hover:to-[#ec4899] text-white font-bold px-8 py-4 mr-2 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                        aria-label="Search jobs"
                    >
                        <Search className='h-5 w-5 mr-2' />
                        Search Jobs
                    </Button>
                </div>

                {/* Enhanced stats section */}
                <div className='flex justify-center gap-8 mt-8 animate-fade-in delay-500'>
                    <div className='text-center bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300'>
                        <div className='text-3xl font-bold text-[#6366f1]'>10K+</div>
                        <div className='text-gray-700 font-semibold'>Active Jobs</div>
                    </div>
                    <div className='text-center bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300'>
                        <div className='text-3xl font-bold text-[#8b5cf6]'>50K+</div>
                        <div className='text-gray-700 font-semibold'>Success Stories</div>
                    </div>
                    <div className='text-center bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300'>
                        <div className='text-3xl font-bold text-[#ec4899]'>500+</div>
                        <div className='text-gray-700 font-semibold'>Partner Companies</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeroSection
