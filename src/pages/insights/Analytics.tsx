import DashboardLayout from "@/components/layout/DashboardLayout";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Cell, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, 
  Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, LabelList } from "recharts";
import CircularProgress from "./CircularProgress";

// const topicWisePerformance = [
//   { topic: "Mechanics", correct: 45, incorrect: 5, skipped: 0 },
//   { topic: "Thermodynamics", correct: 38, incorrect: 10, skipped: 2 },
//   { topic: "Organic Chemistry", correct: 42, incorrect: 6, skipped: 2 },
//   { topic: "Calculus", correct: 35, incorrect: 12, skipped: 3 },
//   { topic: "Cell Biology", correct: 48, incorrect: 2, skipped: 0 },
// ];

const radarData = [
  { subject: "Kinesthetic", value: 75 },
  { subject: "Intrapersonal", value: 82 },
  { subject: "Interpersonal", value: 70 },
  { subject: "Linguistic", value: 78 },
  { subject: "Logical", value: 85 },
  { subject: "Naturalistic", value: 60 },
  { subject: "Rhythmic", value: 66 },
  { subject: "Visual", value: 72 },
];

const Analytics = () => {
  const [tab, setTab] = useState<string>("career_fitment");
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="font-display text-3xl font-bold">Analytics</h1>
          <p className="text-muted-foreground mt-1">Deep dive into your performance metrics.</p>
        </div>

        <div className="space-y-6">
          {/* Mobile: native select for accessibility & touch */}
          <div className="md:hidden">
            <label htmlFor="analytics-tabs" className="sr-only"> Select tab </label>
            <select id="analytics-tabs" value={tab} onChange={(e) => setTab(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 bg-white text-sm">
              <option value="career_fitment">Career Fitment</option>
              <option value="core_behaviour">Core Behaviour</option>
              <option value="intelligence_orientation">Intelligence Orientation</option>
              <option value="aptitude">Aptitude</option>
              <option value="industrial_knowledge">Industrial Knowledge</option>
            </select>
          </div>

          {/* Desktop / tablet: stylish pill tabs with horizontal scroll */}
          <div className="hidden md:block">
            <div className="bg-gradient-to-r from-slate-50/60 to-white/40 rounded-xl p-1 shadow-sm">
              <div className="overflow-x-auto no-scrollbar" style={{ WebkitOverflowScrolling: "touch" }}>
                <Tabs value={tab} onValueChange={(v: string) => setTab(v)}>
                  <TabsList className="flex gap-2 p-1 min-w-max">
                    <TabsTrigger value="career_fitment"
                      className="px-4 py-2 rounded-lg font-medium text-sm text-slate-600 transition whitespace-nowrap hover:text-slate-800 hover:shadow-sm
                      data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:bg-gradient-primary data-[state=active]:text-white data-[state=active]:shadow-md" >
                      Career Fitment
                    </TabsTrigger>

                    <TabsTrigger value="core_behaviour"
                      className="px-4 py-2 rounded-lg font-medium text-sm text-slate-600 transition whitespace-nowrap hover:text-slate-800 hover:shadow-sm
                      data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:bg-gradient-primary data-[state=active]:text-white data-[state=active]:shadow-md" >
                      Core Behaviour
                    </TabsTrigger>

                    <TabsTrigger value="intelligence_orientation"
                      className="px-4 py-2 rounded-lg font-medium text-sm text-slate-600 transition whitespace-nowrap hover:text-slate-800 hover:shadow-sm
                      data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:bg-gradient-primary data-[state=active]:text-white data-[state=active]:shadow-md" >
                      Intelligence Orientation
                    </TabsTrigger>

                    <TabsTrigger value="aptitude"
                      className="px-4 py-2 rounded-lg font-medium text-sm text-slate-600 transition whitespace-nowrap hover:text-slate-800 hover:shadow-sm
                      data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:bg-gradient-primary data-[state=active]:text-white data-[state=active]:shadow-md" >
                      Aptitude
                    </TabsTrigger>

                    <TabsTrigger value="industrial_knowledge"
                      className="px-4 py-2 rounded-lg font-medium text-sm text-slate-600 transition whitespace-nowrap hover:text-slate-800 hover:shadow-sm
                      data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:bg-gradient-primary data-[state=active]:text-white data-[state=active]:shadow-md" >
                      Industrial Knowledge
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
            </div>
          </div>

          <Tabs value={tab} onValueChange={(v: string) => setTab(v)} className="space-y-6">
            <TabsContent value="career_fitment" className="space-y-10">
              <Card>
                <CardContent>
                  <div className="text-center space-y-2 py-6">
                    <h2 className="text-2xl font-bold">Career Fitment</h2>
                    <p className="max-w-3xl mx-auto text-muted-foreground">
                      Career fitment report will help you to understand the careers connected
                      with your personality and multiple intelligence orientation. This will
                      help you to take a career decision.
                    </p>
                  </div>

                  <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-center md:text-left">
                    <p className="max-w-sm font-medium leading-relaxed text-right">
                      Based on your assessment scores, your overall fit towards Media and
                      Entertainment Careers is:
                    </p>
                    <CircularProgress value={86} size={100} color="#16A34A" />
                  </div>

                  <p className="text-center text-muted-foreground max-w-2xl mx-auto text-sm py-6">
                    See below for the detailed fitment report of all career families in the
                    Media and Entertainment sector
                  </p>

                  <div className="flex justify-center">
                    <Link to="/insights/core/career-fitment">
                      <Card className="bg-cardColors-bg9 cursor-pointer shadow-sm hover:shadow-md transition text-center h-full" style={{ width: "277px" }}>
                        <CardHeader>
                          <CardTitle className="text-cardColors-text9 text-lg mb-4">Career Fitment</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="h-28 flex items-center justify-center">
                            <img src="../images/Career-Fitment.png" className="w-full h-32 object-contain" alt="Career Fitment" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="core_behaviour" className="space-y-8">
              <Card>
                <CardContent>
                  <div className="text-center space-y-2 py-6">
                    <h1 className="text-2xl font-bold">Core Behaviour</h1>
                    <p className="text-muted-foreground max-w-xl mx-auto">
                      Understand yourself better. Know your core behaviour, key strengths, associated weaknesses and more.
                    </p>
                  </div>

                  <div className="flex flex-wrap justify-center gap-10 mb-6">
                    {[
                      { label: "FACT", value: 70, color: "text-green" ,progressclr: "#34cc16ff" },
                      { label: "CONCEPT", value: 65, color: "text-green" ,progressclr: "#34cc16ff" },
                      { label: "ACTION", value: 61.25, color: "text-green" ,progressclr: "#34cc16ff" },
                      { label: "EMOTION", value: 53.75, color: "text-orange" ,progressclr: "#e2670eff" },
                    ].map((item, index) => (
                      <div key={index} className="flex flex-col items-center space-y-2">
                        <CircularProgress value={item.value} size={100} color={item.progressclr} />
                        <span className={`font-semibold ${item.color}`}>{item.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
                    {[
                      { title: "Understanding Yourself", color: "bg-cardColors-bg1", classd: "text-cardColors-text1", url: "../images/Understanding.png", href: "/insights/core/understanding-yourself" },
                      { title: "Your Interpersonal Relationship", color: "bg-cardColors-bg2", classd: "text-cardColors-text2", url: "../images/Interpersonal-Relationship.png", href: "/insights/core/interpersonal-relationship" },
                      { title: "How Others View You", color: "bg-cardColors-bg3", classd: "text-cardColors-text3", url: "../images/Others-View-You.png", href: "/insights/core/how-others-view-you" },
                      { title: "How You Take Decisions", color: "bg-cardColors-bg4", classd: "text-cardColors-text4", url: "../images/Take-Decisions.png", href: "/insights/core/how-you-take-decisions" },
                      { title: "Your Career Strength", color: "bg-cardColors-bg5", classd: "text-cardColors-text5", url: "../images/Career-Strength.png", href: "/insights/core/career-strength" },
                      { title: "Your Communication Pattern", color: "bg-cardColors-bg6", classd: "text-cardColors-text6", url: "../images/Your-Communication.png", href: "/insights/core/communication-pattern" },
                      { title: "Your Associated Weaknesses", color: "bg-cardColors-bg7", classd: "text-cardColors-text7", url: "../images/Assoicated-Weaknesses.png", href: "/insights/core/associated-weaknesses" },
                      { title: "Recommendation", color: "bg-cardColors-bg8", classd: "text-cardColors-text8", url: "../images/Recommendation.png", href: "/insights/core/recommendation" },
                    ].map((tile, index) => (
                      <Link key={index} to={tile.href}>
                        <Card className={`${tile.color} cursor-pointer shadow-sm hover:shadow-md transition text-center h-full`}>
                          <CardHeader>
                            <CardTitle className={`${tile.classd} text-lg mb-4`}>{tile.title}</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="h-28 flex items-center justify-center">
                              <img src={tile.url} className="w-full h-32 object-contain" alt={tile.title} />
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="intelligence_orientation" className="space-y-6">
              <Card>
                <CardContent>
                  <div className="text-center space-y-3 py-6">
                    <h2 className="text-2xl font-bold">Intelligence Orientation</h2>
                    <p className="max-w-3xl mx-auto text-muted-foreground">
                      Have a deep insight into your intelligence orientations and their inclination towards various skills and interests.
                    </p>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="w-full h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="90%" data={radarData}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="subject" />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} />
                          <Radar name="You" dataKey="value" stroke="#ef4444" fill="#fca5a5" fillOpacity={0.3} />
                          <Tooltip />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
                    <Link to="/insights/core/Intelligence-Orientation">
                      <Card className="bg-cardColors-bg10 cursor-pointer shadow-sm hover:shadow-md transition text-center h-full">
                        <CardHeader>
                          <CardTitle className="text-cardColors-text10 text-lg mb-4">Orientation Details</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="h-28 flex items-center justify-center">
                            <img src="../images/Understanding.png" className="w-full h-28 object-contain" alt="Orientation Details" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>

                    <Link to="/insights/core/Intelligence-Spread">
                      <Card className="bg-cardColors-bg11 cursor-pointer shadow-sm hover:shadow-md transition text-center h-full">
                        <CardHeader>
                          <CardTitle className="text-cardColors-text11 text-lg mb-4">Spread of Characteristics</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="h-28 flex items-center justify-center">
                            <img src="../images/Take-Decisions.png" className="w-full h-28 object-contain" alt="Spread of Characteristics" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="aptitude" className="space-y-6">
              <Card>
                <CardContent>
                  <div className="text-center space-y-3 pt-6">
                    <h2 className="text-2xl font-bold">Aptitude</h2>
                    <p className="max-w-3xl mx-auto text-muted-foreground">
                      Have a deep insight into your intelligence orientations and their inclination towards various skills and interests.
                    </p>
                  </div>

                  {/* <div className="space-y-4">
                  {topicWisePerformance.map((topic) => {
                    const total = topic.correct + topic.incorrect + topic.skipped;
                    const correctPercent = (topic.correct / total) * 100;
                    const incorrectPercent = (topic.incorrect / total) * 100;
                    
                    return (
                      <div key={topic.topic} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{topic.topic}</span>
                          <span className="text-sm text-muted-foreground">
                            {topic.correct}/{total} correct ({correctPercent.toFixed(0)}%)
                          </span>
                        </div>
                        <div className="h-3 bg-secondary rounded-full overflow-hidden flex">
                          <div 
                            className="h-full bg-accent transition-all"
                            style={{ width: `${correctPercent}%` }}
                          />
                          <div 
                            className="h-full bg-destructive transition-all"
                            style={{ width: `${incorrectPercent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div> */}

                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="industrial_knowledge" className="space-y-6">
              <Card>
                <CardContent>
                  <div className="text-center space-y-3 pt-6">
                    <h2 className="text-2xl font-bold">Industrial Knowledge</h2>
                    <p className="max-w-3xl mx-auto text-muted-foreground">
                      Measure your Industrial knowledge for your preferred career.
                    </p>
                  </div>

                  <div style={{ height: 460 }} className="w-full">
                    {(() => {
                      const industrialData = [
                        { name: "Film Making", value: 66 },
                        { name: "Events Management", value: 56 },
                        { name: "Vfx Editing", value: 48 },
                        { name: "Human Resource Coordination", value: 46 },
                        { name: "Sound Music", value: 44 },
                        { name: "Marketing Distribution", value: 31 },
                        { name: "Journalism Mass Communication", value: 33 },
                        { name: "Digital Marketing Advertising", value: 18 },
                        { name: "Performing Arts", value: 20 },
                        { name: "Animation", value: 10 },
                        { name: "Gaming Ar Vr", value: 5 },
                        { name: "Art Design", value: 0 },
                      ];

                      const palette = [
                        "#fca5a5",
                        "#fb7185",
                        "#d6bcfa",
                        "#c4b5fd",
                        "#c7d2fe",
                        "#bfdbfe",
                        "#bae6fd",
                        "#bde6d8",
                        "#bbf7d0",
                        "#fff1b6",
                        "#c7f9ff",
                        "#f0f9ff",
                      ];

                      return (
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart layout="vertical" data={industrialData} margin={{ top: 20, right: 40, left: 20, bottom: 20 }} >
                            <CartesianGrid strokeDasharray="3 3" stroke="#e6e6e6" />
                            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} axisLine={false} />
                            <YAxis type="category" dataKey="name" width={260} tick={{ fontSize: 13 }} axisLine={false} />
                            <Tooltip formatter={(val: number) => `${val}%`} cursor={{ fill: "rgba(0,0,0,0.03)" }} />
                            <Bar dataKey="value" barSize={14} radius={[6, 6, 6, 6]}>
                              {industrialData.map((_, idx) => (
                                <Cell key={`cell-${idx}`} fill={palette[idx % palette.length]} stroke="#ef4444" strokeWidth={0.8} />
                              ))}
                              <LabelList dataKey="value" position="right" formatter={(val: number) => `${val}%`}
                                style={{ fontSize: 12, fill: "#374151", fontWeight: 600 }} />
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      );
                    })()}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

          </Tabs>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
