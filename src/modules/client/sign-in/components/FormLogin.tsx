"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { usePathname } from "next/navigation";
import IconifyIcon from "@/modules/client/common/components/IconifyIcon";
import Link from "next/link";

const FormLogin = () => {
  const pathname = usePathname();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const easingStandard = [0.39, 0.575, 0.565, 1] as const;

  // Container cho phép animation tuần tự các phần tử con
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { when: "beforeChildren", staggerChildren: 0.1 },
    },
  };

  // Animation mượt cho form elements
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: easingStandard },
    },
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 30000);

      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      let data;
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const text = await response.text();
        data = { message: text };
      }

      if (!response.ok) {
        throw new Error(data.message || `Login failed with status ${response.status}`);
      }

      // Success - tokens are automatically saved in HTTP-only cookies
      setSuccess('Login successful! Redirecting...');
      
      // Redirect after 1.5 seconds
      setTimeout(() => {
        window.location.href = '/';
      }, 1500);
      
    } catch (err) {
      if (err instanceof Error) {
        if (err.name === 'AbortError') {
          setError('Request timeout. Please try again.');
        } else {
          setError(err.message || 'An error occurred during login');
        }
      } else {
        setError('An error occurred during login');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    // Handle Google login logic here
    console.log("Login with Google");
  };

  return (
    <section
      key={pathname}
      className="relative w-screen min-h-screen overflow-hidden flex flex-col items-center justify-center py-6 sm:py-8 md:py-12"
    >
      {/* Background Image - Full height, no zoom */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/image/signin/section-1.jpg"
          alt="Login Background"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-center"
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Form Container */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={containerVariants}
        className="relative z-10 w-full px-4 sm:px-6 md:px-8 flex justify-center"
      >
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-3 sm:space-y-4 md:space-y-5 w-full max-w-2xl"
          variants={fadeInUp}
        >
          {/* Email Field */}
          <div className="space-y-1.5 sm:space-y-2">
            <label htmlFor="email" className="block text-white text-xs sm:text-sm font-normal">
              Email:
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 bg-[#23305C] backdrop-blur-sm border border-[#2d4263] rounded-lg text-white placeholder:text-gray-500 text-xs sm:text-sm focus:outline-none focus:border-[#1f76f9] transition-colors"
              required
            />
          </div>

          {/* Password Field */}
          <div className="space-y-1.5 sm:space-y-2">
            <label htmlFor="password" className="block text-white text-xs sm:text-sm font-normal">
              Password:
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 bg-[#23305C] backdrop-blur-sm border border-[#2d4263] rounded-lg text-white placeholder:text-gray-500 text-xs sm:text-sm focus:outline-none focus:border-[#1f76f9] transition-colors pr-10 sm:pr-12"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
              >
                <IconifyIcon
                  icon={showPassword ? "mdi:eye-off" : "mdi:eye"}
                  width={16}
                  height={16}
                  className="sm:w-[18px] sm:h-[18px]"
                />
              </button>
            </div>
            <div className="text-right pt-1">
              <a
                href="#"
                className="text-xs sm:text-sm text-gray-300 font-medium font-roboto hover:text-white transition-colors"
              >
                Forgot Password
              </a>
            </div>
          </div>

          {/* Success Message */}
          {success && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-green-400 text-xs sm:text-sm bg-green-900/20 border border-green-500/50 rounded-lg px-3 py-2 flex items-center gap-2"
            >
              <IconifyIcon icon="mdi:check-circle" width={18} height={18} />
              {success}
            </motion.div>
          )}

          {/* Error Message */}
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-400 text-xs sm:text-sm bg-red-900/20 border border-red-500/50 rounded-lg px-3 py-2 flex items-center gap-2"
            >
              <IconifyIcon icon="mdi:alert-circle" width={18} height={18} />
              {error}
            </motion.div>
          )}

          {/* Sign In Button */}
          <div className="flex justify-start">
            <motion.button
              type="submit"
              disabled={isLoading}
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full max-w-md h-[36px] sm:h-[40px] bg-gradient-to-r from-[#6D36B3] to-[#2A4FA8] rounded-lg text-white text-sm sm:text-base font-medium hover:bg-gradient-to-r hover:from-[#6d4dd4] hover:to-[#4c7fe7] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'SIGNING IN...' : 'SIGN IN'}
            </motion.button>
          </div>

          {/* Google Sign In Button */}
          <div className="flex justify-start">
            <motion.button
              type="button"
              onClick={handleGoogleLogin}
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full max-w-md h-[36px] sm:h-[40px] bg-gradient-to-r from-[#6D36B3] to-[#2A4FA8] rounded-lg text-white text-xs sm:text-sm md:text-base font-medium hover:bg-gradient-to-r hover:from-[#6d4dd4] hover:to-[#4c7fe7] transition-all flex items-center justify-center gap-1.5 sm:gap-2"
            >
              <IconifyIcon
                icon="material-icon-theme:google"
                width={24}
                height={24}
                className="sm:w-[28px] sm:h-[28px] md:w-[30px] md:h-[30px]"
              />
              <span className="hidden xs:inline">Continue with Google</span>
              <span className="xs:hidden">Google</span>
            </motion.button>
          </div>
          {/* Register Link */}
          <div className="flex justify-start">
            <motion.div variants={fadeInUp} className="w-full max-w-md text-center pt-1 sm:pt-2">
              <p className="text-xs sm:text-sm md:text-base text-white">
                Don&apos;t have an account?{" "}
                <Link
                  href="/sign-up"
                  className="text-[#22D7FF] hover:text-[#7c5ce3] font-semibold transition-colors"
                >
                  Register Here
                </Link>
              </p>
            </motion.div>
          </div>

        </motion.form>
      </motion.div>
    </section>
    
  );
};

export default FormLogin;
