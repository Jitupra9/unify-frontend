"use client";
import { useState, useEffect, FormEvent } from "react";
import {
  Mail,
  Lock,
  User,
  Calendar,
  Phone,
  Eye,
  EyeOff,
  Check,
  X,
  Sparkles,
  UserPlus,
  Shield,
} from "lucide-react";
import Link from "next/link";

export default function CleanSignupPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    birthDate: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [termsAgreed, setTermsAgreed] = useState(false);
  const [newsletter, setNewsletter] = useState(true);
  const [step, setStep] = useState(1);

  // Password requirements
  const [passwordRequirements, setPasswordRequirements] = useState([
    { id: 1, text: "At least 8 characters", met: false },
    { id: 2, text: "Contains uppercase letter", met: false },
    { id: 3, text: "Contains lowercase letter", met: false },
    { id: 4, text: "Contains number", met: false },
    { id: 5, text: "Contains special character", met: false },
  ]);

  // Check password strength
  useEffect(() => {
    const requirements = [...passwordRequirements];
    let strength = 0;

    if (formData.password.length >= 8) {
      requirements[0].met = true;
      strength += 20;
    }
    if (/[A-Z]/.test(formData.password)) {
      requirements[1].met = true;
      strength += 20;
    }
    if (/[a-z]/.test(formData.password)) {
      requirements[2].met = true;
      strength += 20;
    }
    if (/[0-9]/.test(formData.password)) {
      requirements[3].met = true;
      strength += 20;
    }
    if (/[!@#$%^&*]/.test(formData.password)) {
      requirements[4].met = true;
      strength += 20;
    }

    setPasswordRequirements(requirements);
    setPasswordStrength(strength);
  }, [formData.password]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    // Validate terms agreement
    if (!termsAgreed) {
      alert("Please agree to the terms and conditions");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log("Signup attempt:", formData);
      setIsLoading(false);
      alert("Account created successfully! Welcome to ConnectHub!");
      // In real app, you would redirect to dashboard
    }, 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const nextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const getStrengthColor = () => {
    if (passwordStrength < 40) return "bg-red-500";
    if (passwordStrength < 80) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getStrengthText = () => {
    if (passwordStrength < 40) return "Weak";
    if (passwordStrength < 80) return "Good";
    return "Strong";
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="flex flex-col lg:flex-row bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
          {/* Left Side - Welcome Section */}
          <div className="lg:w-2/5 bg-linear-to-br from-green-500 via-emerald-500 to-cyan-600 text-white p-8">
            <div className="h-full flex flex-col justify-between">
              <div>
                {/* Logo */}
                <div className="flex items-center gap-3 mb-8">
                  <div className="relative">
                    <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                      <UserPlus className="w-6 h-6" />
                    </div>
                    <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-yellow-300" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold">ConnectHub</h1>
                    <p className="text-emerald-100 text-sm">
                      Join our community
                    </p>
                  </div>
                </div>

                {/* Welcome Message */}
                <div className="mb-6">
                  <h2 className="text-xl font-bold mb-3">Start Your Journey</h2>
                  <p className="text-emerald-100 text-sm mb-4">
                    Create your account and connect with millions of users
                    worldwide.
                  </p>

                  {/* Features List */}
                  <div className="space-y-3">
                    {[
                      { icon: "🔒", text: "Secure & Encrypted" },
                      { icon: "⚡", text: "Fast Registration" },
                      { icon: "🤝", text: "Global Community" },
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <div className="w-7 h-7 bg-white/20 rounded-lg flex items-center justify-center">
                          <span className="text-sm">{feature.icon}</span>
                        </div>
                        <span className="text-emerald-100 text-sm">
                          {feature.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="bg-white/10 rounded-xl p-4">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <div className="text-lg font-bold">50M+</div>
                    <div className="text-xs text-emerald-200">Users</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold">99.9%</div>
                    <div className="text-xs text-emerald-200">Uptime</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold">256-bit</div>
                    <div className="text-xs text-emerald-200">Security</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Signup Form */}
          <div className="lg:w-3/5 p-6 lg:p-8">
            {/* Progress Steps */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xl font-bold text-gray-800">
                  Create Account
                </h2>
                <div className="text-xs text-gray-500">Step {step} of 3</div>
              </div>

              <div className="flex items-center">
                {[1, 2, 3].map((stepNum) => (
                  <div key={stepNum} className="flex items-center flex-1">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-sm ${step >= stepNum ? "bg-green-500 text-white" : "bg-gray-200 text-gray-500"}`}
                    >
                      {step > stepNum ? <Check className="w-3 h-3" /> : stepNum}
                    </div>
                    {stepNum < 3 && (
                      <div
                        className={`flex-1 h-1 mx-2 ${step > stepNum ? "bg-green-500" : "bg-gray-200"}`}
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex justify-between mt-1 text-xs text-gray-500">
                <span>Basic Info</span>
                <span>Security</span>
                <span>Preferences</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Step 1: Basic Information */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          placeholder="John Doe"
                          className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                          required
                        />
                      </div>
                    </div>

                    {/* Username */}
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Username *
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">
                          @
                        </span>
                        <input
                          type="text"
                          name="username"
                          value={formData.username}
                          onChange={handleInputChange}
                          placeholder="johndoe"
                          className="w-full pl-8 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                          required
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="you@example.com"
                          className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                          required
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+1 (555) 123-4567"
                          className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={nextStep}
                      className=" cursor-pointer px-4 py-2 bg-linear-to-r from-green-500 to-emerald-600 text-white text-sm font-medium rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300"
                    >
                      Next Step →
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Account Setup */}
              {step === 2 && (
                <div className="space-y-4">
                  {/* Password */}
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Password *
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="Create a strong password"
                        className="w-full pl-9 pr-10 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Confirm Password *
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        placeholder="Confirm your password"
                        className="w-full pl-9 pr-10 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                        required
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {formData.password &&
                      formData.confirmPassword &&
                      formData.password !== formData.confirmPassword && (
                        <p className="mt-1 text-xs text-red-600">
                          Passwords do not match
                        </p>
                      )}
                  </div>

                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-all duration-300"
                    >
                      ← Back
                    </button>
                    <button
                      type="button"
                      onClick={nextStep}
                      className=" cursor-pointer px-4 py-2 bg-linear-to-r from-green-500 to-emerald-600 text-white text-sm font-medium rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300"
                    >
                      Next Step →
                    </button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-start gap-2">
                      <div className="relative mt-0.5">
                        <input
                          type="checkbox"
                          id="terms"
                          checked={termsAgreed}
                          onChange={(e) => setTermsAgreed(e.target.checked)}
                          className="w-4 h-4 text-green-600 rounded focus:ring-green-500 opacity-0 absolute"
                        />
                        <div
                          className={`w-4 h-4 border rounded flex items-center justify-center transition-all duration-300 hover:border-green-500 ${termsAgreed ? "bg-green-500 border-green-500" : "border-gray-300"}`}
                        >
                          {termsAgreed && (
                            <Check className="w-3 h-3 text-white" />
                          )}
                        </div>
                      </div>
                      <label
                        htmlFor="terms"
                        className="text-xs text-gray-700 cursor-pointer"
                      >
                        I agree to the{" "}
                        <Link
                          href="/terms"
                          className="text-green-600 hover:text-green-700 font-medium"
                        >
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link
                          href="/privacy"
                          className="text-green-600 hover:text-green-700 font-medium"
                        >
                          Privacy Policy
                        </Link>
                      </label>
                    </div>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="flex items-start gap-2">
                      <div className="w-6 h-6 bg-blue-100 rounded flex items-center justify-center">
                        <Shield className="w-3 h-3 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="text-xs font-medium text-blue-800">
                          Secure Registration
                        </h4>
                        <p className="text-xs text-blue-600 mt-0.5">
                          Your data is protected with 256-bit encryption.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={prevStep}
                      className=" cursor-pointer px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-all duration-300"
                    >
                      ← Back
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading || !termsAgreed}
                      className=" cursor-pointer px-6 py-2 bg-linear-to-r from-green-500 to-emerald-600 text-white text-sm font-medium rounded-lg hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-1.5">
                          <div className=" cursor-pointer w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Creating...</span>
                        </div>
                      ) : (
                        "Create Account"
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-3 bg-white text-gray-500 text-xs">
                  Or sign up with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                type="button"
                className=" cursor-pointer flex items-center justify-center gap-2 p-2.5 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-all duration-300 text-sm"
              >
                <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white font-bold">
                  f
                </div>
                <span className="text-gray-700 font-medium">Facebook</span>
              </button>
              <button
                type="button"
                className=" cursor-pointer flex items-center justify-center gap-2 p-2.5 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-all duration-300 text-sm"
              >
                <div className="w-5 h-5 bg-linear-to-br from-red-500 to-orange-500 rounded flex items-center justify-center text-white font-bold">
                  G
                </div>
                <span className="text-gray-700 font-medium">Google</span>
              </button>
            </div>

            <div className="text-center">
              <p className="text-gray-600 text-sm">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-green-600 hover:text-green-700 font-semibold hover:underline"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
