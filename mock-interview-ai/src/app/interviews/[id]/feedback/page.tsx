"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import {
  FaCheckCircle,
  FaChartLine,
  FaLightbulb,
  FaRedo,
  FaHome,
  FaTrophy,
  FaFire,
  FaStar,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

export default function FeedbackPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [feedback, setFeedback] = useState<any>(null);
  const [error, setError] = useState(false);
  const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(
    new Set()
  );

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const res = await fetch("/api/feedback", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ interviewId: id }),
        });

        const data = await res.json();

        if (data.success) {
          setFeedback(data.feedback);
        } else {
          setError(true);
        }
      } catch (err) {
        setError(true);
      }
    };

    fetchFeedback();
  }, [id]);

  const toggleQuestion = (index: number) => {
    setExpandedQuestions((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const getRatingColor = (rating: number) => {
    if (rating >= 4) return "text-green-600";
    if (rating >= 3) return "text-yellow-600";
    return "text-red-600";
  };

  const getRatingBgColor = (rating: number) => {
    if (rating >= 4) return "bg-green-50 border-green-200";
    if (rating >= 3) return "bg-yellow-50 border-yellow-200";
    return "bg-red-50 border-red-200";
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Unable to Load Feedback
          </h2>
          <p className="text-gray-600 mb-6">
            We encountered an error while generating your feedback. Please try
            again.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => window.location.reload()}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="flex-1 bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition-all text-center"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!feedback) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your feedback...</p>
        </div>
      </div>
    );
  }

  const avgRating = feedback.feedback?.length
    ? (
        feedback.feedback.reduce(
          (sum: number, item: any) => sum + item.rating,
          0
        ) / feedback.feedback.length
      ).toFixed(1)
    : "N/A";

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-12 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <FaCheckCircle className="w-4 h-4" />
            <span>Interview Complete</span>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Your Performance Feedback
          </h1>
          <p className="text-lg text-gray-600">
            Role:{" "}
            <span className="font-semibold text-gray-900">
              {feedback.jobRole || "Not specified"}
            </span>
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Overall Score */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="flex items-center justify-center mb-2">
              <FaTrophy className="w-6 h-6 text-yellow-500" />
            </div>
            <div
              className={`text-3xl font-bold mb-1 ${getScoreColor(
                feedback.overallScore || 0
              )}`}
            >
              {feedback.overallScore || "N/A"}%
            </div>
            <div className="text-sm text-gray-600">Overall Score</div>
          </div>

          {/* Average Rating */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="flex items-center justify-center mb-2">
              <FaStar className="w-6 h-6 text-yellow-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {avgRating}/5
            </div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>

          {/* Questions Answered */}
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 text-center">
            <div className="flex items-center justify-center mb-2">
              <FaFire className="w-6 h-6 text-orange-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">
              {feedback.feedback?.length || 0}
            </div>
            <div className="text-sm text-gray-600">Questions Answered</div>
          </div>
        </div>

        {/* Question-by-Question Feedback */}
        <div className="space-y-4 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FaChartLine className="w-6 h-6 text-indigo-600" />
            Detailed Question Feedback
          </h2>

          {feedback.feedback?.map((item: any, index: number) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-md border transition-all ${getRatingBgColor(
                item.rating
              )}`}
            >
              {/* Question Header */}
              <div
                className="p-6 cursor-pointer hover:bg-opacity-50 transition-all"
                onClick={() => toggleQuestion(index)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-semibold text-gray-500">
                        Question {index + 1}
                      </span>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <FaStar
                            key={i}
                            className={`w-4 h-4 ${
                              i < item.rating
                                ? getRatingColor(item.rating)
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                        <span
                          className={`ml-1 font-bold ${getRatingColor(
                            item.rating
                          )}`}
                        >
                          {item.rating}/5
                        </span>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {item.question}
                    </h3>
                    <p className="text-sm text-gray-700 line-clamp-2">
                      {item.feedback}
                    </p>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    {expandedQuestions.has(index) ? (
                      <FaChevronUp className="w-5 h-5" />
                    ) : (
                      <FaChevronDown className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Expanded Details */}
              {expandedQuestions.has(index) && (
                <div className="px-6 pb-6 space-y-4 border-t border-gray-200 pt-4">
                  {/* Your Answer */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      Your Answer
                    </h4>
                    <p className="text-gray-700 bg-blue-50 p-4 rounded-lg border border-blue-100">
                      {item.candidateAnswer}
                    </p>
                  </div>

                  {/* Expected Answer */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                      Expected Answer
                    </h4>
                    <p className="text-gray-700 bg-green-50 p-4 rounded-lg border border-green-100">
                      {item.expectedAnswer}
                    </p>
                  </div>

                  {/* Detailed Feedback */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <FaLightbulb className="w-4 h-4 text-yellow-500" />
                      Feedback
                    </h4>
                    <p className="text-gray-700 bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                      {item.feedback}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/interviews/new"
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
          >
            <FaRedo className="w-5 h-5" />
            <span>Start New Interview</span>
          </Link>

          <Link
            href="/"
            className="flex-1 bg-white text-gray-700 px-6 py-4 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 border border-gray-200"
          >
            <FaHome className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-xl p-6">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <FaLightbulb className="w-5 h-5 text-indigo-600" />
            Next Steps to Improve
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-0.5">•</span>
              <span>
                Review questions with lower ratings and compare your answers
                with expected responses
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-0.5">•</span>
              <span>
                Practice articulating your thoughts more clearly and concisely
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-600 mt-0.5">•</span>
              <span>
                Take regular practice interviews to track your progress over
                time
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
