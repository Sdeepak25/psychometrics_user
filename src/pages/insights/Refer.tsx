import React, { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function Refer() {
  const [refLink] = useState("http://localhost:8080/insights/Refer");
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(refLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error("copy failed", e);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto p-6">
        <h2 className="text-3xl text-center font-extrabold text-orange-500">REFER A FRIEND</h2>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 flex items-center gap-6 h-full">
            <div className="w-28 h-28 rounded-md flex items-center justify-center bg-gray-50 border">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 12a4 4 0 100-8 4 4 0 000 8z" fill="#FFD59E" />
                <path d="M2 20a8 8 0 0116 0H2z" fill="#E1E7F0" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold">Share with your friends</h3>
              <p className="text-sm text-gray-500 mt-2">Invite friends and earn rewards when they sign up.</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 flex items-center gap-6 h-full">
            <div className="w-28 h-28 rounded-md flex items-center justify-center bg-gray-50 border">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 11v6a2 2 0 002 2h14a2 2 0 002-2v-6" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M7 11V7a5 5 0 0110 0v4" stroke="#F97316" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="18" cy="7" r="3" fill="#FFD59E" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold">Get 100 Coins for every user!</h3>
              <p className="text-sm text-gray-500 mt-2">Every successful referral rewards you with 100 coins.</p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="bg-white rounded-lg shadow p-6 h-full">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-gradient-to-b from-purple-200 to-purple-100 rounded-md">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <ellipse cx="12" cy="9" rx="6" ry="3" fill="#7C3AED" />
                  <path d="M6 9v6c0 1.657 2.686 3 6 3s6-1.343 6-3V9" fill="#6D28D9" />
                </svg>
              </div>
              <div>
                <h4 className="text-lg font-bold">Coin Balance</h4>
                <div className="mt-2 flex items-end gap-3">
                  <span className="text-3xl font-extrabold">0</span>
                  <span className="text-sm text-gray-500">Total coins earned so far: 0</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 h-full">
            <h4 className="text-lg font-bold">Your Referral Link</h4>
            <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-3">
              <input readOnly value={refLink} className="flex-1 border rounded px-3 py-2 text-sm bg-gray-50" />
              <button onClick={copyLink} className="px-4 py-2 bg-blue-600 text-white rounded text-sm">
                {copied ? "Copied" : "Copy Link"}
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-3">Share this link with your friends. When they signup, you get 100 coins.</p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold text-indigo-400">REFERRAL HISTORY</h3>
          <div className="mt-6 flex justify-center">
            <div className="w-64 h-48 bg-white rounded-lg shadow flex flex-col items-center justify-center p-4">
              <svg width="96" height="96" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 7h18M3 12h12M3 17h18" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="text-sm text-gray-500 mt-3">No referrals yet — share your link to get started!</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
