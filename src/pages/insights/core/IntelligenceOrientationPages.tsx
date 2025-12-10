import React, { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

type Item = {
    id: number;
    title: string;
    percent: number;
    description: string;
    color?: string;
};

const items: Item[] = [
    {
        id: 1,
        title: "Intrapersonal",
        percent: 90,
        description:
            "You seem to have thorough self-awareness, including clear idea of your goals, moods, anxieties, desires and motivations. You may have the exceptional ability to evaluate your thought processes, often reasoning with yourself. As you are aware of your inner self, strengths and limitations, you are likely to always strive for self-improvement. You may be philosophical, and may think deeply about the larger possibilities and may have a capacity to know yourself in-depth. You may be a person who enjoys keeping a record of your thoughts in a journal as it allows you to have a better perspective about yourself.",
        color: "green",
    },
    {
        id: 2,
        title: "Interpersonal",
        percent: 90,
        description:
            "You may have an excellent ability for verbal and non-verbal communication and are able to influence opinions and actions of others. You can be a natural leader among your peers and groups.",
        color: "green",
    },
    {
        id: 3,
        title: "Kinesthetic",
        percent: 76.67,
        description:
            "You may have the ability to express emotions, to play sports, and to develop new inventions. You are likely to have a well-developed coordinated and complex level of physical movement.",
        color: "lime",
    },
    {
        id: 4,
        title: "Visual",
        percent: 76.67,
        description:
            "You are likely to have creative talent, with the ability to visualize and design, see things in space, or even conjure up concepts in 2D and 3D formats.",
        color: "lime",
    },
    {
        id: 8,
        title: "Rhythmic",
        percent: 53.33,
        description:
            "You can develop your ability to create melodies and play several musical instruments. You are sensitive to the sounds around you and seem to get the beats right.",
        color: "orange",
    },
];

const headerColor = (c?: string) =>
    c === "green" ? "#2f855a" : c === "lime" ? "#84cc16" : c === "orange" ? "#f59e0b" : "#2f855a";

export default function IntelligenceOrientationPages() {
    const [openId, setOpenId] = useState<number | null>(items.length ? items[0].id : null);

    return (
        <DashboardLayout>
            <div className="p-6">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold">Intelligence Orientation</h1>
                </div>

                <div className="space-y-4">
                    {items.map((it) => {
                        const leftPercent = Math.max(0, Math.min(100, it.percent));
                        const rightPercent = 100 - leftPercent;
                        const bgLeft = headerColor(it.color);
                        const isOpen = openId === it.id;

                        return (
                            <div key={it.id} className="bg-white border rounded-sm shadow-sm overflow-hidden">
                                <div className="relative">
                                    <div className="absolute inset-0 flex" aria-hidden>
                                        <div style={{ width: `${leftPercent}%`, background: bgLeft, transition: "width 400ms ease", }} />
                                        <div style={{ width: `${rightPercent}%`, background: "#374151", }} />
                                    </div>

                                    <button type="button" aria-expanded={isOpen} onClick={() => setOpenId(isOpen ? null : it.id)}
                                        className="relative flex items-center w-full px-4 md:px-6 py-3 text-left focus:outline-none" >
                                        <div className="bg-white/90 text-sm font-semibold text-gray-900 rounded px-2 py-1 mr-4">
                                            {it.id}
                                        </div>
                                        <div className="text-white font-semibold text-lg drop-shadow-sm">{it.title}</div>
                                        <div className="ml-4">
                                            <span className="bg-white text-sm font-semibold text-gray-800 rounded-full px-3 py-1 shadow-sm">
                                                {Number(it.percent).toFixed(it.percent % 1 === 0 ? 0 : 2)}%
                                            </span>
                                        </div>
                                        <div className="ml-auto">
                                            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden 
                                                className={`w-4 h-4 text-white transform transition-transform ${isOpen ? "rotate-180" : ""}`} >
                                                <path fillRule="evenodd" clipRule="evenodd"
                                                    d="M5.23 7.21a.75.75 0 011.06.02L10 11.293l3.71-4.06a.75.75 0 011.08 1.04l-4.25 4.657a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" />
                                            </svg>
                                        </div>
                                    </button>
                                </div>

                                <div className={`px-4 md:px-6 pb-4 ${isOpen ? "pt-4" : "hidden"}`}>
                                    <div className="bg-indigo-50 border border-indigo-100 p-4 rounded text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                                        {it.description}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </DashboardLayout>
    );
}
