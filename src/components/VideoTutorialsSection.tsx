"use client";

import React from "react";
import {  tutorialVideos, TutorialVideo } from "@/data/siteData";

interface VideoTutorialsSectionProps {
  videos?: TutorialVideo[];
}

function VideoGrid({
  items,
  accentColor,
}: {
  items: TutorialVideo[];
  accentColor: "emerald" | "blue";
}) {
  const badgeClasses =
    accentColor === "emerald"
      ? "bg-emerald-500 text-white"
      : "bg-blue-600 text-white";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {items.map((video, index) => (
        <div key={video.id} className="flex flex-col items-center text-center">
          <div className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-neutral-900 shadow-md">
            <span
              className={`absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full text-xs font-semibold shadow ${badgeClasses}`}
            >
              Step {index + 1}
            </span>
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
            />
          </div>

          <h4 className="mt-4 text-base font-bold text-slate-900 leading-snug">
            {video.title}
          </h4>
          <p className="mt-2 text-sm text-slate-500 leading-relaxed">
            {video.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function VideoTutorialsSection({
  videos = tutorialVideos,
}: VideoTutorialsSectionProps) {
  const learnerVideos = videos.filter((v) => v.category === "Learner");
  const instructorVideos = videos.filter((v) => v.category === "Instructor");

  return (
    <section id="demo" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Section Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-slate-900">
            {/* {demoData.heading} */}
          </h2>
          {/* <p className="mt-2 text-slate-500">{demoData.description}</p> */}
        </div>

        {/* 1. Learner Section (Top) */}
        <div className="mb-16">
          <div className="flex flex-col items-center text-center mb-8">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-100 text-emerald-700 mb-2">
              Learner Guide
            </span>
            <h3 className="text-2xl font-bold text-slate-900">
              For Learner Drivers
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Step-by-step tutorials from registration to booking your driving lessons
            </p>
          </div>

          <VideoGrid items={learnerVideos} accentColor="emerald" />
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200 my-12" />

        {/* 2. Instructor Section (Bottom) */}
        <div>
          <div className="flex flex-col items-center text-center mb-8">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-100 text-blue-700 mb-2">
              Instructor Guide
            </span>
            <h3 className="text-2xl font-bold text-slate-900">
              For Driving Instructors (ADI / PDI)
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Complete walkthrough from verification and profile setup to conducting lessons
            </p>
          </div>

          <VideoGrid items={instructorVideos} accentColor="blue" />
        </div>
      </div>
    </section>
  );
}