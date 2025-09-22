import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { MessageCircle, Send, X, Minimize2, Maximize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AIChatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "👋 Hi! I'm your Launchpad AI assistant. I can help you with job applications, account management, and using the portal. How can I assist you today?",
            sender: 'bot',
            timestamp: new Date()
        }
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const chatRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Handle escape key to close chatbot
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape' && isOpen) {
                setIsOpen(false);
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen]);

    // Handle click outside to close chatbot
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (chatRef.current && !chatRef.current.contains(e.target) && isOpen) {
                // Don't close if clicking on the floating button
                const floatingButton = document.querySelector('[data-chatbot-button]');
                if (!floatingButton || !floatingButton.contains(e.target)) {
                    setIsOpen(false);
                }
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    const generateResponse = async (userMessage) => {
        setIsTyping(true);

        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=AIzaSyAka1wtYhSFllgVEPqAD8SnerLokJ6ZIdo`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: `You are an AI assistant for Launchpad, a job portal platform. You help users with:
                            - Job search and applications
                            - Account management
                            - Platform navigation
                            - Resume and profile optimization
                            - Interview preparation tips
                            - Company information

                            User question: ${userMessage}

                            Provide helpful, concise responses that guide users through using the Launchpad platform. Keep responses friendly and professional.`
                        }]
                    }]
                })
            });

            if (!response.ok) {
                throw new Error(`API request failed with status ${response.status}`);
            }

            const data = await response.json();

            if (data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts[0]) {
                return data.candidates[0].content.parts[0].text;
            } else {
                throw new Error('Invalid API response structure');
            }
        } catch (error) {
            console.error('Error calling Gemini API:', error);

            // Fallback responses based on user message
            const fallbackResponses = {
                'apply': "To apply for a job on Launchpad:\n\n1. Browse available jobs using the search feature\n2. Click on a job that interests you to view details\n3. Click the 'Apply Now' button\n4. Fill out your application with your resume and cover letter\n5. Submit your application\n\nWould you like me to guide you to the jobs page?",
                'profile': "To update your profile:\n\n1. Click on your profile picture in the top right\n2. Select 'View Profile' from the dropdown\n3. Click 'Edit Profile' to make changes\n4. Update your information, skills, and experience\n5. Save your changes\n\nYour profile helps employers find the right match for you!",
                'job': "You can search for jobs by:\n\n1. Using the search bar on the homepage\n2. Browsing jobs by category or location\n3. Using filters to narrow down results\n4. Looking at trending or recently posted jobs\n\nWhat type of job are you looking for?",
                'resume': "To optimize your resume:\n\n1. Keep it to 1-2 pages maximum\n2. Use clear, professional formatting\n3. Include relevant keywords from job descriptions\n4. Quantify your achievements with numbers\n5. Tailor it to each job application\n\nWould you like tips for a specific industry?",
                'interview': "Interview preparation tips:\n\n1. Research the company thoroughly\n2. Practice common interview questions\n3. Prepare questions to ask the interviewer\n4. Dress professionally and arrive early\n5. Follow up with a thank you note\n\nWhat type of role are you interviewing for?",
                'account': "For account management:\n\n1. You can update your profile anytime\n2. Change your password in settings\n3. Manage your job applications\n4. Update notification preferences\n5. Contact support if needed\n\nIs there something specific about your account you'd like help with?",
                'default': "I'm here to help you with:\n\n• Finding and applying for jobs\n• Updating your profile and resume\n• Account and settings management\n• Interview preparation\n• Company research\n• Platform navigation\n\nWhat would you like to know more about?"
            };

            const lowerMessage = userMessage.toLowerCase();
            if (lowerMessage.includes('apply')) {
                return fallbackResponses.apply;
            } else if (lowerMessage.includes('profile') || lowerMessage.includes('update')) {
                return fallbackResponses.profile;
            } else if (lowerMessage.includes('job') || lowerMessage.includes('search')) {
                return fallbackResponses.job;
            } else if (lowerMessage.includes('resume')) {
                return fallbackResponses.resume;
            } else if (lowerMessage.includes('interview')) {
                return fallbackResponses.interview;
            } else if (lowerMessage.includes('account')) {
                return fallbackResponses.account;
            } else {
                return fallbackResponses.default;
            }
        } finally {
            setIsTyping(false);
        }
    };

    const handleSendMessage = async () => {
        if (!inputMessage.trim()) return;

        const userMessage = {
            id: messages.length + 1,
            text: inputMessage,
            sender: 'user',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputMessage('');

        const response = await generateResponse(inputMessage);
        const botMessage = {
            id: messages.length + 2,
            text: response,
            sender: 'bot',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, botMessage]);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const quickQuestions = [
        "How do I apply for a job?",
        "How to update my profile?",
        "What jobs match my skills?",
        "How to prepare for interviews?"
    ];

    return (
        <>
            {/* Floating Chat Button */}
            <motion.div
                className="fixed bottom-6 right-6 z-50"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
                data-chatbot-button
            >
                <Button
                    onClick={() => setIsOpen(true)}
                    className="w-14 h-14 rounded-full bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#8b5cf6] hover:to-[#ec4899] shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110"
                >
                    <MessageCircle className="w-6 h-6 text-white" />
                </Button>

                {/* Notification dot */}
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
            </motion.div>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        ref={chatRef}
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className={`fixed bottom-24 right-6 w-96 h-[600px] bg-white/95 backdrop-blur-md border border-[#6366f1]/20 rounded-2xl shadow-2xl z-40 ${isMinimized ? 'h-16' : ''}`}
                    >
                        {/* Chat Header */}
                        <div className="flex items-center justify-between p-4 border-b border-[#6366f1]/20 bg-gradient-to-r from-[#6366f1]/10 to-[#8b5cf6]/10 rounded-t-2xl">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] rounded-full flex items-center justify-center">
                                    <span className="text-white font-bold text-lg">🤖</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">Launchpad Assistant</h3>
                                    <p className="text-xs text-gray-600 flex items-center gap-1">
                                        AI Support Chat
                                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setIsMinimized(!isMinimized)}
                                    className="hover:bg-[#6366f1]/10"
                                    title={isMinimized ? "Maximize" : "Minimize"}
                                >
                                    {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setIsOpen(false)}
                                    className="hover:bg-red-100 hover:text-red-600 text-red-500"
                                    title="Close Chat (Esc)"
                                >
                                    <X className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        {!isMinimized && (
                            <>
                                {/* Messages Container */}
                                <div className="flex-1 p-4 space-y-4 overflow-y-auto h-[420px] bg-gradient-to-b from-white/50 to-[#6366f1]/5">
                                    {messages.map((message) => (
                                        <motion.div
                                            key={message.id}
                                            initial={{ opacity: 0, x: message.sender === 'user' ? 20 : -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                        >
                                            <div
                                                className={`max-w-[80%] p-3 rounded-2xl ${
                                                    message.sender === 'user'
                                                        ? 'bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] text-white'
                                                        : 'bg-white border border-[#6366f1]/20 text-gray-800 shadow-sm'
                                                }`}
                                            >
                                                <p className="text-sm leading-relaxed">{message.text}</p>
                                                <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-white/70' : 'text-gray-500'}`}>
                                                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}

                                    {/* Typing Indicator */}
                                    {isTyping && (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="flex justify-start"
                                        >
                                            <div className="bg-white border border-[#6366f1]/20 p-3 rounded-2xl shadow-sm">
                                                <div className="flex space-x-1">
                                                    <div className="w-2 h-2 bg-[#6366f1] rounded-full animate-bounce"></div>
                                                    <div className="w-2 h-2 bg-[#8b5cf6] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                                    <div className="w-2 h-2 bg-[#ec4899] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Quick Questions */}
                                <div className="px-4 pb-2">
                                    <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {quickQuestions.map((question, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setInputMessage(question)}
                                                className="text-xs bg-[#6366f1]/10 text-[#6366f1] px-2 py-1 rounded-full hover:bg-[#6366f1]/20 transition-colors"
                                            >
                                                {question}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Input Area */}
                                <div className="p-4 border-t border-[#6366f1]/20 bg-white/50">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={inputMessage}
                                            onChange={(e) => setInputMessage(e.target.value)}
                                            onKeyPress={handleKeyPress}
                                            placeholder="Ask me anything about Launchpad..."
                                            className="flex-1 px-3 py-2 border border-[#6366f1]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#6366f1] focus:border-transparent bg-white/80"
                                        />
                                        <Button
                                            onClick={handleSendMessage}
                                            disabled={!inputMessage.trim() || isTyping}
                                            className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#8b5cf6] hover:to-[#ec4899] text-white px-4 py-2 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                                        >
                                            <Send className="w-4 h-4" />
                                        </Button>
                                    </div>
                                    <p className="text-xs text-gray-500 mt-2 text-center">
                                        Press <kbd className="px-1 py-0.5 bg-gray-200 rounded text-xs">Esc</kbd> to close
                                    </p>
                                </div>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default AIChatbot;
