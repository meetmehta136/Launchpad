import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const TestimonialsSection = () => {
    const testimonials = [
        {
            name: "Sarah Johnson",
            role: "Software Engineer at Google",
            image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
            content: "Launchpad helped me land my dream job at Google! The AI matching system was incredibly accurate and the application process was seamless.",
            rating: 5
        },
        {
            name: "Michael Chen",
            role: "Product Manager at Microsoft",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
            content: "The skill matching feature helped me identify exactly what I needed to learn. Within 3 months, I got promoted to Product Manager!",
            rating: 5
        },
        {
            name: "Emily Rodriguez",
            role: "UX Designer at Airbnb",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
            content: "I love how Launchpad connects you with companies that truly value your skills. The interview preparation resources were game-changing.",
            rating: 5
        },
        {
            name: "David Kim",
            role: "Data Scientist at Netflix",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
            content: "The analytics dashboard helped me understand my career trajectory. I could see exactly where I was heading and make adjustments.",
            rating: 5
        },
        {
            name: "Lisa Wang",
            role: "Marketing Director at Spotify",
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
            content: "Launchpad's company insights helped me choose the right role. The culture fit analysis was spot-on!",
            rating: 5
        },
        {
            name: "James Wilson",
            role: "DevOps Engineer at Amazon",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
            content: "The resume optimization tool increased my interview calls by 300%. The AI suggestions were incredibly helpful!",
            rating: 5
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-[#6366f1]/5 via-[#8b5cf6]/5 to-[#ec4899]/5">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Success Stories from{' '}
                        <span className="bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">
                            Our Community
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Join thousands of professionals who have transformed their careers with Launchpad.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200/50 relative"
                        >
                            <Quote className="absolute top-4 right-4 h-8 w-8 text-[#6366f1]/20" />
                            
                            <div className="flex items-center mb-6">
                                <img
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    className="w-12 h-12 rounded-full object-cover mr-4 ring-2 ring-[#6366f1]/20"
                                />
                                <div>
                                    <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                                </div>
                            </div>

                            <div className="flex mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                                ))}
                            </div>

                            <p className="text-gray-700 leading-relaxed italic">
                                "{testimonial.content}"
                            </p>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mt-16"
                >
                    <div className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-2xl p-8 text-white">
                        <h3 className="text-2xl font-bold mb-4">Ready to Start Your Success Story?</h3>
                        <p className="text-lg mb-6 opacity-90">
                            Join our community of successful professionals and launch your career today.
                        </p>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-white text-[#6366f1] px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors duration-300"
                        >
                            Get Started Now
                        </motion.button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
