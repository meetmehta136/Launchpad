import React from 'react';
import { motion } from 'framer-motion';
import { Search, Users, TrendingUp, Shield, Zap, Target } from 'lucide-react';

const FeaturesSection = () => {
    const features = [
        {
            icon: <Search className="h-8 w-8" />,
            title: "AI-Powered Job Matching",
            description: "Our advanced AI algorithm matches you with the perfect job opportunities based on your skills, experience, and career goals.",
            color: "from-blue-500 to-purple-600"
        },
        {
            icon: <Users className="h-8 w-8" />,
            title: "Top Company Network",
            description: "Access exclusive opportunities from Fortune 500 companies and innovative startups across various industries.",
            color: "from-purple-500 to-pink-600"
        },
        {
            icon: <TrendingUp className="h-8 w-8" />,
            title: "Career Growth Analytics",
            description: "Track your career progress with detailed analytics and insights to make informed career decisions.",
            color: "from-pink-500 to-red-600"
        },
        {
            icon: <Shield className="h-8 w-8" />,
            title: "Secure & Private",
            description: "Your data is protected with enterprise-grade security. Control your privacy settings and data sharing preferences.",
            color: "from-green-500 to-blue-600"
        },
        {
            icon: <Zap className="h-8 w-8" />,
            title: "Instant Applications",
            description: "Apply to multiple jobs with one click using our smart application system and resume optimization tools.",
            color: "from-yellow-500 to-orange-600"
        },
        {
            icon: <Target className="h-8 w-8" />,
            title: "Skill Development",
            description: "Identify skill gaps and get personalized recommendations for courses and certifications to boost your profile.",
            color: "from-indigo-500 to-purple-600"
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        Why Choose{' '}
                        <span className="bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">
                            Launchpad?
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        We combine cutting-edge technology with human expertise to create the most effective job search experience.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200/50"
                        >
                            <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${feature.color} text-white mb-6 shadow-lg`}>
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4">
                                {feature.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
