import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
// Public pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Sitemap from "./pages/Sitemap";
import NotFound from "./pages/NotFound";
import { Navigate } from "react-router-dom";
// Insights pages
import HomePage from "./pages/insights/Home_page";
import Dashboard from "./pages/insights/Dashboard";
import Analytics from "./pages/insights/Analytics";
import Profile from "./pages/insights/Profile";
import Settings from "./pages/insights/Settings";
import Refer from "./pages/insights/Refer";
import CourseAndInstitute from "./pages/insights/Course_and_institute";
import ArticlelLibrary from "./pages/insights/Article_library";
import CareerVideo from "./pages/insights/Career_video";
import CareerVideoPage from "./pages/insights/VideoPage";
import PreExamCheck from "./pages/insights/PreExamCheck";
import Instructions from "./pages/insights/Instructions";
import Exam from "./pages/insights/Exam";
import Submission from "./pages/insights/Submission";
// Insights > core pages
import UnderstandingYourself from "./pages/insights/core/UnderstandingYourself";
import InterpersonalRelationship from "./pages/insights/core/InterpersonalRelationship";
import HowOthersViewYou from "./pages/insights/core/HowOthersViewYou";
import HowYouTakeDecisions from "./pages/insights/core/HowYouTakeDecisions";
import CareerStrength from "./pages/insights/core/CareerStrength";
import CommunicationPattern from "./pages/insights/core/CommunicationPattern";
import AssociatedWeaknesses from "./pages/insights/core/AssociatedWeaknesses";
import Recommendation from "./pages/insights/core/Recommendation";
import CareerFitment from "./pages/insights/core/CareerFitment";
import IntelligenceOrientationPages from "./pages/insights/core/IntelligenceOrientationPages";
import IntelligenceSpreadPages from "./pages/insights/core/IntelligenceSpreadPages";

const queryClient = new QueryClient();
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/sitemap" element={<Sitemap />} />
          {/* Insights routes */}
          <Route path="/insights" element={<Dashboard />} />
          <Route path="/insights/dashboard" element={<Dashboard />} />
          <Route path="/insights/Home_page" element={<HomePage />} />
          <Route path="/insights/analytics" element={<Analytics />} />
          <Route path="/insights/profile" element={<Profile />} />
          <Route path="/insights/settings" element={<Settings />} />
          <Route path="/insights/Refer" element={<Refer />} />
          <Route path="/insights/CourseAndInstitute" element={<CourseAndInstitute />} />
          <Route path="/insights/ArticlelLibrary" element={<ArticlelLibrary />} />
          <Route path="/insights/CareerVideo" element={<CareerVideo />} />
          <Route path="/insights/CareerVideo/:id" element={<CareerVideoPage />} />

          <Route path="/insights/PreExamCheck" element={<PreExamCheck />} />
          <Route path="/insights/instructions" element={<Instructions />} />
          <Route path="/insights/exam" element={<Exam />} />
          <Route path="/insights/submission" element={<Submission />} />
          {/* Insights > core routes */}
          <Route path="/insights/core/understanding-yourself" element={<UnderstandingYourself />} />
          <Route path="/insights/core/interpersonal-relationship" element={<InterpersonalRelationship />} />
          <Route path="/insights/core/how-others-view-you" element={<HowOthersViewYou />} />
          <Route path="/insights/core/how-you-take-decisions" element={<HowYouTakeDecisions />} />
          <Route path="/insights/core/career-strength" element={<CareerStrength />} />
          <Route path="/insights/core/communication-pattern" element={<CommunicationPattern />} />
          <Route path="/insights/core/associated-weaknesses" element={<AssociatedWeaknesses />} />
          <Route path="/insights/core/recommendation" element={<Recommendation />} />
          <Route path="/insights/core/career-fitment" element={<CareerFitment />} />
          <Route path="/insights/core/Intelligence-Orientation" element={<IntelligenceOrientationPages />} />
          <Route path="/insights/core/Intelligence-Spread" element={<IntelligenceSpreadPages />} />
          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;