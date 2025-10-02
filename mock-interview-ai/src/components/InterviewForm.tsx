"use client";
import React, { useState } from "react";
import {
  FaBriefcase,
  FaCode,
  FaChartLine,
  FaLayerGroup,
  FaListOl,
  FaRocket,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";

// Define types
type FormData = {
  role: string;
  type: string;
  level: string;
  techstack: string;
  amount: number;
};

type FormErrors = {
  role?: string;
  type?: string;
  level?: string;
  amount?: string;
};

type InterviewFormProps = {
  onSubmit?: (data: FormData) => Promise<void> | void;
  initialData?: Partial<FormData>;
  buttonText?: string;
  showTips?: boolean;
};

const InterviewForm: React.FC<InterviewFormProps> = ({
  onSubmit,
  initialData = {},
  buttonText = "Start Interview",
  showTips = true,
}) => {
  const [form, setForm] = useState<FormData>({
    role: initialData.role || "",
    type: initialData.type || "",
    level: initialData.level || "",
    techstack: initialData.techstack || "",
    amount: initialData.amount || 5,
  });

  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState<
    Partial<Record<keyof FormData, boolean>>
  >({});

  const interviewTypes = [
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
  ];

  const experienceLevels = [
    { value: "junior", label: "Junior", desc: "0-2 years" },
    { value: "mid", label: "Mid-Level", desc: "2-5 years" },
    { value: "senior", label: "Senior", desc: "5+ years" },
  ];

  const validateField = (field: keyof FormData, value: any): string => {
    switch (field) {
      case "role":
        if (!value.trim()) return "Role is required";
        if (value.length < 2) return "Role must be at least 2 characters";
        return "";
      case "type":
        if (!value) return "Please select an interview type";
        return "";
      case "level":
        if (!value) return "Please select your experience level";
        return "";
      case "amount":
        if (value < 1 || value > 20) return "Questions must be between 1-20";
        return "";
      default:
        return "";
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    Object.keys(form).forEach((key) => {
      const error = validateField(
        key as keyof FormData,
        form[key as keyof FormData]
      );
      if (error) newErrors[key as keyof FormErrors] = error;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBlur = (field: keyof FormData) => {
    setTouched({ ...touched, [field]: true });
    const error = validateField(field, form[field]);
    setErrors({ ...errors, [field]: error || undefined });
  };

  const handleSubmit = async () => {
    // Mark all fields as touched
    const allTouched = Object.keys(form).reduce(
      (acc, key) => ({
        ...acc,
        [key]: true,
      }),
      {}
    );
    setTouched(allTouched);

    if (!validateForm()) return;

    setLoading(true);

    try {
      if (onSubmit) {
        await onSubmit(form);
      }
    } catch (error) {
      console.error("Form submission error:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateForm = (field: keyof FormData, value: any) => {
    setForm({ ...form, [field]: value });
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors({ ...errors, [field]: error || undefined });
    }
  };

  const showError = (field: keyof FormData) => {
    return touched[field] && errors[field];
  };

  return (
    <div className="space-y-6">
      {/* Role Input */}
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
          <FaBriefcase className="w-4 h-4 text-indigo-600" />
          Job Role
          <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input
            type="text"
            placeholder="e.g., Frontend Developer, Product Manager"
            className={`w-full px-4 py-3 pr-12 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
              showError("role")
                ? "border-red-300 bg-red-50"
                : form.role && touched.role
                ? "border-green-300 bg-green-50"
                : "border-gray-200 bg-gray-50"
            }`}
            value={form.role}
            onChange={(e) => updateForm("role", e.target.value)}
            onBlur={() => handleBlur("role")}
          />
          {touched.role && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              {errors.role ? (
                <FaTimesCircle className="w-5 h-5 text-red-500" />
              ) : form.role ? (
                <FaCheckCircle className="w-5 h-5 text-green-500" />
              ) : null}
            </div>
          )}
        </div>
        {showError("role") && (
          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
            <FaTimesCircle className="w-3 h-3" />
            {errors.role}
          </p>
        )}
      </div>

      {/* Interview Type */}
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
          <FaListOl className="w-4 h-4 text-indigo-600" />
          Interview Type
          <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {interviewTypes.map((type) => (
            <button
              key={type.value}
              type="button"
              onClick={() => {
                updateForm("type", type.value);
                setTouched({ ...touched, type: true });
              }}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                form.type === type.value
                  ? "border-indigo-600 bg-indigo-50 shadow-md ring-2 ring-indigo-200"
                  : "border-gray-200 hover:border-gray-300 bg-gray-50 hover:bg-gray-100"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="font-semibold text-gray-900">{type.label}</div>
                {form.type === type.value && (
                  <FaCheckCircle className="w-5 h-5 text-indigo-600" />
                )}
              </div>
              <div className="text-xs text-gray-600">{type.desc}</div>
            </button>
          ))}
        </div>
        {showError("type") && (
          <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
            <FaTimesCircle className="w-3 h-3" />
            {errors.type}
          </p>
        )}
      </div>

      {/* Experience Level */}
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
          <FaChartLine className="w-4 h-4 text-indigo-600" />
          Experience Level
          <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {experienceLevels.map((level) => (
            <button
              key={level.value}
              type="button"
              onClick={() => {
                updateForm("level", level.value);
                setTouched({ ...touched, level: true });
              }}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                form.level === level.value
                  ? "border-purple-600 bg-purple-50 shadow-md ring-2 ring-purple-200"
                  : "border-gray-200 hover:border-gray-300 bg-gray-50 hover:bg-gray-100"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="font-semibold text-gray-900">{level.label}</div>
                {form.level === level.value && (
                  <FaCheckCircle className="w-5 h-5 text-purple-600" />
                )}
              </div>
              <div className="text-xs text-gray-600">{level.desc}</div>
            </button>
          ))}
        </div>
        {showError("level") && (
          <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
            <FaTimesCircle className="w-3 h-3" />
            {errors.level}
          </p>
        )}
      </div>

      {/* Tech Stack */}
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
          <FaCode className="w-4 h-4 text-indigo-600" />
          Tech Stack
          <span className="text-xs font-normal text-gray-500 ml-1">
            (Optional)
          </span>
        </label>
        <input
          type="text"
          placeholder="e.g., React, Node.js, Python, AWS"
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
          value={form.techstack}
          onChange={(e) => updateForm("techstack", e.target.value)}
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
          <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min="1"
            max="20"
            value={form.amount}
            onChange={(e) => updateForm("amount", Number(e.target.value))}
            onBlur={() => handleBlur("amount")}
            className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <div className="w-20 text-center">
            <div className="bg-indigo-100 text-indigo-700 font-bold py-2 px-4 rounded-lg text-lg">
              {form.amount}
            </div>
          </div>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Fewer questions</span>
          <span>More questions</span>
        </div>
        {showError("amount") && (
          <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
            <FaTimesCircle className="w-3 h-3" />
            {errors.amount}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 text-lg mt-8"
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Processing...</span>
          </>
        ) : (
          <>
            <FaRocket className="w-5 h-5" />
            <span>{buttonText}</span>
          </>
        )}
      </button>

      {/* Tips Section */}
      {showTips && (
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 mt-4">
          <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2 text-sm">
            <HiSparkles className="w-4 h-4 text-indigo-600" />
            Tips for Better Results
          </h4>
          <ul className="space-y-1 text-xs text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-0.5">•</span>
              <span>
                Be specific about your role to get more relevant questions
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-0.5">•</span>
              <span>
                Start with 5-7 questions for your first practice session
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-0.5">•</span>
              <span>
                Choose mixed type for comprehensive interview preparation
              </span>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default InterviewForm;
