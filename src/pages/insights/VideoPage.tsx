import React, { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useToast } from "@/hooks/use-toast";

type Video = {
  id: string;
  title: string;
  videoUrl: string;
  thumbnail?: string;
  description?: string;
};

export const getYouTubeID = (input: string): string => {
  if (!input) return "";

  const str = input.trim();

  try {
    if (str.startsWith("http") || str.startsWith("//")) {
      const u = new URL(str.startsWith("//") ? "https:" + str : str);

      if (u.hostname.includes("youtu.be")) {
        return u.pathname.slice(1).split(/[?&]/)[0];
      }

      if (u.searchParams.has("v")) {
        return (u.searchParams.get("v") || "").split(/[?&]/)[0];
      }

      const parts = u.pathname.split("/").filter(Boolean);
      if (parts.length) {
        const last = parts.pop() || "";
        return last.split(/[?&]/)[0];
      }
    }
  } catch {
    // fall through
  }

  const vMatch = str.match(/v=([^&]+)/);
  if (vMatch && vMatch[1]) return vMatch[1];

  const shortMatch = str.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch && shortMatch[1]) return shortMatch[1];

  const embedMatch = str.match(/embed\/([^?&]+)/);
  if (embedMatch && embedMatch[1]) return embedMatch[1];

  const token = str.split(/[?&]/)[0];
  return token.replace(/^.*watch\?v=/, "").replace(/^v=/, "");
};

const getYouTubeThumbnail = (videoUrl: string): string => {
  const id = getYouTubeID(videoUrl);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : "/images/default-thumb.jpg";
};

export const getValidYouTubeEmbedUrl = (input: string): string => {
  const id = getYouTubeID(input);
  if (!id) return "";

  const query = input.includes("?") ? input.split("?")[1] : "";

  return query
    ? `https://www.youtube.com/embed/${id}?${query}`
    : `https://www.youtube.com/embed/${id}`;
};

const videos: Video[] = [
  {
    id: "1",
    title: "Workshop on Electronic Music | Piran Irani",
    videoUrl: getValidYouTubeEmbedUrl("https://www.youtube.com/embed/gZYfglxhOGo"),
    description:"This workshop covers the basics of electronic music production, workflows, and demo projects. \n\nTimestamps:\n00:00 Intro\n03:12 Synth basics\n15:40 Mixing tips\n\nLinks: https://example.com/resources",
  },
  {
    id: "2",
    title: "Lean Writing & Storytelling | Abhijit Chakraborty",
    videoUrl: getValidYouTubeEmbedUrl("https://www.youtube.com/embed/fCf1jOPa7FQ"),
    description: "This is a sample description for the video — Workshop on Electronic Music by Piran Irani. Replace this with real description pulled from your API. This area can include timestamps, speakers, resource links and any other metadata you want to show to the user."
  },
  {
    id: "3",
    title: "Learn Music | Resul Pookutty",
    videoUrl: getValidYouTubeEmbedUrl("https://www.youtube.com/embed/1a5nyrMtRsk"),
    description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nemo eveniet quibusdam adipisci iure deleniti aut! Laudantium odit suscipit itaque. Quidem suscipit eos architecto a corrupti omnis placeat nihil laboriosam rem."
  },
  {
    id: "4",
    title: "An Art of Anchoring | Dr. Gulshan Sharma",
    videoUrl: getValidYouTubeEmbedUrl("https://www.youtube.com/embed/vB0V3iCSzQw&list=RDGMEMYH9CUrFO7CfLJpaD7UR85wVM1a5nyrMtRsk&index=11"),
    description: "This is a sample description for the video — Workshop on Electronic Music by Piran Irani."

  },
  {
    id: "5",
    title: "Careers in Animation | VFX & Gaming",
    videoUrl: getValidYouTubeEmbedUrl("https://www.youtube.com/watch?v=MDrsQMTbOuw"),
    description: "Replace this with real description pulled from your API. This area can include timestamps, speakers, resource links and any other metadata you want to show to the user."
  },
  {
    id: "6",
    title: "Motivational speaker Mr. Ajith Kolady",
    videoUrl: getValidYouTubeEmbedUrl("https://www.youtube.com/embed/yr5BMUDjixY&list=RDyr5BMUDjixY&start_radio=1"),
  },
];

const VideoPage: React.FC = () => {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";

  const video = useMemo(() => videos.find((v) => v.id === id), [id]);
  const related = useMemo(() => videos.filter((v) => v.id !== id), [id]);

  const [liked, setLiked] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);

  if (!video) {
    return (
      <DashboardLayout>
        <div className="p-6 max-w-7xl mx-auto">
          <p className="text-gray-500">Video not found.</p>
        </div>
      </DashboardLayout>
    );
  }
  const { toast } = useToast();
  const thumbnail = video.thumbnail ?? getYouTubeThumbnail(video.videoUrl);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="text-sm text-gray-500 mb-4 flex items-center gap-2">
            <Link to="/insights/CareerVideo" className="hover:underline">
              Video Library
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-700 truncate">{video.title}</span>
          </div>

          <div className="bg-black rounded-lg overflow-hidden shadow-md">
            <div className="w-full aspect-video">
              <iframe
                src={video.videoUrl}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h2 className="text-lg font-semibold text-gray-900">{video.title}</h2>
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  try {
                    navigator.clipboard.writeText(window.location.href);
                    toast({
                      title: "Success",
                      description: "Link copied to clipboard!",
                    });
                  } catch {
                    toast({
                      variant: "destructive",
                      title: "Error",
                      description: "Failed to copy link.",
                    });
                  }
                }}
                className="px-3 py-1 rounded-md border bg-white text-gray-700">
                Share
              </button>
            </div>
          </div>

          <div className="mt-4 bg-white rounded-md p-4 shadow-sm">
            <div className="text-sm text-gray-700">
              <p className={`${showFullDesc ? "" : "line-clamp-3"}`}>
                {video.description ?? "No description available for this video."}
              </p>

              <button onClick={() => setShowFullDesc((s) => !s)} className="mt-3 text-sm text-indigo-600">
                {showFullDesc ? "Show less" : "Show more"}
              </button>
            </div>
          </div>
        </div>

        <aside className="bg-white rounded-lg shadow p-4 h-fit">
          <h3 className="font-semibold text-gray-800 mb-4">More related videos</h3>
          <div className="space-y-4">
            {related.map((r) => {
              const thumb = r.thumbnail ?? getYouTubeThumbnail(r.videoUrl);
              return (
                <Link key={r.id} to={`/insights/CareerVideo/${r.id}`} className="flex gap-3 items-start">
                  <img src={thumb} alt={r.title} className="w-20 h-14 rounded-md object-cover" />
                  <p className="text-sm font-medium text-gray-700 leading-tight">{r.title}</p>
                </Link>
              );
            })}
          </div>
        </aside>
      </div>
    </DashboardLayout>
  );
};

export default VideoPage;
