import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });

  const { loading, user } = useSelector((store) => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      dispatch(setLoading(true));
      const res = await axios.post(
        `${USER_API_END_POINT}/login`,
        input,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Login failed");
    } finally {
      dispatch(setLoading(false));
    }
  };

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#6366f1]/25 via-[#8b5cf6]/20 to-[#ec4899]/25 relative overflow-hidden">
      {/* Enhanced background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#6366f1]/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#8b5cf6]/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#ec4899]/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <Navbar />
      <div className="flex items-center justify-center max-w-7xl mx-auto px-4 relative z-10">
        <div className="w-full max-w-md my-10">
          <form
            onSubmit={submitHandler}
            className="bg-white/95 backdrop-blur-md border border-[#6366f1]/20 rounded-2xl p-8 shadow-2xl hover:shadow-3xl transition-all duration-500"
          >
            <div className="text-center mb-8">
              <h1 className="font-bold text-3xl bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] bg-clip-text text-transparent mb-2">
                Welcome Back
              </h1>
              <p className="text-gray-700 font-medium">Sign in to continue your career journey</p>
            </div>

            <div className="my-6">
              <Label className="text-gray-800 font-semibold">Email Address</Label>
              <Input
                type="email"
                value={input.email}
                name="email"
                onChange={changeEventHandler}
                placeholder="Enter your email"
                className="mt-2 border-[#6366f1]/30 focus:border-[#6366f1] focus:ring-[#6366f1] transition-all duration-300 bg-white/80"
              />
            </div>

            <div className="my-6">
              <Label className="text-gray-800 font-semibold">Password</Label>
              <Input
                type="password"
                value={input.password}
                name="password"
                onChange={changeEventHandler}
                placeholder="Enter your password"
                className="mt-2 border-[#6366f1]/30 focus:border-[#6366f1] focus:ring-[#6366f1] transition-all duration-300 bg-white/80"
              />
            </div>

            <div className="my-6">
              <Label className="text-gray-800 font-semibold mb-3 block">I am a:</Label>
              <RadioGroup className="flex items-center gap-6">
                <div className="flex items-center space-x-3">
                  <Input
                    type="radio"
                    name="role"
                    value="student"
                    checked={input.role === "student"}
                    onChange={changeEventHandler}
                    className="cursor-pointer text-[#6366f1] focus:ring-[#6366f1] border-[#6366f1]/30"
                  />
                  <Label htmlFor="r1" className="cursor-pointer font-medium">Job Seeker</Label>
                </div>
                <div className="flex items-center space-x-3">
                  <Input
                    type="radio"
                    name="role"
                    value="recruiter"
                    checked={input.role === "recruiter"}
                    onChange={changeEventHandler}
                    className="cursor-pointer text-[#6366f1] focus:ring-[#6366f1] border-[#6366f1]/30"
                  />
                  <Label htmlFor="r2" className="cursor-pointer font-medium">Recruiter</Label>
                </div>
              </RadioGroup>
            </div>

            {loading ? (
              <Button className="w-full my-6 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#8b5cf6] hover:to-[#ec4899] text-white font-bold py-3 transition-all duration-300">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing you in...
              </Button>
            ) : (
              <Button
                type="submit"
                className="w-full my-6 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#8b5cf6] hover:to-[#ec4899] text-white font-bold py-3 transition-all duration-300 transform hover:scale-105"
              >
                Sign In
              </Button>
            )}

            <div className="text-center mt-6">
              <span className="text-gray-700">
                New to Launchpad?{" "}
                <Link to="/signup" className="text-[#6366f1] hover:text-[#8b5cf6] font-bold transition-colors">
                  Create Account
                </Link>
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
