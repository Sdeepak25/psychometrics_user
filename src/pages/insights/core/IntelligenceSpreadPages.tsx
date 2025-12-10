import React from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";

type Segment = { width: number; color: string; title?: string };
type Item = {
    id: string;
    title: string;
    description: string;
    segments: Segment[];
    scorePercent: number;
    levelLabel?: string;
};

const items: Item[] = [
    {
        id: "1",
        title: "Self-Awareness",
        description:
            "It is the awareness of your personality, including strengths, weaknesses, thoughts, beliefs, motivation, and emotion.",
        segments: [
            { width: 25, color: "#60a5fa" },
            { width: 25, color: "#fb923c" },
            { width: 25, color: "#facc15" },
            { width: 25, color: "#34d399" },
        ],
        scorePercent: 92,
        levelLabel: "Expert",
    },
    {
        id: "2",
        title: "Confident",
        description: "You trust in your abilities, qualities, and judgement.",
        segments: [
            { width: 25, color: "#60a5fa" },
            { width: 25, color: "#fb923c" },
            { width: 25, color: "#facc15" },
            { width: 25, color: "#34d399" },
        ],
        scorePercent: 88,
        levelLabel: "Expert",
    },
    {
        id: "3",
        title: "Independent",
        description:
            "An independent person is someone who is free from the influence or control of others. He/she is an independent thinker and a decision maker.",
        segments: [
            { width: 25, color: "#60a5fa" },
            { width: 25, color: "#fb923c" },
            { width: 25, color: "#facc15" },
            { width: 25, color: "#34d399" },
        ],
        scorePercent: 90,
        levelLabel: "Expert",
    },
    {
        id: "4",
        title: "Action-oriented",
        description: "An action-oriented person is willing to take practical action to deal with a problem and/or situation or to reach a particular goal. They prefer to do things over talking.",
        segments: [
            { width: 25, color: "#60a5fa" },
            { width: 25, color: "#fb923c" },
            { width: 25, color: "#facc15" },
            { width: 25, color: "#34d399" },
        ],
        scorePercent: 64,
        levelLabel: "Advanced",
    },
    {
        id: "5",
        title: "Sound Memory",
        description:
            "The ability to attend, listen, process, store, and recall auditory information.",
        segments: [
            { width: 25, color: "#60a5fa" },
            { width: 25, color: "#fb923c" },
            { width: 25, color: "#facc15" },
            { width: 25, color: "#34d399" },
        ],
        scorePercent: 37,
        levelLabel: "Learner",
    },
    {
        id: "6",
        title: "Sound Memory",
        description:
            "The ability to attend, listen, process, store, and recall auditory information. It may be available in any form of sound, e.g. lyrics of songs, famous dialogues and lectures.",
        segments: [
            { width: 25, color: "#60a5fa" },
            { width: 25, color: "#fb923c" },
            { width: 25, color: "#facc15" },
            { width: 25, color: "#34d399" },
        ],
        scorePercent: 13,
        levelLabel: "Beginner",
    },
    // add more items as needed
];

export default function IntelligenceSpreadPages() {
    return (
        <DashboardLayout>
            <div className="p-6">
                <div className="mb-6">
                    <h1 className="text-3xl font-bold">Intelligence Spread</h1>
                </div>

                <div className="space-y-4">
                    {items.map((item) => (
                        <div key={item.id} aria-labelledby={`title-${item.id}`}
                            className="bg-white border rounded-md shadow-sm p-4 md:p-5" >
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">

                                <div className="md:col-span-6">
                                    <h3 id={`title-${item.id}`} className="font-semibold text-lg">
                                        {item.title}
                                    </h3>
                                    <p className="text-xs mt-2 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>

                                <div className="md:col-span-6 relative">
                                    <div className="flex items-center w-full h-16 md:h-12">
                                        <div className="relative flex-1">
                                            <div className="h-4 rounded-full overflow-hidden border border-gray-100"
                                                style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5)" }} >
                                                <div className="flex h-full w-full">
                                                    {item.segments.map((seg, idx) => (
                                                        <div key={idx} style={{ width: `${seg.width}%`, background: seg.color, minWidth: "2px", }}
                                                            className={`h-full`} title={seg.title ?? `${seg.width}%`} />
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="absolute -top-3" aria-hidden
                                                style={{ left: `calc(${item.scorePercent}% )`, transform: "translateX(-50%)", pointerEvents: "none", }} >
                                                <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M7 8L0 0h14L7 8z" fill="#111827" />
                                                </svg>
                                            </div>

                                            <div className="absolute -bottom-6 text-sm font-semibold text-gray-800"
                                                style={{ left: `calc(${item.scorePercent}% )`, transform: "translateX(-50%)", }} >
                                                <span className="px-2 py-0.5 text-xs text-sm">
                                                    {item.levelLabel}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </DashboardLayout>
    );
}