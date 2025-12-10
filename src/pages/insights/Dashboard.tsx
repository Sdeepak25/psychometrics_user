import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { ClipboardPenLine, ClipboardCheck, FileText, GraduationCap, Users, BookOpen, Video } from "lucide-react";
import { Header } from "@/components/layout/Header";

const featureCards = [
  {
    title: "Start Exam",
    subtitle: "",
    description: "Complete your exam and get detailed insights",
    icon: ClipboardPenLine,
    gradient: "bg-gradient-to-br from-green to-green/80",
    link: "/insights/PreExamCheck",
    status: "START",
    statusClass: "bg-white text-green"
  },
  {
    title: "APPEAR FOR",
    subtitle: "",
    description: "Complete your exam and get detailed insights",
    icon: ClipboardCheck,
    gradient: "bg-gradient-to-br from-coral to-coral/80",
    link: "/insights/analytics",
    status: "COMPLETED",
    statusClass: "bg-white text-coral"
  },
  {
    title: "GET MY",
    subtitle: "EXAM REPORT",
    description: "View your comprehensive performance report",
    icon: FileText,
    gradient: "bg-gradient-to-br from-sky to-sky/80",
    link: "/insights/analytics",
    status: "VIEW REPORT",
    statusClass: "bg-white text-sky"
  },
  {
    title: "AFFILIATED",
    subtitle: "INSTITUTIONS",
    description: "Explore partnered educational institutions",
    icon: GraduationCap,
    gradient: "bg-gradient-to-br from-orange to-orange/80",
    link: "/insights/CourseAndInstitute",
    status: "SHORTLIST NOW",
    statusClass: "bg-white text-orange"
  },
  {
    title: "REFER A FRIEND",
    subtitle: "",
    description: "Share with friends and earn rewards",
    icon: Users,
    gradient: "bg-gradient-to-br from-cyan to-cyan/80",
    link: "/insights/Refer",
    status: "REFER NOW",
    statusClass: "bg-white text-cyan"
  },
  {
    title: "ARTICLE LIBRARY",
    subtitle: "",
    description: "Read career-related articles and guides",
    icon: BookOpen,
    gradient: "bg-gradient-to-br from-magenta to-magenta/80",
    link: "/insights/ArticlelLibrary",
    status: "READ NOW",
    statusClass: "bg-white text-magenta"
  },
  {
    title: "VIDEO LIBRARY",
    subtitle: "",
    description: "Watch expert masterclass videos",
    icon: Video,
    gradient: "bg-gradient-to-br from-violet to-violet/80",
    link: "/insights/CareerVideo",
    status: "WATCH NOW",
    statusClass: "bg-white text-violet"
  },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate("/");
  };
  return (
    <div className="min-h-screen">
      <Header />
      {/* ---------------- DASHBOARD CONTENT ---------------- */}
      <div className="space-y-8 max-w-6xl mx-auto">
        <div className="text-center py-8">
          <h1 className="font-display text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange to-magenta bg-clip-text text-transparent">
            Hi Student, You are a Premium member!
          </h1>
          <p className="text-lg text-muted-foreground mt-3">
            Explore the complete features of ExamExpress platform from below:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
          {featureCards.map((card, index) => (
            <Link key={index} to={card.link}>
              <div className={`${card.gradient} rounded-2xl p-8 h-full min-h-[320px] shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col justify-between relative overflow-hidden`}>

                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-10 right-10 w-32 h-32 rounded-full border-4 border-white"></div>
                  <div className="absolute bottom-10 left-10 w-20 h-20 rounded-full border-4 border-white"></div>
                </div>

                <div className="relative z-10">
                  <div className="text-white font-bold text-xl md:text-2xl mb-2 uppercase tracking-wide">
                    {card.title}
                  </div>
                  {card.subtitle && (
                    <div className="text-white font-bold text-xl md:text-2xl mb-4 uppercase tracking-wide">
                      {card.subtitle}
                    </div>
                  )}
                </div>

                <div className="relative z-10 flex justify-center items-center my-6">
                  <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
                    <card.icon className="w-16 h-16 text-white" strokeWidth={1.5} />
                  </div>
                </div>

                <div className="relative z-10">
                  <Button className={`${card.statusClass} font-bold text-sm px-6 py-2 rounded-full hover:scale-105`}>
                    {card.status}
                  </Button>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
