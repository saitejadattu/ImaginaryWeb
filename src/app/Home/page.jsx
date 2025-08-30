"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-purple-600 to-indigo-800 text-white px-6">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl">
        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl font-bold mb-6 animate-fade-in">
          Build Modern Web Experiences with{" "}
          <span className="text-yellow-400">Next.js</span>
        </h1>

        {/* Subtext */}
        <p
          className="text-lg sm:text-xl text-gray-200 mb-8 animate-fade-in"
          style={{ animationDelay: "0.3s" }}
        >
          We craft scalable, responsive, and fast applications with the latest
          technologies. Let’s bring your ideas to life.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in"
          style={{ animationDelay: "0.6s" }}
        >
          {/* Primary button */}
          <Link
            href="/contact"
            className="inline-flex items-center px-6 py-3 bg-yellow-400 text-black font-semibold rounded-xl shadow-md hover:bg-yellow-300 transition"
          >
            Start Your Project
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>

          {/* Secondary button */}
          <Link
            href="/services"
            className="inline-flex items-center px-6 py-3 border border-yellow-400 text-yellow-400 font-semibold rounded-xl hover:bg-yellow-400/10 transition"
          >
            <Play className="w-5 h-5 mr-2" />
            View Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}
