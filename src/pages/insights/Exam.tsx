import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Camera, AlertTriangle, Clock, ChevronRight, Flag, GraduationCap, Eye, X, } from "lucide-react";

const mockQuestions = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  question: `Question ${i + 1}: What is the correct answer for this multiple choice question?`,
  options: [
    "Option A: This is the first possible answer",
    "Option B: This is the second possible answer",
    "Option C: This is the third possible answer",
    "Option D: This is the fourth possible answer",
  ],
  answered: false,
}));

export default function Exam() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [questions, setQuestions] = useState(mockQuestions);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [timeRemaining, setTimeRemaining] = useState(3599); // 59:59

  const [isQuestionOpen, setIsQuestionOpen] = useState(false);

  // Camera draggable state (for small screens)
  const [cameraPos, setCameraPos] = useState({ x: 8, y: 0 });
  const draggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const cameraStartRef = useRef({ x: 8, y: 0 });
  const cameraRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto scroll to current question button
  useEffect(() => {
    const btn = document.getElementById(`q-btn-${currentQuestion}`);
    btn?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest",
    });
  }, [currentQuestion]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSaveAndNext = () => {
    if (selectedAnswer) {
      const updatedQuestions = [...questions];
      updatedQuestions[currentQuestion].answered = true;
      setQuestions(updatedQuestions);
    }
    setSelectedAnswer("");
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsQuestionOpen(false);
    }
  };

  const handleClearResponse = () => setSelectedAnswer("");
  const handleSubmit = () => navigate("/insights/submission");
  const answeredCount = questions.filter((q) => q.answered).length;

  // Drag handlers for camera (desktop and touch aware)
  useEffect(() => {
    const onMove = (e: any) => {
      if (!draggingRef.current) return;
      let clientX = 0;
      let clientY = 0;
      if (e?.touches?.length) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        clientX = e.clientX;
        clientY = e.clientY;
      }
      const dx = clientX - dragStartRef.current.x;
      const dy = clientY - dragStartRef.current.y;
      const newX = cameraStartRef.current.x + dx;
      const newY = cameraStartRef.current.y + dy;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const el = cameraRef.current;
      const w = el?.offsetWidth ?? 160;
      const h = el?.offsetHeight ?? 90;
      const clampedX = Math.max(8, Math.min(newX, vw - w - 8));
      const clampedY = Math.max(64, Math.min(newY, vh - h - 8));
      setCameraPos({ x: clampedX, y: clampedY });
    };

    const onUp = () => {
      draggingRef.current = false;
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("touchmove", onMove, { passive: false });
    window.addEventListener("touchend", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", onUp);
    };
  }, []);

  const startDrag = (clientX: number, clientY: number) => {
    draggingRef.current = true;
    dragStartRef.current = { x: clientX, y: clientY };
    cameraStartRef.current = { ...cameraPos };
  };

  const onMouseDownCamera = (e: React.MouseEvent) => {
    startDrag(e.clientX, e.clientY);
    e.preventDefault();
  };

  const onTouchStartCamera = (e: React.TouchEvent) => {
    if (e.touches.length) {
      startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  // Position the camera bottom-left on mount and keep it inside viewport on resize
  useEffect(() => {
    const setInitialCameraPos = () => {
      const el = cameraRef.current;
      const w = el?.offsetWidth ?? 160;
      const h = el?.offsetHeight ?? 90;
      const margin = 12;
      const startX = 8;
      const startY = Math.max(64, window.innerHeight - h - margin);
      setCameraPos({ x: startX, y: startY });
      cameraStartRef.current = { x: startX, y: startY };
    };

    // run after paint so offsets are correct
    requestAnimationFrame(setInitialCameraPos);

    const onResize = () => {
      const el = cameraRef.current;
      const w = el?.offsetWidth ?? 160;
      const h = el?.offsetHeight ?? 90;
      setCameraPos((p) => ({
        x: Math.max(8, Math.min(p.x, window.innerWidth - w - 8)),
        y: Math.max(64, Math.min(p.y, window.innerHeight - h - 8)),
      }));
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Topbar */}
      <div className="bg-card border-b border-border sticky top-0 z-50 shadow-soft">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-gray-800">
              ExamExpress
            </span>
          </div>

          <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-lg">
            <Clock className="w-5 h-5 text-primary" />
            <span className="text-lg font-bold text-primary">
              {formatTime(timeRemaining)}
            </span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-1 py-1">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Left Questions card - visible on lg+, hidden on small */}
          <div className="lg:col-span-2 lg:block hidden">
            <div className="bg-card rounded-xl p-3 shadow-small border border-border sticky top-24">
              <h3 className="font-semibold text-foreground mb-4">Questions</h3>
              <div className="max-h-[410px] overflow-y-auto pr-1 custom-scroll">
                <div className="grid grid-cols-5 gap-1 mb-3">
                  {questions.map((q, idx) => (
                    <button key={q.id} id={`q-btn-${idx}`} onClick={() => setCurrentQuestion(idx)}
                      className={`
                        aspect-square rounded-lg text-sm font-medium transition-smooth
                        ${currentQuestion === idx
                          ? "bg-primary text-primary-foreground shadow-medium"
                          : q.answered
                          ? "bg-success/20 text-success border border-success/20"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }
                      `}
                    >
                      {q.id}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 text-sm mt-2">
                <div className="flex items-center justify-between py-2 border-t border-border">
                  <span className="text-muted-foreground">Answered:</span>
                  <span className="font-semibold text-success">{answeredCount}</span>
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-muted-foreground">Not Answered:</span>
                  <span className="font-semibold text-destructive">
                    {questions.length - answeredCount}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Center - Question UI */}
          <div className="lg:col-span-6 col-span-12">
            <div className="bg-card rounded-xl p-6 shadow-elevated border border-border mb-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-muted-foreground">
                    Question {currentQuestion + 1} of {questions.length}
                  </span>

                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="hidden lg:inline-flex">
                      <Flag className="w-4 h-4 mr-2" />
                      Flag for Review
                    </Button>

                    {/* Small screen: Eye toggle to open questions drawer */}
                    <button onClick={() => setIsQuestionOpen((s) => !s)}
                      className="lg:hidden inline-flex items-center gap-2 px-3 py-1 rounded-md bg-muted/80"
                      aria-label="Toggle questions" title="Toggle questions">
                      <Eye className="w-4 h-4" />
                      <span className="text-sm">Questions</span>
                    </button>
                  </div>
                </div>
                <h2 className="text-xl font-semibold text-foreground">
                  {questions[currentQuestion].question}
                </h2>
              </div>

              <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
                <div className="space-y-3">
                  {questions[currentQuestion].options.map((option, idx) => (
                    <div key={idx}
                      className={`
                        flex items-center space-x-3 p-4 rounded-lg border-2 transition-smooth cursor-pointer
                        ${selectedAnswer === option
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/20 hover:bg-muted/50"
                        }
                      `}
                      onClick={() => setSelectedAnswer(option)} >
                      <RadioGroupItem value={option} id={`option-${idx}`} />
                      <Label htmlFor={`option-${idx}`} className="flex-1 cursor-pointer text-foreground">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            <div className="flex items-center justify-between">
              <Button variant="outline" onClick={handleClearResponse}>
                Clear Response
              </Button>

              <Button onClick={handleSaveAndNext} disabled={!selectedAnswer}>
                Save & Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div className="mt-6 flex justify-center">
              <Button variant="destructive" size="lg" onClick={handleSubmit}>
                Submit Test
              </Button>
            </div>
          </div>

          {/* Right - AI Proctoring (alerts area) - visible on lg+, hidden on small */}
          <div className="lg:col-span-3 lg:block hidden">
            <div className="bg-card rounded-xl p-4 shadow-medium border border-border sticky top-24 space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">AI Proctoring</h3>
                <div className="flex items-center gap-2 bg-success/10 px-2 py-1 rounded-full">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                  <span className="text-xs font-medium text-success">Active</span>
                </div>
              </div>

              <div className="relative aspect-video bg-secondary rounded-lg overflow-hidden border-2 border-primary/20 flex items-center justify-center">
                <Camera className="w-16 h-16 text-muted-foreground/20" />
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-semibold text-foreground">AI Alerts</h4>

                <div className="flex items-center gap-2 p-2 rounded-lg bg-warning/10 border border-warning/20">
                  <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0" />
                  <span className="text-xs text-warning">Face left frame (2 times)</span>
                </div>

                <div className="flex items-center gap-2 p-2 rounded-lg bg-muted">
                  <div className="w-4 h-4 rounded-full bg-muted-foreground/20 flex-shrink-0" />
                  <span className="text-xs text-muted-foreground">Multiple persons</span>
                </div>

                <div className="flex items-center gap-2 p-2 rounded-lg bg-destructive/10 border border-destructive/20">
                  <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0" />
                  <span className="text-xs text-destructive">Tab switch attempt</span>
                </div>

                <div className="flex items-center gap-2 p-2 rounded-lg bg-muted">
                  <div className="w-4 h-4 rounded-full bg-muted-foreground/20 flex-shrink-0" />
                  <span className="text-xs text-muted-foreground">Head movement</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="text-sm">
                  <div className="flex justify-between mb-2">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-semibold text-foreground">{answeredCount}/{questions.length}</span>
                  </div>

                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-smooth"
                      style={{
                        width: `${(answeredCount / questions.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* QUESTIONS DRAWER for small screens - only render when open */}
          {isQuestionOpen && (
            <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
              {/* semi-transparent overlay that closes when clicked */}
              <div onClick={() => setIsQuestionOpen(false)} className="absolute inset-0 bg-black/20" />

              <div role="dialog" aria-modal="true" className="absolute inset-y-0 left-0 z-50 w-80 sm:w-96 transform translate-x-0">
                <div className="h-full bg-card border-r border-border shadow-xl p-4 overflow-auto" onClick={(e) => e.stopPropagation()} >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold cursor-pointer" onClick={() => setIsQuestionOpen(false)} >
                      Questions
                    </h3>
                    <button onClick={() => setIsQuestionOpen(false)} className="p-1 rounded-md hover:bg-muted/50" aria-label="Close questions" >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-5 gap-1 mb-3">
                    {questions.map((q, idx) => (
                      <button key={q.id} id={`q-btn-drawer-${idx}`}
                        onClick={() => { 
                          setCurrentQuestion(idx); 
                          setIsQuestionOpen(false); 
                        }}
                        className={`
                          aspect-square rounded-lg text-sm font-medium transition-smooth
                          ${currentQuestion === idx
                            ? "bg-primary text-primary-foreground shadow-medium"
                            : q.answered
                              ? "bg-success/20 text-success border border-success/20"
                              : "bg-muted text-muted-foreground hover:bg-muted/80"
                          }
                        `}
                      >
                        {q.id}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2 text-sm mt-2">
                    <div className="flex items-center justify-between py-2 border-t border-border">
                      <span className="text-muted-foreground">Answered:</span>
                      <span className="font-semibold text-success">{answeredCount}</span>
                    </div>
                    <div className="flex items-center justify-between py-2">
                      <span className="text-muted-foreground">Not Answered:</span>
                      <span className="font-semibold text-destructive">{questions.length - answeredCount}</span>
                    </div>
                  </div>

                  {/* AI Alerts inside Questions drawer */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <h4 className="text-sm font-semibold mb-2">AI Alerts</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 p-2 rounded-lg bg-warning/10 border border-warning/20">
                        <AlertTriangle className="w-4 h-4 text-warning flex-shrink-0" />
                        <span className="text-xs text-warning">Face left frame (2 times)</span>
                      </div>

                      <div className="flex items-center gap-2 p-2 rounded-lg bg-muted">
                        <div className="w-4 h-4 rounded-full bg-muted-foreground/20 flex-shrink-0" />
                        <span className="text-xs text-muted-foreground">Multiple persons</span>
                      </div>

                      <div className="flex items-center gap-2 p-2 rounded-lg bg-destructive/10 border border-destructive/20">
                        <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0" />
                        <span className="text-xs text-destructive">Tab switch attempt</span>
                      </div>

                      <div className="flex items-center gap-2 p-2 rounded-lg bg-muted">
                        <div className="w-4 h-4 rounded-full bg-muted-foreground/20 flex-shrink-0" />
                        <span className="text-xs text-muted-foreground">Head movement</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Floating eye on small screens (left center) — keeps toggling drawer */}
          <button onClick={() => setIsQuestionOpen((s) => !s)}
            className="lg:hidden fixed left-3 top-1/2 z-50 -translate-y-1/2 p-2 rounded-full bg-primary text-white shadow-lg"
            aria-label="Toggle questions" >
            <Eye className="w-5 h-5" />
          </button>

          {/* Floating draggable camera for small screens (starts bottom-left and can be dragged) */}
          <div ref={cameraRef}
            onMouseDown={(e) => {
              startDrag(e.clientX, e.clientY);
              e.preventDefault();
            }}
            onTouchStart={(e) => {
              if (e.touches.length) startDrag(e.touches[0].clientX, e.touches[0].clientY);
            }}
            className="lg:hidden fixed z-50 rounded-lg overflow-hidden border-2 border-primary/20 bg-secondary"
            style={{ left: cameraPos.x, top: cameraPos.y, width: 160, height: 90, touchAction: "none", cursor: "grab", }}
            title="Drag to move camera" >
            <div className="flex items-center justify-between px-2 py-1 bg-card/60">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                <span className="text-xs">Proctor</span>
              </div>
              <button
                onClick={() => {
                  const el = cameraRef.current;
                  const h = el?.offsetHeight ?? 90;
                  const margin = 12;
                  setCameraPos({ x: 8, y: Math.max(64, window.innerHeight - h - margin) });
                }}
                className="p-1" aria-label="Reset camera position" title="Reset camera position" >
                <X className="w-3 h-3" />
              </button>
            </div>
            <div className="flex items-center justify-center h-full">
              <Camera className="w-8 h-8 text-muted-foreground/40" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
