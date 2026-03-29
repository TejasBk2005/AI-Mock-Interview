"use client";

import { useEffect, useRef, useState } from "react";

export default function Interview() {
  const [questions, setQuestions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [scores, setScores] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const [timer, setTimer] = useState(30);
  const [listening, setListening] = useState(false);

  const recognitionRef = useRef<any>(null);
  const transcriptRef = useRef("");

  // LOAD QUESTIONS
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("questions") || "[]");
    setQuestions(data);
    setAnswers(new Array(data.length).fill(""));
    setScores(new Array(data.length).fill(0));
  }, []);

  // 🎤 START MIC
  const startMic = () => {
    const SpeechRecognition =
      (window as any).webkitSpeechRecognition ||
      (window as any).SpeechRecognition;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;

    recognitionRef.current = recognition;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event: any) => {
      let text = "";

      for (let i = 0; i < event.results.length; i++) {
        text += event.results[i][0].transcript + " ";
      }

      transcriptRef.current = text;

      const updated = [...answers];
      updated[index] = text;
      setAnswers(updated);
    };

    recognition.onerror = () => setListening(false);

    recognition.start();
  };

  // 🛑 STOP MIC
  const stopMic = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  // ⏱ TIMER
  useEffect(() => {
    if (timer === 0) {
      finishAnswer();
      return;
    }

    const t = setTimeout(() => setTimer(timer - 1), 1000);
    return () => clearTimeout(t);
  }, [timer]);

  // 🔊 SPEAK QUESTION
  useEffect(() => {
    if (questions.length > 0) {
      const speech = new SpeechSynthesisUtterance(questions[index]);
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(speech);

      setTimer(30);
      transcriptRef.current = "";

      startMic();
    }
  }, [index, questions]);

  // ✅ FINISH ANSWER
  const finishAnswer = async () => {
    stopMic();

    const answer = transcriptRef.current || "";

    const updatedAnswers = [...answers];
    updatedAnswers[index] = answer;
    setAnswers(updatedAnswers);

    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: questions[index],
        answer,
      }),
    });

    const data = await res.json();

    const updatedScores = [...scores];
    updatedScores[index] = data.score;
    setScores(updatedScores);
  };

  // ⏭ NEXT
  const nextQuestion = async () => {
    await finishAnswer();

    if (index < questions.length - 1) {
      setIndex(index + 1);
    } else {
      const total = scores.reduce((a, b) => a + b, 0) / scores.length;

      localStorage.setItem("finalScore", total.toFixed(1));
      window.location.href = "/score";
    }
  };

  return (
    <div className="container">
      <h2 style={{ fontSize: "28px", color: "#1e293b" }}>🤖 AI Interview</h2>

      {/* 📊 PROGRESS BAR */}
      <div
        style={{
          width: "100%",
          height: "10px",
          background: "#e2e8f0",
          borderRadius: "10px",
          overflow: "hidden",
          marginBottom: "15px",
        }}
      >
        <div
          style={{
            width: `${((index + 1) / questions.length) * 100}%`,
            height: "100%",
            background: "linear-gradient(to right, #3b82f6, #6366f1)",
            transition: "0.4s",
          }}
        />
      </div>

      <h3>⏱ {timer}s</h3>

      {questions.length > 0 && (
        <div className="card">
          {/* QUESTION */}
          <p style={{ fontSize: "18px", fontWeight: "600" }}>
            {questions[index]}
          </p>

          {/* 🎤 WAVE ANIMATION */}
          {listening && (
            <div className="wave">
              <span></span>
              <span></span>
              <span></span>
            </div>
          )}

          {/* BUTTONS */}
          <div>
            <button onClick={startMic} disabled={listening}>
              🎤 Start
            </button>

            <button onClick={stopMic} className="stop">
              🛑 Stop
            </button>
          </div>

          {/* STATUS */}
          <p
            style={{
              background: listening ? "#dcfce7" : "#fee2e2",
              color: listening ? "#166534" : "#991b1b",
              padding: "6px 12px",
              borderRadius: "20px",
              display: "inline-block",
            }}
          >
            {listening ? "🎤 Listening..." : "Mic Off"}
          </p>

          {/* ANSWER */}
          <div
            style={{
              background: "#f1f5f9",
              padding: "10px",
              borderRadius: "10px",
              minHeight: "80px",
              marginTop: "10px",
            }}
          >
            <b>Your Answer:</b> {answers[index]}
          </div>

          {/* NEXT */}
          <button onClick={nextQuestion} className="success">
            Next ➡
          </button>
        </div>
      )}
    </div>
  );
}
