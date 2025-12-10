import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Header } from "@/components/layout/Header";
import {
  Camera, Eye, Monitor, Volume2, Clock, Smartphone, AlertCircle
} from "lucide-react";

const instructions = [
  {
    icon: Camera,
    title: "Camera must remain ON",
    description: "Your camera will be active throughout the exam for proctoring purposes.",
  },
  {
    icon: Eye,
    title: "Face must be visible at all times",
    description: "Ensure your face is clearly visible and well-lit during the entire exam.",
  },
  {
    icon: Monitor,
    title: "Tab switch not allowed",
    description: "Switching tabs or opening new windows will be detected and flagged.",
  },
  {
    icon: Eye,
    title: "AI monitors your movement & eye direction",
    description: "Our AI system tracks head movements and eye direction for suspicious activity.",
  },
  {
    icon: Clock,
    title: "Auto screenshot every 1 minute",
    description: "Screenshots are automatically captured at regular intervals for verification.",
  },
  {
    icon: Volume2,
    title: "Mic noise monitored",
    description: "Background noise and conversations are monitored to prevent cheating.",
  },
  {
    icon: Smartphone,
    title: "Don't use mobile or external device",
    description: "Using secondary devices during the exam is strictly prohibited.",
  },
];

export default function Instructions() {
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  const handleProceed = () => {
    if (agreed) navigate("/insights/exam");
  };

  return (
    <div className="overflow-hidden bg-background flex flex-col">
      <Header />
      <div className="flex-1 flex flex-col justify-between container mx-auto px-3 py-3">
        <div className="bg-card rounded-xl p-4 shadow-sm border border-border">
          <div className="text-center pb-6">
            <h1 className="text-2xl font-bold text-foreground mb-1">
              Exam Instructions
            </h1>
            <p className="text-sm text-muted-foreground">
              Read the instructions before starting the exam
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 pb-4">
            {instructions.map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="flex gap-3 p-1 rounded-lg hover:bg-muted/40 transition">
                  <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-sm">
                      {item.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-tight">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
            <div className="flex gap-2">
              <AlertCircle className="w-4 h-4 text-warning flex-shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground">
                Any violation of instructions may result in disqualification. Activity and behavior are monitored by AI.
              </p>
            </div>
          </div>
        </div>



        <div className="flex items-center justify-center gap-2 py-3">
          <Checkbox id="agree" checked={agreed} onCheckedChange={(checked) => setAgreed(checked as boolean)} />
          <label htmlFor="agree" className="text-xs font-medium text-foreground cursor-pointer">
            I agree to all instructions
          </label>
        </div>

        <div className="flex justify-center">
          <Button size="sm" onClick={handleProceed} disabled={!agreed} className="w-full max-w-xs" >
            Proceed to Profile
          </Button>
        </div>

      </div>
    </div>
  );
}
