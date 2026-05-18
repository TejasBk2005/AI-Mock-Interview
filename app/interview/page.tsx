"use client";

import { useEffect, useRef, useState } from "react";
import * as faceapi from "face-api.js";

export default function Interview() {
  const [questions, setQuestions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);

  const [index, setIndex] = useState(0);
  const [timer, setTimer] = useState(30);
  const [listening, setListening] = useState(false);

  const [warning, setWarning] = useState("");
  const [violations, setViolations] = useState(0);

  const recognitionRef = useRef<any>(null);
  const transcriptRef = useRef("");
  const videoRef = useRef<HTMLVideoElement>(null);

  const lastFacePos = useRef<number | null>(null);
  const faceMissingCount = useRef(0);
  const intervals = useRef<any[]>([]);

  // ================= TRAFFIC TRACKER =================
  const track = async (event: string, interviewId?: number) => {
    try {
      const userId = localStorage.getItem("user_id");

      await fetch("/api/traffic", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          event,
          interviewId,
        }),
      });
    } catch {
      console.log("Tracking failed");
    }
  };

  // ================= LOAD QUESTIONS =================
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("questions") || "[]");

    const clean = data.map((q: string) => q.replace(/Q\d+:?/gi, "").trim());

    setQuestions(clean);
    setAnswers(new Array(clean.length).fill(""));
    let userId = localStorage.getItem("user_id");

    if (!userId) {
      userId = "user_" + Math.random().toString(36).substring(2, 9);
      localStorage.setItem("user_id", userId);
    }
    if (!userId) {
      userId = "user_" + Math.random().toString(36).substring(2, 9);
      localStorage.setItem("user_id", userId);
    }

    // ✅ TRACK START
    track("VISITED");
    track("INTERVIEW_STARTED");
  }, []);

  // ================= LOAD FACE MODEL =================
  useEffect(() => {
    const load = async () => {
      const MODEL_URL = "/models";
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      console.log("✅ Face Model Loaded");
      startFaceDetection();
    };
    load();
  }, []);

  // ================= CAMERA =================
  useEffect(() => {
    startCamera();

    const handleVisibility = () => {
      if (document.hidden) {
        triggerViolation("⚠️ Tab switched!");
        track("TAB_SWITCH");
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      intervals.current.forEach(clearInterval);
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      startAudioMonitor(stream);
    } catch {
      triggerViolation("⚠️ Camera/Mic blocked!");
      track("CAMERA_BLOCKED");
    }
  };

  // ================= FACE DETECTION =================
  const startFaceDetection = () => {
    const id = setInterval(async () => {
      if (!videoRef.current || videoRef.current.readyState !== 4) return;

      const detections = await faceapi.detectAllFaces(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions(),
      );

      if (detections.length === 0) {
        faceMissingCount.current++;

        if (faceMissingCount.current >= 2) {
          triggerViolation("⚠️ Face not visible!");
          track("NO_FACE");
        }
        return;
      }

      faceMissingCount.current = 0;

      if (detections.length > 1) {
        triggerViolation("⚠️ Multiple people detected!");
        track("MULTIPLE_PEOPLE");
      }

      const box = detections[0].box;
      const centerX = box.x + box.width / 2;
      const centerY = box.y + box.height / 2;

      if (lastFacePos.current !== null) {
        const diff = Math.abs(centerX - lastFacePos.current);

        if (diff > 80) {
          triggerViolation("⚠️ Looking away!");
          track("LOOKING_AWAY");
        }
      }

      lastFacePos.current = centerX;

      if (centerY > 300) {
        triggerViolation("📱 Looking down (possible phone usage)");
        track("LOOKING_DOWN");
      }
    }, 3000);

    intervals.current.push(id);
  };

  // ================= AUDIO =================
  const startAudioMonitor = (stream: MediaStream) => {
    const ctx = new AudioContext();
    const analyser = ctx.createAnalyser();
    const mic = ctx.createMediaStreamSource(stream);

    mic.connect(analyser);

    const data = new Uint8Array(analyser.frequencyBinCount);

    const id = setInterval(() => {
      analyser.getByteFrequencyData(data);

      const volume = data.reduce((a, b) => a + b, 0) / data.length;

      if (listening && volume < 5) {
        triggerViolation("⚠️ No voice detected!");
        track("NO_VOICE");
      }

      if (volume > 150) {
        triggerViolation("⚠️ Background noise detected!");
        track("NOISE");
      }
    }, 4000);

    intervals.current.push(id);
  };

  // ================= VIOLATION =================
  const triggerViolation = (msg: string) => {
    setWarning(msg);

    track("VIOLATION"); // ✅ TRACK

    setViolations((prev) => {
      const count = prev + 1;

      if (count >= 3) {
        alert("❌ Interview terminated");
        window.location.href = "/score";
      }

      return count;
    });

    setTimeout(() => setWarning(""), 3000);
  };

  // ================= MIC =================
  const startMic = () => {
    const SpeechRecognition =
      (window as any).webkitSpeechRecognition ||
      (window as any).SpeechRecognition;

    if (!SpeechRecognition) return;

    recognitionRef.current?.stop();

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;

    recognitionRef.current = recognition;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event: any) => {
      let text = "";

      for (let i = 0; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          text += event.results[i][0].transcript + " ";
        }
      }

      if (text.trim()) {
        transcriptRef.current = text;

        const updated = [...answers];
        updated[index] = text;
        setAnswers(updated);
      }
    };

    recognition.onerror = () => setListening(false);

    recognition.start();
  };

  const stopMic = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  // ================= TIMER =================
  useEffect(() => {
    if (timer === 0) {
      autoNext();
      return;
    }

    const t = setTimeout(() => setTimer((t) => t - 1), 1000);
    return () => clearTimeout(t);
  }, [timer]);

  // ================= QUESTION CHANGE =================
  useEffect(() => {
    if (questions.length > 0) {
      recognitionRef.current?.stop();
      setListening(false);

      transcriptRef.current = "";

      // ✅ TRACK QUESTION CHANGE
      track("QUESTION_CHANGED", index);

      const speech = new SpeechSynthesisUtterance(questions[index]);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(speech);

      setTimer(30);

      setTimeout(() => {
        startMic();
      }, 800);
    }
  }, [index, questions]);

  // ================= FINISH =================
  const finishAnswer = async () => {
    try {
      stopMic();

      const answer = transcriptRef.current.trim() || "No answer";

      const updatedAnswers = [...answers];
      updatedAnswers[index] = answer;

      const updatedScores = updatedAnswers.map((a) =>
        a === "No answer" ? 0 : 8,
      );

      setAnswers(updatedAnswers);

      return { updatedAnswers, updatedScores };
    } catch {
      return {
        updatedAnswers: answers,
        updatedScores: new Array(answers.length).fill(0),
      };
    }
  };

  // ================= NEXT =================
  const autoNext = async () => {
    const result = await finishAnswer();
    if (!result) return;

    const { updatedAnswers, updatedScores } = result;

    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
    } else {
      const total =
        updatedScores.reduce((a, b) => a + b, 0) / (updatedScores.length || 1);
      let status = "REJECTED";

      if (total >= 7) status = "SELECTED";
      else if (total >= 5) status = "SHORTLISTED";

      try {
        await fetch("/api/save-interview", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            role: "Frontend Developer",
            experience: "2",
            questions: questions,
            answers: updatedAnswers,
            score: total,
            status: status,
          }),
        });

        console.log("✅ Saved to DB");

        // ✅ TRACK COMPLETION
        await track("INTERVIEW_COMPLETED");
        if (total >= 7) {
          await track("SELECTED");
        } else if (total >= 4) {
          await track("SHORTLISTED");
        } else {
          await track("REJECTED");
        }
      } catch (err) {
        console.error("❌ Save failed", err);
      }

      localStorage.setItem("answers", JSON.stringify(updatedAnswers));
      localStorage.setItem("finalScore", total.toFixed(1));

      window.location.href = "/score";
    }
  };

  // ================= UI =================
  return (
    <div className="container">
      <video
        ref={videoRef}
        autoPlay
        muted
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          width: "150px",
          borderRadius: "10px",
          border: "2px solid #3b82f6",
        }}
      />

      <h2>🤖 AI Interview</h2>

      {warning && (
        <div style={{ background: "#fee2e2", padding: "10px" }}>{warning}</div>
      )}

      <p>⚠ Violations: {violations}/3</p>
      <h3>⏱ {timer}s</h3>

      {questions.length > 0 && (
        <div className="card">
          <p>{questions[index]}</p>

          <button onClick={startMic} disabled={listening}>
            🎤 Start
          </button>

          <button onClick={stopMic}>🛑 Stop</button>

          <p>{listening ? "Listening..." : "Mic Off"}</p>

          <div>
            <b>Your Answer:</b> {answers[index]}
          </div>

          <button onClick={autoNext}>Next ➡</button>
        </div>
      )}
    </div>
  );
}
