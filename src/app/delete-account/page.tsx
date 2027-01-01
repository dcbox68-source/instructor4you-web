"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Mail,
  Smartphone,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/data/siteData";

export default function DeleteAccountPage() {
  const [accountType, setAccountType] = useState<"Learner" | "Instructor">(
    "Learner"
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!confirmed) return;

    const subject = encodeURIComponent(
      `Account Deletion Request (${accountType}) - ${fullName}`
    );
    const body = encodeURIComponent(
      `Hello Instructor4you Support Team,\n\n` +
        `Please permanently delete my Instructor4you account and associated personal data.\n\n` +
        `Account Type: ${accountType}\n` +
        `Full Name: ${fullName}\n` +
        `Registered Email: ${email}\n` +
        `Registered Phone: ${phone}\n` +
        `Reason (Optional): ${reason || "Not specified"}\n\n` +
        `I understand that account deletion is permanent and cannot be undone.`
    );

    setSubmitted(true);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-white text-[#6B7280] flex flex-col">
      {/* HEADER */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="w-11 h-11 rounded-md bg-black text-white flex flex-col items-center justify-center shrink-0 shadow-sm"
            >
              <span className="text-base font-bold leading-none">
                {siteConfig.shortMark}
              </span>
              <span className="text-[6px] tracking-tight text-gray-300 mt-0.5">
                Instructor4U
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-[#4B5563]">
              <Link href="/" className="hover:text-[#1E2538] transition-colors">
                Home
              </Link>
              <Link
                href="/privacy-policy"
                className="hover:text-[#1E2538] transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-and-conditions"
                className="hover:text-[#1E2538] transition-colors"
              >
                Terms &amp; Conditions
              </Link>
            </nav>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#1E2538] hover:text-[#2D7CF6] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 py-12 md:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Title Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-red-50 text-red-600 mb-4">
              <Trash2 className="w-7 h-7" />
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-[#1E2538]">
              Delete Your Account
            </h1>
            <p className="mt-3 text-sm text-[#6B7280] max-w-2xl mx-auto leading-relaxed">
              Manage your personal data and request permanent deletion of your{" "}
              <strong className="text-[#1E2538]">{siteConfig.brandName}</strong>{" "}
              Learner or Driving Instructor account.
            </p>
          </div>

          {/* 2 Ways to Delete Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="rounded-2xl border border-gray-100 bg-[#F9FAFB] p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2D7CF6] flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-[#1E2538]">
                  Option 1: Delete Inside the App
                </h2>
              </div>
              <ol className="space-y-2 text-xs text-[#6B7280] leading-relaxed list-decimal list-inside">
                <li>
                  Open the <strong>Instructor4you</strong> mobile app on iOS or
                  Android.
                </li>
                <li>
                  Go to <strong>Profile / Account Settings</strong>.
                </li>
                <li>
                  Tap <strong>Delete Account</strong> and confirm your request.
                </li>
              </ol>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-[#F9FAFB] p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#10C48B] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h2 className="text-base font-bold text-[#1E2538]">
                  What Data Is Deleted &amp; Retained
                </h2>
              </div>
              <ul className="space-y-2 text-xs text-[#6B7280] leading-relaxed">
                <li>
                  <strong className="text-[#1E2538]">Deleted:</strong> Profile
                  details, phone number, photo, uploaded driving licence/badge/DBS
                  documents, and lesson messages.
                </li>
                <li>
                  <strong className="text-[#1E2538]">Retained:</strong> Basic
                  payment/invoice records required by UK tax and financial
                  regulations (unlinked from active profile).
                </li>
                <li>
                  <strong className="text-[#1E2538]">Timeframe:</strong> Web
                  requests are verified and completed within{" "}
                  <strong>7&ndash;30 days</strong>.
                </li>
              </ul>
            </div>
          </div>

          {/* Option 2: Web Request Form */}
          <div className="rounded-3xl border border-gray-200 bg-white p-6 sm:p-10 shadow-sm">
            <h2 className="text-xl font-bold text-[#1E2538]">
              Option 2: Request Account Deletion Online
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-[#6B7280]">
              If you no longer have access to the mobile app, submit this form
              or email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-[#2D7CF6] font-medium hover:underline"
              >
                {siteConfig.email}
              </a>{" "}
              from your registered email address.
            </p>

            {submitted ? (
              <div className="mt-8 rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#10C48B] mx-auto mb-3" />
                <h3 className="text-base font-bold text-[#1E2538]">
                  Deletion Request Prepared
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#6B7280] max-w-lg mx-auto leading-relaxed">
                  Your email app should open with your pre-filled deletion
                  request to <strong>{siteConfig.email}</strong>. Please send
                  that email so our support team can verify your identity and
                  permanently remove your account within 7&ndash;30 days.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-full border border-gray-300 text-xs font-semibold text-[#1E2538] hover:bg-gray-50 transition-colors"
                  >
                    Edit Request
                  </button>
                  <Link
                    href="/"
                    className="px-5 py-2.5 rounded-full bg-[#2D7CF6] text-white text-xs font-semibold hover:bg-[#1E67DB] transition-colors"
                  >
                    Return Home
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {/* Account Type */}
                <div>
                  <label className="block text-xs font-semibold text-[#1E2538] mb-2">
                    Account Type
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(["Learner", "Instructor"] as const).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setAccountType(type)}
                        className={`py-2.5 px-4 rounded-xl text-xs font-semibold border transition-all ${
                          accountType === type
                            ? "border-[#2D7CF6] bg-blue-50 text-[#2D7CF6]"
                            : "border-gray-200 text-[#6B7280] hover:border-gray-300"
                        }`}
                      >
                        {type === "Learner"
                          ? "Learner Driver"
                          : "Driving Instructor (ADI/PDI)"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold text-[#1E2538] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-[#1E2538] focus:outline-none focus:border-[#2D7CF6]"
                  />
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#1E2538] mb-1.5"
                    >
                      Registered Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-[#1E2538] focus:outline-none focus:border-[#2D7CF6]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#1E2538] mb-1.5"
                    >
                      Registered Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+44 7XXX XXXXXX"
                      className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-[#1E2538] focus:outline-none focus:border-[#2D7CF6]"
                    />
                  </div>
                </div>

                {/* Optional Reason */}
                <div>
                  <label
                    htmlFor="reason"
                    className="block text-xs font-semibold text-[#1E2538] mb-1.5"
                  >
                    Reason for Deletion (Optional)
                  </label>
                  <textarea
                    id="reason"
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Let us know why you are leaving (optional)"
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-[#1E2538] focus:outline-none focus:border-[#2D7CF6]"
                  />
                </div>

                {/* Warning Box + Confirmation Checkbox */}
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-900 leading-relaxed">
                    Deleting your account is permanent. Your profile, lesson
                    history, progress cards, and uploaded verification documents
                    cannot be recovered once deleted.
                  </p>
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={confirmed}
                    onChange={(e) => setConfirmed(e.target.checked)}
                    className="mt-1 rounded border-gray-300 text-[#2D7CF6] focus:ring-[#2D7CF6]"
                  />
                  <span className="text-xs text-[#4B5563] leading-relaxed">
                    I confirm that I am the owner of this account and request
                    permanent deletion of my {siteConfig.brandName} account and
                    personal data.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-xs font-semibold shadow-sm transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  Submit Deletion Request
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 py-6 text-center text-xs text-[#6B7280]">
        <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-center gap-4">
          <span>&copy; 2027 {siteConfig.brandName}. All rights reserved.</span>
          <span className="text-gray-300">|</span>
          <a
            href={`mailto:${siteConfig.email}`}
            className="hover:text-[#1E2538]"
          >
            {siteConfig.email}
          </a>
          <span className="text-gray-300">|</span>
          <Link href="/privacy-policy" className="hover:text-[#1E2538]">
            Privacy Policy
          </Link>
        </div>
      </footer>
    </div>
  );
}