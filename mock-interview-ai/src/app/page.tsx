import Image from "next/image";
import Link from "next/link";
import Navbar from "../components/Navbar";
import {
  FaRocket,
  FaBrain,
  FaComments,
  FaChartLine,
  FaStar,
  FaCheckCircle,
} from "react-icons/fa";
import { HiSparkles, HiLightningBolt } from "react-icons/hi";
import InterviewChat from "@/components/InterviewChat";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <HiSparkles className="w-4 h-4" />
            <span>AI-Powered Interview Practice</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Master Your Next Interview
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mt-2">
              with AI Coaching
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Practice with real interview questions, get instant AI feedback, and
            build confidence before your big day.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/interviews/new"
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
            >
              <FaRocket className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Start Free Interview
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center gap-2 bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-200 border border-gray-200"
            >
              <HiLightningBolt className="w-5 h-5 text-indigo-600" />
              See How It Works
            </Link>
          </div>

          {/* Hero Image */}
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-2xl blur-3xl opacity-20"></div>
            {/* <Image
              src="/interview-illustration.png"
              alt="Mock Interview Platform"
              width={800}
              height={500}
              className="relative mx-auto rounded-2xl shadow-2xl"
            /> */}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-12 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-1">
                10k+
              </div>
              <div className="text-gray-600 text-sm">Interviews Completed</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-1">95%</div>
              <div className="text-gray-600 text-sm">Success Rate</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-1">
                500+
              </div>
              <div className="text-gray-600 text-sm">Companies Covered</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-1">
                4.9/5
              </div>
              <div className="text-gray-600 text-sm">User Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-gray-600">
            Powerful features designed to prepare you for any interview
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-indigo-200">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <FaBrain className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Smart Questions
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Get tailored interview questions based on your role, experience
              level, and target company. Our AI adapts to your needs.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-purple-200">
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <FaComments className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Interactive Practice
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Experience realistic interview scenarios with our chat-like
              interface. Practice as if you're in a real interview room.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-indigo-200">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <FaChartLine className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Detailed Feedback
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Receive comprehensive AI-powered analysis of your answers with
              actionable suggestions for improvement.
            </p>
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div className="bg-gradient-to-br from-indigo-600 to-purple-700 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                Why Choose Our Platform?
              </h2>
              <div className="space-y-4">
                {[
                  "Practice unlimited interviews anytime, anywhere",
                  "Get instant feedback on your answers",
                  "Track your progress over time",
                  "Build confidence before the real thing",
                  "Access industry-specific questions",
                  "Learn from detailed performance analytics",
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <FaCheckCircle className="w-6 h-6 text-indigo-200 flex-shrink-0 mt-0.5" />
                    <span className="text-white text-lg">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <div className="flex items-center gap-3 mb-6">
                  <FaStar className="w-6 h-6 text-yellow-300" />
                  <FaStar className="w-6 h-6 text-yellow-300" />
                  <FaStar className="w-6 h-6 text-yellow-300" />
                  <FaStar className="w-6 h-6 text-yellow-300" />
                  <FaStar className="w-6 h-6 text-yellow-300" />
                </div>
                <p className="text-white text-lg mb-4 italic">
                  "This platform helped me land my dream job! The AI feedback
                  was incredibly detailed and helped me improve my answers
                  significantly."
                </p>
                <p className="text-indigo-200 font-semibold">
                  - Sarah Chen, Software Engineer
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          Ready to Ace Your Interview?
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Join thousands of successful candidates who prepared with us
        </p>
        <Link
          href="/interviews/new"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-5 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 text-lg"
        >
          <FaRocket className="w-5 h-5" />
          Get Started for Free
        </Link>
      </div>
    </div>
  );
}
