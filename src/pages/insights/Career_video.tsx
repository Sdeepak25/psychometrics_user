import React from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";

// Robust YouTube ID extractor (TypeScript)
export const getYouTubeID = (input: string): string => {
  if (!input) return "";

  // Trim whitespace
  const str = input.trim();

  // If it looks like a full URL, try URL parsing first
  try {
    // If input doesn't include a protocol, URL will throw; handle later
    if (str.startsWith("http") || str.startsWith("//")) {
      const u = new URL(str.startsWith("//") ? "https:" + str : str);

      // youtu.be short links: https://youtu.be/ID
      if (u.hostname.includes("youtu.be")) {
        return u.pathname.slice(1).split(/[?&]/)[0];
      }

      // youtube.com/watch?v=ID
      if (u.searchParams.has("v")) {
        return (u.searchParams.get("v") || "").split(/[?&]/)[0];
      }

      // /embed/ID or other path-based IDs
      const parts = u.pathname.split("/").filter(Boolean);
      if (parts.length) {
        const last = parts.pop() || "";
        return last.split(/[?&]/)[0];
      }
    }
  } catch (e) {
    // fall through to fallback parsing below
  }

  // Fallback string parsing (handles cases like:
  // "vB0V3iCSzQw&list=..." or "watch?v=vB0V3iCSzQw&..."
  // or "v=ID" or plain "ID")
  // 1) If contains "v=" (e.g. "watch?v=ID" or "v=ID&..."), extract after v=
  const vMatch = str.match(/v=([^&]+)/);
  if (vMatch && vMatch[1]) return vMatch[1];

  // 2) If contains "youtu.be/" token inside the string (no protocol)
  const shortMatch = str.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch && shortMatch[1]) return shortMatch[1];

  // 3) If contains "embed/" token
  const embedMatch = str.match(/embed\/([^?&]+)/);
  if (embedMatch && embedMatch[1]) return embedMatch[1];

  // 4) Otherwise, split by common separators and return the first token
  //    This covers "vB0V3iCSzQw&list=..." and even "vB0V3iCSzQw?si=..."
  const token = str.split(/[?&]/)[0];

  // if token still contains "watch=" or "watch?v=" fragments, strip known prefixes
  return token.replace(/^.*watch\?v=/, "").replace(/^v=/, "");
};

// ✔ Generate YouTube Thumbnail URL
const getYouTubeThumbnail = (videoUrl: string): string => {
  const id = getYouTubeID(videoUrl);
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
};

// Video list (no thumbnail needed)
const videos = [
  {
    id: "1",
    title: "Workshop on Electronic Music | Piran Irani",
    videoUrl: "https://www.youtube.com/embed/gZYfglxhOGo",
  },
  {
    id: "2",
    title: "Lean Writing & Storytelling | Abhijit Chakraborty",
    videoUrl: "https://www.youtube.com/embed/fCf1jOPa7FQ",
  },
  {
    id: "3",
    title: "Learn Music | Resul Pookutty",
    videoUrl: "https://www.youtube.com/embed/1a5nyrMtRsk",
  },
  {
    id: "4",
    title: "An Art of Anchoring | Dr. Gulshan Sharma",
    videoUrl: "https://www.youtube.com/embed/vB0V3iCSzQw&list=RDGMEMYH9CUrFO7CfLJpaD7UR85wVM1a5nyrMtRsk&index=11",
  },
  {
    id: "5",
    title: "Careers in Animation | VFX & Gaming",
    videoUrl: "https://www.youtube.com/embed/https://www.youtube.com/watch?v=MDrsQMTbOuw&list=RDMDrsQMTbOuw&start_radio=1",
  },
  {
    id: "6",
    title: "Motivational speaker Mr. Ajith Kolady",
    videoUrl: "https://www.youtube.com/embed/yr5BMUDjixY&list=RDyr5BMUDjixY&start_radio=1",
  },
];

const CareerVideos: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-2xl font-semibold text-gray-900">Career Videos</h1>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((v) => {
            const thumbnail = getYouTubeThumbnail(v.videoUrl);

            return (
              <Link
                key={v.id}
                to={`/insights/CareerVideo/${v.id}`}
                className="group block"
              >
                <div className="relative rounded-xl overflow-hidden shadow-md bg-black">
                  <img
                    src={thumbnail}
                    className="w-full h-48 object-cover"
                    alt={v.title}
                  />

                  <div className="absolute right-4 bottom-4 w-11 h-11 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg">
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>

                <h3 className="mt-3 text-sm font-semibold text-gray-800">
                  {v.title}
                </h3>
              </Link>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CareerVideos;
