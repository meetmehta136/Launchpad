import React from 'react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Button } from './ui/button';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';
import { motion } from 'framer-motion';
import { Code, Database, Palette, Layers, Cpu, Shield, Zap, Target } from 'lucide-react';

const categories = [
    { name: "Frontend Developer", icon: <Code className="h-5 w-5" />, color: "from-blue-500 to-purple-600" },
    { name: "Backend Developer", icon: <Database className="h-5 w-5" />, color: "from-green-500 to-blue-600" },
    { name: "Data Science", icon: <Cpu className="h-5 w-5" />, color: "from-purple-500 to-pink-600" },
    { name: "Graphic Designer", icon: <Palette className="h-5 w-5" />, color: "from-pink-500 to-red-600" },
    { name: "FullStack Developer", icon: <Layers className="h-5 w-5" />, color: "from-indigo-500 to-purple-600" },
    { name: "DevOps Engineer", icon: <Shield className="h-5 w-5" />, color: "from-orange-500 to-red-600" },
    { name: "Mobile Developer", icon: <Zap className="h-5 w-5" />, color: "from-yellow-500 to-orange-600" },
    { name: "Product Manager", icon: <Target className="h-5 w-5" />, color: "from-teal-500 to-green-600" }
]

const CategoryCarousel = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const searchJobHandler = (query) => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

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
                        Explore by{' '}
                        <span className="bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">
                            Category
                        </span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Find opportunities in your field of expertise
                    </p>
                </motion.div>

                <Carousel className="w-full max-w-6xl mx-auto">
                    <CarouselContent>
                        {categories.map((category, index) => (
                            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -5 }}
                                >
                                    <Button 
                                        onClick={() => searchJobHandler(category.name)} 
                                        variant="outline" 
                                        className="w-full h-24 rounded-2xl border-2 border-gray-200 hover:border-[#6366f1]/40 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300 group"
                                    >
                                        <div className="flex flex-col items-center gap-2">
                                            <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color} text-white group-hover:scale-110 transition-transform duration-300`}>
                                                {category.icon}
                                            </div>
                                            <span className="text-sm font-semibold text-gray-700 group-hover:text-[#6366f1] transition-colors duration-300">
                                                {category.name}
                                            </span>
                                        </div>
                                    </Button>
                                </motion.div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="bg-white/80 backdrop-blur-sm border-[#6366f1]/20 hover:border-[#6366f1]/40" />
                    <CarouselNext className="bg-white/80 backdrop-blur-sm border-[#6366f1]/20 hover:border-[#6366f1]/40" />
                </Carousel>
            </div>
        </section>
    )
}

export default CategoryCarousel