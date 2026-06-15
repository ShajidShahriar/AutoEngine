"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IoCarOutline, IoSend, IoCheckmarkCircleOutline } from "react-icons/io5";
import { apiPost } from "@/lib/api-client";
import type { NewsletterSubscribeResponse } from "@/types/newsletter.types";


export function Footer() {
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [emailValue, setEmailValue] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailValue.trim() || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const response = await apiPost<NewsletterSubscribeResponse>(
        "/newsletter",
        { email: emailValue }
      );

      if (response.success) {
        setEmailSubscribed(true);
        setTimeout(() => {
          setEmailSubscribed(false);
          setEmailValue("");
        }, 5000);
      }
    } catch {
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer
      className="bg-[#1b1b1f] text-white border-t border-zinc-800"
      id="app-footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-black">
                <IoCarOutline className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold tracking-tight font-serif">
                Auto
                <span className="text-zinc-400 font-light">Engine</span>
              </span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
              The premier virtual showroom and digital purchase hub for
              state-of-the-art vehicles from the globe&apos;s finest marques.
              Experience automobile retail, engineered for perfection.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-400" />
              <span className="text-[9px] uppercase tracking-widest text-zinc-500 font-bold font-sans">
                Online Inventory Authorized
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-xs font-bold text-zinc-200 uppercase tracking-widest mb-4 font-sans">
              Authorized Showroom
            </h3>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <Link
                  href="/"
                  className="hover:text-white transition-colors font-medium"
                >
                  Explore Catalog
                </Link>
              </li>
              <li>
                <Link
                  href="/sell"
                  className="hover:text-white transition-colors font-medium"
                >
                  Value & Sell Car
                </Link>
              </li>
              <li>
                <Link
                  href="/checkout"
                  className="hover:text-white transition-colors font-medium"
                >
                  Design Lab & Configurator
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors font-medium"
                >
                  About Our Team
                </Link>
              </li>
            </ul>
          </div>

          {/* System Certifications */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-zinc-200 uppercase tracking-widest font-sans">
              Digital Rigor
            </h3>
            <ul className="text-xs text-zinc-400 space-y-2">
              <li className="flex items-center gap-2">
                <span className="text-[10px] text-zinc-300 font-semibold font-sans">
                  M3
                </span>
                <span>Minimalist Architecture</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[10px] text-zinc-300 font-semibold font-sans">
                  SEC
                </span>
                <span>Encrypted Checkouts Only</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[10px] text-zinc-300 font-semibold font-sans">
                  VIN
                </span>
                <span>Automated Database Matcher</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Input */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-zinc-200 uppercase tracking-widest font-sans">
              Stay in the Loop
            </h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Subscribe to lookups on incoming luxury allocations, electric
              announcements, and instant valuations.
            </p>
            {emailSubscribed ? (
              <div className="p-3 border-b border-zinc-500 flex items-center gap-2 text-zinc-300 text-xs font-medium animate-in zoom-in-95 duration-200">
                <IoCheckmarkCircleOutline className="w-4 h-4 shrink-0" />
                <span>Subscription recorded successfully!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-1.5 border-b border-zinc-600 pb-1">
                <input
                  type="email"
                  required
                  placeholder="shajid.shahriar@example.com"
                  value={emailValue}
                  onChange={(e) => setEmailValue(e.target.value)}
                  className="bg-transparent text-white px-2 py-2 text-xs flex-1 focus:outline-none placeholder-zinc-500"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="text-zinc-400 hover:text-white transition-colors p-2 flex items-center justify-center disabled:opacity-50"
                >
                  <IoSend className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-zinc-800/80 my-10" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
          <p>
            © {new Date().getFullYear()} Shajid Shahriar. All Rights Reserved.
            Not a real dealer.
          </p>
          <div className="flex items-center gap-6 font-medium">
            <a href="#privacy" className="hover:text-zinc-300">
              Privacy Charter
            </a>
            <a href="#terms" className="hover:text-zinc-300">
              Digital Terms
            </a>
            <a href="#compliance" className="hover:text-zinc-300">
              Regulatory Certifications
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
