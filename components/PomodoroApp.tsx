"use client";

import { useState, useEffect } from "react";

export default function PomodoroApp() {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isActive, setIsActive] = useState(false);
  const [isBreak, setIsBreak] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Switch modes automatically when time is up
      setIsActive(false);
      setIsBreak(!isBreak);
      setTimeLeft(isBreak ? 25 * 60 : 5 * 60);
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft, isBreak]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setIsBreak(false);
    setTimeLeft(25 * 60);
  };

  const setMode = (breakMode: boolean) => {
    setIsActive(false);
    setIsBreak(breakMode);
    setTimeLeft(breakMode ? 5 * 60 : 25 * 60);
  };

  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, "0");
  const seconds = (timeLeft % 60).toString().padStart(2, "0");

  // Calculate generic progress percentage for the circular ring
  const totalSeconds = isBreak ? 5 * 60 : 25 * 60;
  const progress = ((totalSeconds - timeLeft) / totalSeconds) * 100;

  return (
    <div className="bg-background/80 backdrop-blur-sm border border-muted/20 rounded-[2.5rem] p-8 md:p-12 shadow-2xl max-w-md w-full mx-auto relative overflow-hidden">
      {/* Background glow specific to mode */}
      <div 
        className={`absolute -top-32 -right-32 w-64 h-64 rounded-full blur-3xl opacity-20 transition-colors duration-1000 ${isBreak ? 'bg-secondary' : 'bg-primary'}`} 
      />
      
      <div className="relative z-10">
        <div className="flex justify-center space-x-4 mb-10">
          <button 
            onClick={() => setMode(false)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
              !isBreak 
                ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                : 'bg-muted/10 text-muted hover:bg-muted/20 hover:text-foreground'
            }`}
          >
            Focus
          </button>
          <button 
            onClick={() => setMode(true)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
              isBreak 
                ? 'bg-secondary text-white shadow-lg shadow-secondary/30' 
                : 'bg-muted/10 text-muted hover:bg-muted/20 hover:text-foreground'
            }`}
          >
            Break
          </button>
        </div>

        <div className="flex justify-center mb-10">
          <div className="relative w-64 h-64 flex items-center justify-center">
            {/* SVG Progress Ring */}
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle 
                cx="50" cy="50" r="46" 
                fill="none" 
                className="stroke-muted/10" 
                strokeWidth="4" 
              />
              <circle 
                cx="50" cy="50" r="46" 
                fill="none" 
                className={`transition-all duration-1000 ease-linear ${isBreak ? 'stroke-secondary' : 'stroke-primary'}`} 
                strokeWidth="4" 
                strokeDasharray={`${progress * 2.89} 289`} // 2 * PI * r (46) approx 289 
                strokeLinecap="round"
              />
            </svg>
            <span className="text-6xl font-bold tracking-tighter tabular-nums drop-shadow-md">
              {minutes}:{seconds}
            </span>
          </div>
        </div>

        <div className="flex justify-center space-x-6">
          <button 
            onClick={toggleTimer}
            className={`w-16 h-16 flex items-center justify-center rounded-2xl shadow-xl transition-transform hover:scale-105 active:scale-95 ${
              isBreak ? 'bg-secondary hover:bg-secondary/90' : 'bg-primary hover:bg-primary/90'
            }`}
          >
            {isActive ? (
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-6 h-6 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
            )}
          </button>
          
          <button 
            onClick={resetTimer}
            className="w-16 h-16 flex items-center justify-center rounded-2xl bg-muted/10 text-foreground/70 hover:bg-muted/20 hover:text-foreground transition-all hover:scale-105 active:scale-95"
            aria-label="Reset Timer"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
