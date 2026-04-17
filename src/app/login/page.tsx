"use client";
import {
  EyeIcon,
  EyeOff,
  Leaf,
  Loader2,
  Lock,
  LogIn,
  Mail,
} from "lucide-react";
import React, { FormEvent, useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import googleImage from "@/assets/google.png";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🔥 NEW: errors state
  const [errors, setErrors] = useState<any>({});

  const router = useRouter();

  // 🔥 Validation function
  const validateForm = () => {
    const newErrors: any = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
      newErrors.email = "Enter valid email (example@gmail.com)";
    }

    if (!password || password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);

    // ❌ stop if frontend validation fails
    if (Object.keys(validationErrors).length > 0) return;

    setLoading(true);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false, // 🔥 important for error handling
      });

      if (res?.error) {
        setErrors({ general: "Invalid email or password" });
      } else {
        router.push("/"); // login success
      }
    } catch (error) {
      setErrors({ general: "Something went wrong" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-10 bg-white">
      
      <motion.h1 className="text-4xl font-extrabold text-green-700 mb-2">
        Welcome Back
      </motion.h1>

      <p className="text-gray-600 mb-8 flex items-center">
        Login To SpeedyMart <Leaf className="w-5 h-5 text-green-600" />
      </p>

      <form onSubmit={handleLogin} className="flex flex-col gap-4 w-full max-w-sm">

        {/* 🔴 General error */}
        {errors.general && (
          <p className="text-red-500 text-sm text-center">
            {errors.general}
          </p>
        )}

        {/* 🔹 Email */}
        <div>
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-gray-400" />
            <input
              type="text"
              placeholder="Your Email"
              className="w-full border rounded-xl py-3 pl-10 pr-4"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email}
            </p>
          )}
        </div>

        {/* 🔹 Password */}
        <div>
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-gray-400" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Your Password"
              className="w-full border rounded-xl py-3 pl-10 pr-4"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
            <p className="text-red-500 text-sm mt-1">
              {errors.password}
            </p>
          )}
        </div>

        {/* 🔹 Button */}
        <button
          disabled={loading}
          className="w-full bg-green-600 text-white py-3 rounded-xl"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Login"}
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
        className="cursor-pointer text-gray-600 mt-6 text-sm"
        onClick={() => router.push("/register")}
      >
        Want to create an account?{" "}
        <span className="text-green-600">Sign Up</span>
      </p>
    </div>
  );
}

export default Login;