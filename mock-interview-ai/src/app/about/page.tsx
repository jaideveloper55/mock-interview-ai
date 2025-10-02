"use client";
import React from "react";
import Link from "next/link";
import {
  FaRocket,
  FaBrain,
  FaUsers,
  FaChartLine,
  FaCheckCircle,
  FaLightbulb,
  FaHeart,
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";
import { HiSparkles } from "react-icons/hi";

const About = () => {
  const features = [
    {
      icon: FaBrain,
      title: "AI-Powered Questions",
      description:
        "Our advanced AI generates tailored interview questions based on your role, experience level, and industry.",
    },
    {
      icon: FaChartLine,
      title: "Detailed Analytics",
      description:
        "Get comprehensive feedback with performance metrics, strengths analysis, and actionable improvement suggestions.",
    },
    {
      icon: FaUsers,
      title: "Real Interview Experience",
      description:
        "Practice in a realistic interview environment that simulates actual interview conditions and scenarios.",
    },
    {
      icon: FaLightbulb,
      title: "Personalized Learning",
      description:
        "Adaptive learning paths that focus on your weak areas and help you improve with targeted practice.",
    },
  ];

  const stats = [
    { number: "10,000+", label: "Interviews Completed" },
    { number: "95%", label: "Success Rate" },
    { number: "500+", label: "Companies Covered" },
    { number: "4.9/5", label: "User Satisfaction" },
  ];

  const values = [
    {
      icon: FaHeart,
      title: "User-Centric",
      description: "We put your success first in everything we build.",
    },
    {
      icon: FaCheckCircle,
      title: "Quality Focus",
      description: "High-quality questions and feedback you can trust.",
    },
    {
      icon: FaLightbulb,
      title: "Innovation",
      description: "Constantly improving with the latest AI technology.",
    },
  ];

  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "AI Engineer",
      image: "👩‍💻",
    },
    {
      name: "Michael Chen",
      role: "Product Designer",
      image: "👨‍🎨",
    },
    {
      name: "Emily Rodriguez",
      role: "Software Engineer",
      image: "👩‍💼",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
            <HiSparkles className="w-4 h-4" />
            <span>About MockInterviewAI</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Empowering Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mt-2">
              Interview Success
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            We're on a mission to help professionals ace their interviews with
            AI-powered practice sessions, personalized feedback, and
            comprehensive preparation tools.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/interviews/new"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
            >
              <FaRocket className="w-5 h-5" />
              Start Practicing
            </Link>
            <Link
              href="#features"
              className="inline-flex items-center gap-2 bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all border border-gray-200"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-indigo-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Our Story Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                MockInterviewAI was born from a simple observation: job
                interviews are stressful, and practice makes perfect. But
                finding someone to practice with is hard, and traditional
                resources don't provide the personalized feedback needed to
                truly improve.
              </p>
              <p>
                We created an AI-powered platform that gives you unlimited
                practice opportunities with instant, detailed feedback. Whether
                you're a fresh graduate or a seasoned professional, our platform
                adapts to your needs and helps you build confidence.
              </p>
              <p>
                Today, we're proud to have helped thousands of professionals
                land their dream jobs by providing them with the tools and
                confidence they need to succeed in interviews.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-2xl blur-3xl opacity-20"></div>
            <div className="relative bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 text-white shadow-2xl">
              <HiSparkles className="w-12 h-12 mb-4" />
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-indigo-100 leading-relaxed">
                To democratize interview preparation by making high-quality,
                personalized practice accessible to everyone, regardless of
                their background or resources.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Makes Us Different
            </h2>
            <p className="text-lg text-gray-600">
              Cutting-edge technology meets practical interview preparation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-50 to-gray-100 p-6 rounded-2xl border border-gray-200 hover:shadow-xl transition-all hover:-translate-y-1"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
          <p className="text-lg text-gray-600">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border-2 border-gray-200 text-center hover:border-indigo-300 transition-all"
              >
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-gradient-to-br from-indigo-50 to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600">
              Passionate people building the future of interview preparation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition-all"
              >
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-indigo-600 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-indigo-100">
            Join thousands of professionals who are acing their interviews with
            MockInterviewAI
          </p>
          <Link
            href="/interviews/new"
            className="inline-flex items-center gap-2 bg-white text-indigo-600 px-10 py-5 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all text-lg"
          >
            <FaRocket className="w-5 h-5" />
            Start Your Free Interview
          </Link>
        </div>
      </div>

      {/* Footer Section */}
      <div className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <HiSparkles className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">MockInterviewAI</span>
              </div>
              <p className="text-gray-400 text-sm">
                Empowering professionals to ace their interviews with AI-powered
                practice and feedback.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <Link
                  href="/"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/interviews/new"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  Start Interview
                </Link>
                <Link
                  href="/about"
                  className="block text-gray-400 hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Connect With Us</h4>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <FaTwitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <FaLinkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <FaGithub className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>© 2025 MockInterviewAI. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
