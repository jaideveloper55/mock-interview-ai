"use client";
import React, { useState, useRef, useEffect } from "react";
import {
  FaRobot,
  FaUser,
  FaPaperPlane,
  FaCheckCircle,
  FaChartLine,
  FaClock,
  FaLightbulb,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";
import Link from "next/link";

type Props = {
  questions: string[];
  interviewId: string;
};

const InterviewChat: React.FC<Props> = ({ questions, interviewId }) => {
  const [answers, setAnswers] = useState<string[]>([]);
  const [answer, setAnswer] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [startTime] = useState(Date.now());
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const currentQuestion = questions[answers.length];
  const progress = (answers.length / questions.length) * 100;

  // Auto-scroll to bottom when new messages appear
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [answers.length]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + "px";
    }
  }, [answer]);

  const submitAnswer = async () => {
    if (!answer.trim() || isSubmitting) return;

    setIsSubmitting(true);

    try {
      await fetch("/api/answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          interviewId,
          questionIndex: answers.length,
          question: currentQuestion,
          answer,
        }),
      });

      setAnswers([...answers, answer]);
      setAnswer("");
    } catch (error) {
      alert("Failed to submit answer. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitAnswer();
    }
  };

  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const seconds = Math.floor((Date.now() - start) / 1000);
      setElapsed(seconds);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <HiSparkles className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Mock Interview
                </h1>
              </div>
              <p className="text-gray-600">
                Answer each question thoughtfully and honestly
              </p>
            </div>

            <div className="flex gap-4">
              <div className="text-center">
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                  <FaClock className="w-4 h-4" />
                  <span>Time</span>
                </div>
                <div className="text-xl font-bold text-gray-900">
                  {minutes}:{seconds.toString().padStart(2, "0")}
                </div>
              </div>
              <div className="text-center">
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                  <FaCheckCircle className="w-4 h-4" />
                  <span>Progress</span>
                </div>
                <div className="text-xl font-bold text-indigo-600">
                  {answers.length}/{questions.length}
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 mb-6 max-h-[600px] overflow-y-auto">
          <div className="space-y-6">
            {/* Previous Q&A */}
            {answers.map((a, i) => (
              <div key={i} className="space-y-4 animate-fade-in">
                {/* Question from AI */}
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <FaRobot className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl rounded-tl-none p-4 border border-indigo-100">
                      <p className="text-sm font-semibold text-indigo-600 mb-1">
                        Question {i + 1}
                      </p>
                      <p className="text-gray-800">{questions[i]}</p>
                    </div>
                  </div>
                </div>

                {/* Answer from User */}
                <div className="flex gap-3 justify-end">
                  <div className="flex-1 max-w-[80%]">
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl rounded-tr-none p-4 border border-gray-200">
                      <p className="text-sm font-semibold text-gray-600 mb-1">
                        Your Answer
                      </p>
                      <p className="text-gray-800">{a}</p>
                    </div>
                  </div>
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <FaUser className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            ))}

            {/* Current Question */}
            {currentQuestion && (
              <div className="flex gap-3 animate-slide-in">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <FaRobot className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl rounded-tl-none p-4 border-2 border-indigo-200 shadow-lg">
                    <p className="text-sm font-semibold text-indigo-600 mb-1">
                      Question {answers.length + 1}
                    </p>
                    <p className="text-gray-800 text-lg">{currentQuestion}</p>
                  </div>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Input Area or Completion */}
        {currentQuestion ? (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-start gap-2 mb-3 text-sm text-gray-600">
              <FaLightbulb className="w-4 h-4 mt-0.5 text-yellow-500" />
              <p>
                Take your time and provide detailed, thoughtful answers. Press
                Enter to submit, Shift+Enter for new line.
              </p>
            </div>

            <div className="relative">
              <textarea
                ref={textareaRef}
                className="w-full border-2 border-gray-300 rounded-xl p-4 pr-14 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none min-h-[120px] max-h-[300px]"
                placeholder="Type your answer here..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isSubmitting}
              />

              <button
                onClick={submitAnswer}
                disabled={!answer.trim() || isSubmitting}
                className="absolute bottom-4 right-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-3 rounded-xl hover:shadow-lg transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <FaPaperPlane className="w-5 h-5" />
                )}
              </button>
            </div>

            <div className="mt-3 text-sm text-gray-500">
              {answer.length} characters
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg border-2 border-green-200 p-8 text-center animate-fade-in">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaCheckCircle className="w-8 h-8 text-white" />
            </div>

            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Interview Complete! 🎉
            </h2>
            <p className="text-gray-600 mb-6">
              Great job! You've answered all {questions.length} questions. Let's
              see how you performed.
            </p>

            <Link
              href={`/interviews/${interviewId}/feedback`}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
            >
              <FaChartLine className="w-5 h-5" />
              <span>View Your Feedback</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default InterviewChat;
