"use client";
import { useState } from "react";
import {
  FaBriefcase,
  FaCode,
  FaChartLine,
  FaLayerGroup,
  FaListOl,
  FaRocket,
  FaArrowLeft,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import Link from "next/link";

// Define the form data type
type FormData = {
  role: string;
  type: string;
  level: string;
  techstack: string;
  amount: number;
};

// Define the errors type
type FormErrors = {
  role?: string;
  type?: string;
  level?: string;
  amount?: string;
};

export default function NewInterview() {
  const [form, setForm] = useState<FormData>({
    role: "",
    type: "",
    level: "",
    techstack: "",
    amount: 5,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});

  const validateForm = () => {
    const newErrors: FormErrors = {};
    if (!form.role.trim()) newErrors.role = "Role is required";
    if (!form.type) newErrors.type = "Interview type is required";
    if (!form.level) newErrors.level = "Experience level is required";
    if (form.amount < 1 || form.amount > 20)
      newErrors.amount = "Questions must be between 1-20";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const startInterview = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/interviews/new", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, userId: "demo-user" }),
      });

      const data = await res.json();
      if (data.success) {
        window.location.href = `/interviews/${data.id}`;
      } else {
        alert("Failed to create interview: " + data.error);
      }
    } catch (error) {
      alert("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-indigo-600 mb-8 transition-colors"
        >
          <FaArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <HiSparkles className="w-4 h-4" />
            <span>Personalized Interview</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Set Up Your Interview
          </h1>
          <p className="text-lg text-gray-600">
            Customize your practice session to match your needs
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10">
          <div className="space-y-6">
            {/* Role Input */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <FaBriefcase className="w-4 h-4 text-indigo-600" />
                Job Role
              </label>
              <input
                placeholder="e.g., Frontend Developer, Product Manager"
                className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                  errors.role
                    ? "border-red-300 bg-red-50"
                    : "border-gray-200 bg-gray-50"
                }`}
                value={form.role}
                onChange={(e) => {
                  setForm({ ...form, role: e.target.value });
                  setErrors({ ...errors, role: undefined });
                }}
              />
              {errors.role && (
                <p className="text-red-500 text-sm mt-1">{errors.role}</p>
              )}
            </div>

            {/* Interview Type */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <FaListOl className="w-4 h-4 text-indigo-600" />
                Interview Type
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  {
                    value: "technical",
                    label: "Technical",
                    desc: "Coding & system design",
                  },
                  {
                    value: "behavioral",
                    label: "Behavioral",
                    desc: "Soft skills & scenarios",
                  },
                  {
                    value: "mixed",
                    label: "Mixed",
                    desc: "Both types combined",
                  },
                ].map((type) => (
                  <button
                    key={type.value}
                    onClick={() => {
                      setForm({ ...form, type: type.value });
                      setErrors({ ...errors, type: undefined });
                    }}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      form.type === type.value
                        ? "border-indigo-600 bg-indigo-50 shadow-md"
                        : "border-gray-200 hover:border-indigo-300 bg-gray-50"
                    }`}
                  >
                    <div className="font-semibold text-gray-900">
                      {type.label}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      {type.desc}
                    </div>
                  </button>
                ))}
              </div>
              {errors.type && (
                <p className="text-red-500 text-sm mt-2">{errors.type}</p>
              )}
            </div>

            {/* Experience Level */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <FaChartLine className="w-4 h-4 text-indigo-600" />
                Experience Level
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {[
                  { value: "junior", label: "Junior", desc: "0-2 years" },
                  { value: "mid", label: "Mid-Level", desc: "2-5 years" },
                  { value: "senior", label: "Senior", desc: "5+ years" },
                ].map((level) => (
                  <button
                    key={level.value}
                    onClick={() => {
                      setForm({ ...form, level: level.value });
                      setErrors({ ...errors, level: undefined });
                    }}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      form.level === level.value
                        ? "border-purple-600 bg-purple-50 shadow-md"
                        : "border-gray-200 hover:border-purple-300 bg-gray-50"
                    }`}
                  >
                    <div className="font-semibold text-gray-900">
                      {level.label}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      {level.desc}
                    </div>
                  </button>
                ))}
              </div>
              {errors.level && (
                <p className="text-red-500 text-sm mt-2">{errors.level}</p>
              )}
            </div>

            {/* Tech Stack */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <FaCode className="w-4 h-4 text-indigo-600" />
                Tech Stack
                <span className="text-xs font-normal text-gray-500">
                  (Optional)
                </span>
              </label>
              <input
                placeholder="e.g., React, Node.js, Python, AWS"
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                value={form.techstack}
                onChange={(e) =>
                  setForm({ ...form, techstack: e.target.value })
                }
              />
              <p className="text-xs text-gray-500 mt-1">
                Separate multiple technologies with commas
              </p>
            </div>

            {/* Number of Questions */}
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <FaLayerGroup className="w-4 h-4 text-indigo-600" />
                Number of Questions
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={form.amount}
                  onChange={(e) => {
                    setForm({ ...form, amount: Number(e.target.value) });
                    setErrors({ ...errors, amount: undefined });
                  }}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="w-16 text-center">
                  <div className="bg-indigo-100 text-indigo-700 font-bold py-2 px-4 rounded-lg">
                    {form.amount}
                  </div>
                </div>
              </div>
              {errors.amount && (
                <p className="text-red-500 text-sm mt-1">{errors.amount}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              onClick={startInterview}
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 text-lg mt-8"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Generating Your Interview...</span>
                </>
              ) : (
                <>
                  <FaRocket className="w-5 h-5" />
                  <span>Start Interview</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-indigo-50 border border-indigo-100 rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <HiSparkles className="w-5 h-5 text-indigo-600" />
            Tips for Better Practice
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-0.5">•</span>
              <span>
                Be specific about your role for more relevant questions
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-0.5">•</span>
              <span>Start with 5-7 questions for your first session</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-0.5">•</span>
              <span>
                Practice in a quiet environment to simulate real conditions
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
