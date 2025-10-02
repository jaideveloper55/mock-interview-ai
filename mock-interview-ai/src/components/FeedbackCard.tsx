import React from "react";
import {
  FaTrophy,
  FaStar,
  FaFire,
  FaLightbulb,
  FaClipboardCheck,
  FaChartBar,
  FaCheckCircle,
  FaExclamationTriangle,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";

type FeedbackCardProps = {
  totalScore?: number;
  categoryScores?: Record<string, number>;
  strengths?: string;
  areasForImprovement?: string;
  finalAssessment?: string;
};

const FeedbackCard: React.FC<FeedbackCardProps> = ({
  totalScore = 0,
  categoryScores = {},
  strengths = "No strengths data available.",
  areasForImprovement = "No improvement areas data available.",
  finalAssessment = "No final assessment available.",
}) => {
  // Determine score color and status
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return "from-green-500 to-emerald-600";
    if (score >= 60) return "from-yellow-500 to-orange-600";
    return "from-red-500 to-pink-600";
  };

  const getScoreStatus = (score: number) => {
    if (score >= 90) return "Outstanding! 🌟";
    if (score >= 80) return "Excellent! 🎉";
    if (score >= 70) return "Good Job! 👍";
    if (score >= 60) return "Nice Try! 💪";
    return "Keep Practicing! 📚";
  };

  const getProgressWidth = (score: number) => {
    return `${Math.min(Math.max(score, 0), 100)}%`;
  };

  const hasCategoryScores =
    categoryScores && Object.keys(categoryScores).length > 0;

  return (
    <div className="space-y-6">
      {/* Total Score Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 text-white">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-24 -mb-24"></div>

        <div className="relative z-10 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mb-4">
            <FaTrophy className="w-10 h-10 text-yellow-300" />
          </div>

          <h2 className="text-lg font-medium mb-2 opacity-90">
            Your Overall Score
          </h2>
          <div className="text-6xl font-bold mb-2">
            {totalScore}
            <span className="text-3xl">/100</span>
          </div>
          <p className="text-xl font-semibold">{getScoreStatus(totalScore)}</p>
        </div>
      </div>

      {/* Category Scores */}
      {hasCategoryScores && (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
              <FaChartBar className="w-5 h-5 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">
              Category Breakdown
            </h3>
          </div>

          <div className="space-y-4">
            {Object.entries(categoryScores).map(([category, score]) => (
              <div key={category} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-800 capitalize">
                    {category.replace(/([A-Z])/g, " $1").trim()}
                  </span>
                  <span className={`text-lg font-bold ${getScoreColor(score)}`}>
                    {score}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${getScoreGradient(
                      score
                    )} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: getProgressWidth(score) }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Strengths Section */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center shadow-lg">
            <FaFire className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Your Strengths</h3>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="flex gap-3">
            <FaCheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <p className="text-gray-700 leading-relaxed">{strengths}</p>
          </div>
        </div>
      </div>

      {/* Areas for Improvement */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border-2 border-amber-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center shadow-lg">
            <FaLightbulb className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">
            Growth Opportunities
          </h3>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="flex gap-3">
            <FaExclamationTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-gray-700 leading-relaxed">
              {areasForImprovement}
            </p>
          </div>
        </div>
      </div>

      {/* Final Assessment */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border-2 border-indigo-200">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
            <FaClipboardCheck className="w-5 h-5 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Final Assessment</h3>
        </div>

        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="flex gap-3">
            <HiSparkles className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
            <p className="text-gray-700 leading-relaxed">{finalAssessment}</p>
          </div>
        </div>
      </div>

      {/* Motivational Footer */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-6 text-center text-white">
        <FaStar className="w-8 h-8 mx-auto mb-3 text-yellow-300" />
        <p className="text-lg font-semibold mb-1">Keep Growing!</p>
        <p className="text-sm opacity-90">
          Every interview makes you stronger. Practice consistently to achieve
          your goals.
        </p>
      </div>
    </div>
  );
};

export default FeedbackCard;
