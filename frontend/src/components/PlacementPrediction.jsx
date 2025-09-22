import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { Brain, TrendingUp, AlertCircle, CheckCircle, Target } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';
import { JOB_API_END_POINT } from '@/utils/constant';

const PlacementPrediction = () => {
    const [formData, setFormData] = useState({
        age: '',
        gender: '',
        stream: '',
        internships: '',
        cgpa: '',
        history_of_backlogs: ''
    });
    const [loading, setLoading] = useState(false);
    const [prediction, setPrediction] = useState(null);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validation
        if (!formData.age || !formData.gender || !formData.stream || 
            !formData.internships || !formData.cgpa || !formData.history_of_backlogs) {
            toast.error("Please fill in all fields");
            return;
        }

        if (formData.age < 18 || formData.age > 30) {
            toast.error("Age must be between 18 and 30");
            return;
        }

        if (formData.cgpa < 0 || formData.cgpa > 10) {
            toast.error("CGPA must be between 0 and 10");
            return;
        }

        try {
            setLoading(true);
            const response = await axios.post(`${JOB_API_END_POINT}/predict-placement`, formData, {
                headers: {
                    'Content-Type': 'application/json'
                },
                withCredentials: true
            });

            if (response.data.success) {
                setPrediction(response.data.data);
                toast.success("Placement prediction generated successfully!");
            } else {
                toast.error(response.data.message || "Prediction failed");
            }
        } catch (error) {
            console.error("Prediction Error:", error);
            toast.error("Failed to generate prediction. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const getScoreColor = (score) => {
        if (score >= 80) return "text-green-600";
        if (score >= 60) return "text-yellow-600";
        return "text-red-600";
    };

    const getScoreBadgeColor = (score) => {
        if (score >= 80) return "bg-green-100 text-green-800";
        if (score >= 60) return "bg-yellow-100 text-yellow-800";
        return "bg-red-100 text-red-800";
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#6366f1]/10 via-[#8b5cf6]/10 to-[#ec4899]/10 py-8">
            <div className="max-w-4xl mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-8"
                >
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        AI-Powered{' '}
                        <span className="bg-gradient-to-r from-[#6366f1] via-[#8b5cf6] to-[#ec4899] bg-clip-text text-transparent">
                            Placement Prediction
                        </span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Get personalized placement predictions based on your academic profile and experience
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Prediction Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <Card className="bg-white/95 backdrop-blur-sm border border-[#6366f1]/20 shadow-xl">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Brain className="h-6 w-6 text-[#6366f1]" />
                                    Student Profile
                                </CardTitle>
                                <CardDescription>
                                    Enter your academic details for accurate placement prediction
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="age" className="text-gray-700 font-semibold">
                                                Age
                                            </Label>
                                            <Input
                                                id="age"
                                                type="number"
                                                min="18"
                                                max="30"
                                                value={formData.age}
                                                onChange={(e) => handleInputChange('age', e.target.value)}
                                                className="mt-1 focus:ring-2 focus:ring-[#6366f1]"
                                                placeholder="e.g., 22"
                                            />
                                        </div>
                                        <div>
                                            <Label htmlFor="gender" className="text-gray-700 font-semibold">
                                                Gender
                                            </Label>
                                            <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                                                <SelectTrigger className="mt-1 focus:ring-2 focus:ring-[#6366f1]">
                                                    <SelectValue placeholder="Select gender" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="male">Male</SelectItem>
                                                    <SelectItem value="female">Female</SelectItem>
                                                    <SelectItem value="other">Other</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>

                                    <div>
                                        <Label htmlFor="stream" className="text-gray-700 font-semibold">
                                            Stream/Branch
                                        </Label>
                                        <Select value={formData.stream} onValueChange={(value) => handleInputChange('stream', value)}>
                                            <SelectTrigger className="mt-1 focus:ring-2 focus:ring-[#6366f1]">
                                                <SelectValue placeholder="Select your stream" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="computer science">Computer Science</SelectItem>
                                                <SelectItem value="information technology">Information Technology</SelectItem>
                                                <SelectItem value="electronics and communication">Electronics & Communication</SelectItem>
                                                <SelectItem value="electrical">Electrical</SelectItem>
                                                <SelectItem value="mechanical">Mechanical</SelectItem>
                                                <SelectItem value="civil">Civil</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="internships" className="text-gray-700 font-semibold">
                                                Internships (0-5)
                                            </Label>
                                            <Input
                                                id="internships"
                                                type="number"
                                                min="0"
                                                max="5"
                                                value={formData.internships}
                                                onChange={(e) => handleInputChange('internships', e.target.value)}
                                                className="mt-1 focus:ring-2 focus:ring-[#6366f1]"
                                                placeholder="e.g., 2"
                                            />
                                        </div>
                                        <div>
                                            <Label htmlFor="cgpa" className="text-gray-700 font-semibold">
                                                CGPA (0-10)
                                            </Label>
                                            <Input
                                                id="cgpa"
                                                type="number"
                                                min="0"
                                                max="10"
                                                step="0.01"
                                                value={formData.cgpa}
                                                onChange={(e) => handleInputChange('cgpa', e.target.value)}
                                                className="mt-1 focus:ring-2 focus:ring-[#6366f1]"
                                                placeholder="e.g., 8.5"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <Label htmlFor="backlogs" className="text-gray-700 font-semibold">
                                            History of Backlogs (0-5)
                                        </Label>
                                        <Input
                                            id="backlogs"
                                            type="number"
                                            min="0"
                                            max="5"
                                            value={formData.history_of_backlogs}
                                            onChange={(e) => handleInputChange('history_of_backlogs', e.target.value)}
                                            className="mt-1 focus:ring-2 focus:ring-[#6366f1]"
                                            placeholder="e.g., 0"
                                        />
                                    </div>

                                    <Button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#8b5cf6] hover:to-[#ec4899] text-white py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105"
                                    >
                                        {loading ? (
                                            <>
                                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                                Predicting...
                                            </>
                                        ) : (
                                            <>
                                                <Target className="mr-2 h-5 w-5" />
                                                Predict Placement
                                            </>
                                        )}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Prediction Results */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        {prediction ? (
                            <Card className="bg-white/95 backdrop-blur-sm border border-[#6366f1]/20 shadow-xl">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <TrendingUp className="h-6 w-6 text-[#6366f1]" />
                                        Prediction Results
                                    </CardTitle>
                                    <CardDescription>
                                        Your personalized placement analysis
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    {/* Placement Score */}
                                    <div className="text-center">
                                        <div className="text-4xl font-bold mb-2">
                                            <span className={getScoreColor(prediction.placement_score)}>
                                                {prediction.placement_score}%
                                            </span>
                                        </div>
                                        <Badge className={getScoreBadgeColor(prediction.placement_score)}>
                                            {prediction.placement_score >= 80 ? 'High Probability' : 
                                             prediction.placement_score >= 60 ? 'Moderate Probability' : 'Low Probability'}
                                        </Badge>
                                        <Progress 
                                            value={prediction.placement_score} 
                                            className="mt-4 h-3"
                                        />
                                    </div>

                                    {/* Prediction Status */}
                                    <div className="flex items-center justify-center gap-2">
                                        {prediction.prediction === 1 ? (
                                            <>
                                                <CheckCircle className="h-5 w-5 text-green-600" />
                                                <span className="text-green-600 font-semibold">
                                                    Likely to be Placed
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <AlertCircle className="h-5 w-5 text-red-600" />
                                                <span className="text-red-600 font-semibold">
                                                    Needs Improvement
                                                </span>
                                            </>
                                        )}
                                    </div>

                                    {/* Probability Breakdown */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="text-center p-4 bg-red-50 rounded-lg">
                                            <div className="text-2xl font-bold text-red-600">
                                                {Math.round(prediction.probability.not_placed * 100)}%
                                            </div>
                                            <div className="text-sm text-red-600">Not Placed</div>
                                        </div>
                                        <div className="text-center p-4 bg-green-50 rounded-lg">
                                            <div className="text-2xl font-bold text-green-600">
                                                {Math.round(prediction.probability.placed * 100)}%
                                            </div>
                                            <div className="text-sm text-green-600">Placed</div>
                                        </div>
                                    </div>

                                    {/* Insights */}
                                    <div>
                                        <h3 className="font-semibold text-gray-800 mb-3">Insights & Recommendations</h3>
                                        <div className="space-y-2">
                                            {prediction.insights.map((insight, index) => (
                                                <motion.div
                                                    key={index}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                                    className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg"
                                                >
                                                    <div className="w-2 h-2 bg-[#6366f1] rounded-full mt-2 flex-shrink-0"></div>
                                                    <span className="text-sm text-gray-700">{insight}</span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>

                                    {prediction.fallback && (
                                        <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                                            <div className="flex items-center gap-2 text-yellow-800">
                                                <AlertCircle className="h-4 w-4" />
                                                <span className="text-sm font-semibold">
                                                    Fallback Mode: ML service unavailable
                                                </span>
                                            </div>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ) : (
                            <Card className="bg-white/95 backdrop-blur-sm border border-[#6366f1]/20 shadow-xl">
                                <CardContent className="flex items-center justify-center h-96">
                                    <div className="text-center">
                                        <Brain className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                                        <h3 className="text-lg font-semibold text-gray-600 mb-2">
                                            Ready to Predict?
                                        </h3>
                                        <p className="text-gray-500">
                                            Fill in your details and get your placement prediction
                                        </p>
                                    </div>
                                </CardContent>
                            </Card>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default PlacementPrediction;
