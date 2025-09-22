import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    return (
        <div className='bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] text-white relative overflow-hidden'>
            {/* Enhanced animated background */}
            <div className='absolute inset-0'>
                <div className='absolute top-0 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse'></div>
                <div className='absolute bottom-0 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse delay-1000'></div>
                <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-white/5 rounded-full blur-3xl animate-pulse delay-500'></div>
            </div>

            {/* Floating elements */}
            <div className='absolute inset-0 overflow-hidden'>
                <div className='absolute top-20 left-10 w-4 h-4 bg-white/20 rounded-full animate-float opacity-80'></div>
                <div className='absolute top-40 right-20 w-6 h-6 bg-white/15 rounded-full animate-float delay-300 opacity-70'></div>
                <div className='absolute bottom-32 left-20 w-5 h-5 bg-white/20 rounded-full animate-float delay-700 opacity-75'></div>
                <div className='absolute bottom-20 right-10 w-7 h-7 bg-white/15 rounded-full animate-float delay-1000 opacity-60'></div>
                <div className='absolute top-60 left-1/3 w-3 h-3 bg-white/25 rounded-full animate-float delay-500 opacity-65'></div>
            </div>

            <div className='relative z-10'>
                <div className='max-w-7xl mx-auto px-4 py-16'>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
                        {/* Brand Section */}
                        <div className='lg:col-span-1'>
                            <div className='flex items-center gap-3 mb-6'>
                                <h1 className="text-3xl font-bold">
                                    <span className="bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                                        Launchpad
                                    </span>
                                </h1>
                                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                            </div>
                            <p className='text-white/90 mb-6 leading-relaxed'>
                                Your gateway to career success. Join thousands of professionals who have transformed their careers through our AI-powered platform.
                            </p>

                            {/* Enhanced Stats */}
                            <div className='grid grid-cols-3 gap-4'>
                                <div className='text-center bg-white/10 backdrop-blur-sm rounded-xl p-3 hover:bg-white/15 transition-all duration-300'>
                                    <div className='text-2xl font-bold text-white'>10K+</div>
                                    <div className='text-white/80 text-sm font-medium'>Active Jobs</div>
                                </div>
                                <div className='text-center bg-white/10 backdrop-blur-sm rounded-xl p-3 hover:bg-white/15 transition-all duration-300'>
                                    <div className='text-2xl font-bold text-white'>50K+</div>
                                    <div className='text-white/80 text-sm font-medium'>Success Stories</div>
                                </div>
                                <div className='text-center bg-white/10 backdrop-blur-sm rounded-xl p-3 hover:bg-white/15 transition-all duration-300'>
                                    <div className='text-2xl font-bold text-white'>500+</div>
                                    <div className='text-white/80 text-sm font-medium'>Companies</div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h3 className='text-xl font-bold mb-6 text-white'>Quick Links</h3>
                            <ul className='space-y-3'>
                                <li>
                                    <Link to="/" className='text-white/90 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block'>
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/jobs" className='text-white/90 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block'>
                                        Find Jobs
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/browse" className='text-white/90 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block'>
                                        Browse Companies
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/profile" className='text-white/90 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block'>
                                        My Profile
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* For Employers */}
                        <div>
                            <h3 className='text-xl font-bold mb-6 text-white'>For Employers</h3>
                            <ul className='space-y-3'>
                                <li>
                                    <Link to="/admin/companies" className='text-white/90 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block'>
                                        Post Jobs
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/admin/jobs" className='text-white/90 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block'>
                                        Manage Jobs
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/admin/companies" className='text-white/90 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block'>
                                        Find Candidates
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/admin/companies" className='text-white/90 hover:text-white transition-colors duration-300 hover:translate-x-1 inline-block'>
                                        Company Profile
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Contact & Social */}
                        <div>
                            <h3 className='text-xl font-bold mb-6 text-white'>Connect With Us</h3>
                            <div className='flex gap-4 mb-6'>
                                <a href="#" className='w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110'>
                                    <span className='text-white font-bold'>f</span>
                                </a>
                                <a href="#" className='w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110'>
                                    <span className='text-white font-bold'>t</span>
                                </a>
                                <a href="#" className='w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110'>
                                    <span className='text-white font-bold'>in</span>
                                </a>
                                <a href="#" className='w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110'>
                                    <span className='text-white font-bold'>y</span>
                                </a>
                            </div>
                            <div className='text-white/90'>
                                <p className='mb-2'>
                                    <span className='font-semibold'>Email:</span> hello@launchpad.com
                                </p>
                                <p className='mb-2'>
                                    <span className='font-semibold'>Phone:</span> +1 (555) 123-4567
                                </p>
                                <p>
                                    <span className='font-semibold'>Address:</span> 123 Career St, Success City
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Section */}
                    <div className='border-t border-white/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center'>
                        <div className='text-white/90 mb-4 md:mb-0'>
                            <p>&copy; 2024 Launchpad. All rights reserved. Built for career success.</p>
                        </div>
                        <div className='flex gap-6 text-white/90'>
                            <Link to="/privacy" className='hover:text-white transition-colors duration-300'>
                                Privacy Policy
                            </Link>
                            <Link to="/terms" className='hover:text-white transition-colors duration-300'>
                                Terms of Service
                            </Link>
                            <Link to="/contact" className='hover:text-white transition-colors duration-300'>
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer
