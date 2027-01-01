"use client";

import React from "react";
import { Smartphone, Globe, Settings } from "lucide-react";
import { benefitsData } from "@/data/siteData";

export default function BenefitsSection() {
  const { instructors, learners, industry } = benefitsData;

  return (
    <section id="benefits" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {/* Column 1: Driving Instructors */}
          <div className="flex flex-col rounded-2xl border border-slate-100 bg-slate-50/50 p-7 shadow-sm">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 text-blue-600 mb-4">
                <Smartphone className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                {instructors.title}
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-blue-600">
                {instructors.subtitle}
              </p>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {instructors.intro}
              </p>
            </div>

            <ul className="space-y-2.5 text-sm text-slate-600 flex-1">
              {instructors.points.map((item) => (
                <li key={item.label} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-blue-600 font-bold mt-0.5">•</span>
                  <span>
                    <strong className="text-slate-900">{item.label}</strong> –{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-slate-200 text-center">
              <h3 className="text-sm font-bold text-slate-900">
                {instructors.closingTitle}
              </h3>
              <p className="mt-1 text-xs italic text-slate-500 leading-relaxed">
                {instructors.closingTagline}
              </p>
            </div>
          </div>

          {/* Column 2: Learner Drivers */}
          <div className="flex flex-col rounded-2xl border border-slate-100 bg-slate-50/50 p-7 shadow-sm">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 mb-4">
                <Globe className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                {learners.title}
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-indigo-600">
                {learners.subtitle}
              </p>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                {learners.intro}
              </p>
            </div>

            <ul className="space-y-2.5 text-sm text-slate-600 flex-1">
              {learners.points.map((item) => (
                <li key={item.label} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-indigo-600 font-bold mt-0.5">•</span>
                  <span>
                    <strong className="text-slate-900">{item.label}</strong> –{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-slate-200 text-center">
              <h3 className="text-sm font-bold text-slate-900">
                {learners.closingTitle}
              </h3>
              <p className="mt-1 text-xs italic text-slate-500 leading-relaxed">
                {learners.closingTagline}
              </p>
            </div>
          </div>

          {/* Column 3: Driving Industry */}
          <div className="flex flex-col rounded-2xl border border-slate-100 bg-slate-50/50 p-7 shadow-sm">
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 mb-4">
                <Settings className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                {industry.title}
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-emerald-600">
                {industry.subtitle}
              </p>
            </div>

            <div className="space-y-3 text-sm text-slate-600 leading-relaxed mb-5">
              {industry.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <h3 className="text-sm font-bold text-slate-900 mb-3">
              {industry.pointsHeading}
            </h3>

            <ul className="space-y-2.5 text-sm text-slate-600 flex-1">
              {industry.points.map((item) => (
                <li key={item.label} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-emerald-600 font-bold mt-0.5">•</span>
                  <span>
                    <strong className="text-slate-900">{item.label}</strong> –{" "}
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-slate-200 text-center">
              <h3 className="text-sm font-bold text-slate-900">
                {industry.closingTitle}
              </h3>
              <p className="mt-1 text-xs italic text-slate-500 leading-relaxed">
                {industry.closingTagline}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}