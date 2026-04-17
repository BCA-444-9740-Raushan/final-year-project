"use client";
import {
  ArrowLeft,
  EyeIcon,
  EyeOff,
  Leaf,
  Loader2,
  Lock,
  LogIn,
  Mail,
  User,
} from "lucide-react";
import React, { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import googleImage from "@/assets/google.png";
import axios from "axios";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

type propType = {
  previousStep: (s: number) => void;
};

function RegisterForm({ previousStep }: propType) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔥 NEW: error state
  const [errors, setErrors] = useState<any>({});

  const router = useRouter();

  // 🔥 Validation function
  const validateForm = () => {
    const newErrors: any = {};

    if (!name || name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      newErrors.email = "Enter valid email (example@gmail.com)";
    }

    if (!password || password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);

    // ❌ Stop if frontend error
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);

    try {
      const result = await axios.post("/api/auth/register", {
        name,
        email,
        password,
      });

      router.push("/login");
    } catch (error: any) {
      // 🔥 Backend error handle
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else if (error.response?.data?.message) {
        setErrors({ general: error.response.data.message });
      } else {
        setErrors({ general: "Something went wrong" });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-10 bg-white relative">
      <div
        className="absolute top-6 left-6 flex items-center gap-2 text-green-700 cursor-pointer"
        onClick={() => previousStep(1)}
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </div>

      <motion.h1 className="text-4xl font-extrabold text-green-700 mb-2">
        Create Account
      </motion.h1>

      <p className="text-gray-600 mb-8 flex items-center">
        Join SpeedyMart today <Leaf className="w-5 h-5 text-green-600" />
      </p>

      <form onSubmit={handleRegister} className="flex flex-col gap-4 w-full max-w-sm">

        {/* 🔴 General error */}
        {errors.general && (
          <p className="text-red-500 text-sm text-center">{errors.general}</p>
        )}

        {/* 🔹 Name */}
        <div>
          <div className="relative">
            <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border rounded-xl py-3 pl-10 pr-4"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </div>
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        {/* 🔹 Email */}
        <div>
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Your Email"
              className="w-full border rounded-xl py-3 pl-10 pr-4"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        {/* 🔹 Password */}
        <div>
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Your Password"
              className="w-full border rounded-xl py-3 pl-10 pr-4"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
            />
            {showPassword ? (
              <EyeOff
                className="absolute right-3 top-3.5 cursor-pointer"
                onClick={() => setShowPassword(false)}
              />
            ) : (
              <EyeIcon
                className="absolute right-3 top-3.5 cursor-pointer"
                onClick={() => setShowPassword(true)}
              />
            )}
          </div>
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password}</p>
          )}
        </div>

        {/* 🔹 Button */}
        <button
          disabled={loading}
          className="w-full bg-green-600 text-white py-3 rounded-xl"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Register"}
        </button>

        {/* Google */}
        <div
          className="flex items-center justify-center gap-3 border py-3 rounded-xl cursor-pointer"
          onClick={() => signIn("google", { callbackUrl: "/" })}
        >
          <Image src={googleImage} width={20} height={20} alt="google" />
          Continue with Google
        </div>
      </form>

      <p
        className="mt-6 text-sm cursor-pointer"
        onClick={() => router.push("/login")}
      >
        Already have an account? <span className="text-green-600">Sign in</span>
      </p>
    </div>
  );
}

export default RegisterForm;