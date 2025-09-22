import React from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';
import { Avatar, AvatarImage } from '../ui/avatar';
import { LogOut, User2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/constant';
import { setUser } from '@/redux/authSlice';
import { toast } from 'sonner';

const Navbar = () => {
    const { user } = useSelector((store) => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
            if (res.data.success) {
                dispatch(setUser(null));
                navigate('/');
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    };

    return (
        <div className="bg-white/95 backdrop-blur-md border-b border-[#6366f1]/20 sticky top-0 z-50 shadow-lg">
            <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4">
                <div className="flex items-center gap-3">
                    <h1 className="text-2xl font-bold">
                        <span className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent">
                            Launchpad
                        </span>
                    </h1>
                    <div className="w-2 h-2 bg-[#ec4899] rounded-full animate-pulse"></div>
                </div>

                <div className="flex items-center gap-8">
                    <ul className="flex font-medium items-center gap-6">
                        {user && user.role === 'recruiter' ? (
                            <>
                                <li>
                                    <Link
                                        to="/admin/companies"
                                        className="text-gray-700 hover:text-[#6366f1] transition-colors duration-300 font-semibold"
                                    >
                                        Companies
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/admin/jobs"
                                        className="text-gray-700 hover:text-[#6366f1] transition-colors duration-300 font-semibold"
                                    >
                                        Jobs
                                    </Link>
                                </li>
                            </>
                        ) : (
                            <>
                                <li>
                                    <Link
                                        to="/"
                                        className="text-gray-700 hover:text-[#6366f1] transition-colors duration-300 font-semibold"
                                    >
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/jobs"
                                        className="text-gray-700 hover:text-[#6366f1] transition-colors duration-300 font-semibold"
                                    >
                                        Jobs
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/browse"
                                        className="text-gray-700 hover:text-[#6366f1] transition-colors duration-300 font-semibold"
                                    >
                                        Browse
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/placement-prediction"
                                        className="text-gray-700 hover:text-[#6366f1] transition-colors duration-300 font-semibold"
                                    >
                                        AI Prediction
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>

                    {!user ? (
                        <div className="flex items-center gap-3">
                            <Link to="/login">
                                <Button
                                    variant="outline"
                                    className="border-[#6366f1]/30 text-[#6366f1] hover:bg-[#6366f1] hover:text-white transition-all duration-300"
                                >
                                    Login
                                </Button>
                            </Link>
                            <Link to="/signup">
                                <Button className="bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#8b5cf6] hover:to-[#ec4899] text-white transition-all duration-300 transform hover:scale-105">
                                    Signup
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <Popover>
                            <PopoverTrigger asChild>
                                <Avatar className="cursor-pointer ring-2 ring-[#6366f1]/20 hover:ring-[#6366f1]/40 transition-all duration-300">
                                    <AvatarImage src={user?.profile?.profilePhoto} alt="@user" />
                                </Avatar>
                            </PopoverTrigger>
                            <PopoverContent className="w-80 bg-white/95 backdrop-blur-md border-[#6366f1]/20">
                                <div>
                                    <div className="flex gap-3 space-y-2">
                                        <Avatar className="cursor-pointer ring-2 ring-[#6366f1]/20">
                                            <AvatarImage src={user?.profile?.profilePhoto} alt="@user" />
                                        </Avatar>
                                        <div>
                                            <h4 className="font-semibold text-gray-800">{user?.fullname}</h4>
                                            <p className="text-sm text-gray-600">{user?.profile?.bio}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col my-3 text-gray-700">
                                        {user && user.role === 'student' && (
                                            <div className="flex w-fit items-center gap-2 cursor-pointer">
                                                <User2 className="w-4 h-4" />
                                                <Button variant="link" className="text-[#6366f1] hover:text-[#8b5cf6] p-0 h-auto font-semibold">
                                                    <Link to="/profile">View Profile</Link>
                                                </Button>
                                            </div>
                                        )}
                                        <div className="flex w-fit items-center gap-2 cursor-pointer">
                                            <LogOut className="w-4 h-4" />
                                            <Button
                                                onClick={logoutHandler}
                                                variant="link"
                                                className="text-[#6366f1] hover:text-[#8b5cf6] p-0 h-auto font-semibold"
                                            >
                                                Logout
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </PopoverContent>
                        </Popover>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Navbar;
