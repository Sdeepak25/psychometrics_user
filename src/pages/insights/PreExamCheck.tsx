import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Camera, Mic, MapPin, Wifi } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function PreExamCheck() {
  // const [cameraStatus, setCameraStatus] = useState<boolean | null>(null);
  // const [micStatus, setMicStatus] = useState<boolean | null>(null);
  const [locationStatus, setLocationStatus] = useState<boolean | null>(null);
  const [internetStatus, setInternetStatus] = useState<string>("Check");

  const navigate = useNavigate();

  // const checkCamera = async () => {
  //   try {
  //     await navigator.mediaDevices.getUserMedia({ video: true });
  //     setCameraStatus(true);
  //   } catch {
  //     setCameraStatus(false);
  //   }
  // };

  // const checkMicrophone = async () => {
  //   try {
  //     await navigator.mediaDevices.getUserMedia({ audio: true });
  //     setMicStatus(true);
  //   } catch {
  //     setMicStatus(false);
  //   }
  // };

  const checkLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      () => setLocationStatus(true),
      () => setLocationStatus(false)
    );
  };

  const checkInternetSpeed = () => {
    const startTime = performance.now();

    fetch("https://www.google.com", { mode: "no-cors" })
      .then(() => {
        const duration = performance.now() - startTime;
        setInternetStatus(duration < 300 ? "Good" : "Slow");
      })
      .catch(() => setInternetStatus("Failed"));
  };

  const handleEmailIns = () => {
    navigate("/insights/instructions");
  };

  return (
    <div className="w-full min-h-screen bg-[#eef2f6] flex justify-center items-center p-4">
      <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-5 sm:p-8 space-y-6">

        {/* HEADING */}
        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-700 leading-tight">
          Pre-Exam Environment Check
        </h1>

        <p className="text-center text-sm sm:text-base text-gray-500">
          Complete all system checks before starting the exam.
        </p>

        {/* CHECK SECTIONS */}
        <div className="space-y-5">

          {/* CARD COMPONENT WRAPPER FOR RESPONSIVENESS */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-xl bg-gray-50 gap-3">
            <div className="flex items-center gap-3">
              <Camera className="h-7 w-7 text-gray-700" />
              <div>
                <p className="font-semibold text-gray-800 text-sm sm:text-base">Camera Check</p>
                <p className="text-xs text-gray-500">Required for proctoring</p>
              </div>
            </div>

            {/* <Button onClick={checkCamera} className="bg-[#0f5257] w-full sm:w-auto">
              {cameraStatus === null
                ? "Check"
                : cameraStatus
                ? "Verified ✓"
                : "Failed ✗"}
            </Button> */}
          </div>

          {/* MICROPHONE */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-xl bg-gray-50 gap-3">
            <div className="flex items-center gap-3">
              <Mic className="h-7 w-7 text-gray-700" />
              <div>
                <p className="font-semibold text-gray-800 text-sm sm:text-base">Microphone Check</p>
                <p className="text-xs text-gray-500">Required for sound validation</p>
              </div>
            </div>

            {/* <Button onClick={checkMicrophone} className="bg-[#0f5257] w-full sm:w-auto">
              {micStatus === null
                ? "Check"
                : micStatus
                ? "Verified ✓"
                : "Failed ✗"}
            </Button> */}
          </div>

          {/* LOCATION */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-xl bg-gray-50 gap-3">
            <div className="flex items-center gap-3">
              <MapPin className="h-7 w-7 text-gray-700" />
              <div>
                <p className="font-semibold text-gray-800 text-sm sm:text-base">Location Access</p>
                <p className="text-xs text-gray-500">Required for exam monitoring</p>
              </div>
            </div>

            <Button onClick={checkLocation} className="bg-[#0f5257] w-full sm:w-auto">
              {locationStatus === null
                ? "Check"
                : locationStatus
                ? "Verified ✓"
                : "Failed ✗"}
            </Button>
          </div>

          {/* INTERNET */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-xl bg-gray-50 gap-3">
            <div className="flex items-center gap-3">
              <Wifi className="h-7 w-7 text-gray-700" />
              <div>
                <p className="font-semibold text-gray-800 text-sm sm:text-base">Internet Speed</p>
                <p className="text-xs text-gray-500">Stable network required</p>
              </div>
            </div>

            <Button onClick={checkInternetSpeed} className="bg-[#0f5257] w-full sm:w-auto">
              {internetStatus}
            </Button>
          </div>

        </div>

        {/* NEXT BUTTON */}
        <div className="pt-2">
          {/* {cameraStatus && micStatus && locationStatus && internetStatus === "Good" ? ( */}
          { locationStatus && internetStatus === "Good" ? (
            <Button
              onClick={handleEmailIns}
              className="w-full h-12 text-lg !bg-primery-600 !hover:bg-primery-700"
            >
              Continue to Exam
            </Button>
          ) : (
            <Button className="w-full h-12 text-lg bg-gray-300 cursor-not-allowed">
              Complete all checks to continue
            </Button>
          )}
        </div>

      </div>
    </div>
  );
}