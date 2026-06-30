"use client";

import { useState, useEffect } from "react";

export default function ChristmasLights() {
  const [isOn, setIsOn] = useState(true);
  const [blinking, setBlinking] = useState(false);
  const [blinkState, setBlinkState] = useState(true);

  // Handle the blinking effect timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOn && blinking) {
      interval = setInterval(() => {
        setBlinkState((prev) => !prev);
      }, 500); // Blink every 500ms
    } else {
      setBlinkState(true); // Reset to solid state when not blinking
    }
    return () => clearInterval(interval);
  }, [isOn, blinking]);

  // Generate an array of lights with different colors
  const colors = [
    "bg-red-500 shadow-red-500", 
    "bg-green-500 shadow-green-500", 
    "bg-blue-500 shadow-blue-500", 
    "bg-yellow-400 shadow-yellow-400",
    "bg-pink-500 shadow-pink-500",
    "bg-purple-500 shadow-purple-500",
  ];

  const lights = Array.from({ length: 12 }).map((_, i) => ({
    id: i,
    colorClass: colors[i % colors.length]
  }));

  const isLightActive = isOn && blinkState;

  return (
    <div className="bg-[#0f1115]/90 backdrop-blur-sm border border-muted/20 rounded-[2.5rem] p-8 shadow-2xl w-full mx-auto overflow-hidden relative">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-foreground mb-2">Festive Lights</h3>
        <p className="text-muted/80 text-sm">Interactive CSS glow and animation</p>
      </div>

      {/* The wire and lights */}
      <div className="relative py-12 px-4 mb-8">
        {/* The overarching wire */}
        <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-black/50 -translate-y-1/2" />
        
        <div className="flex justify-between relative z-10 w-full">
          {lights.map((light, index) => {
            // Add a staggering hanging effect
            const yOffset = index % 2 === 0 ? "translate-y-2" : "-translate-y-2";
            
            return (
              <div 
                key={light.id} 
                className={`relative flex flex-col items-center ${yOffset}`}
              >
                {/* The "bulb base" attaching to the wire */}
                <div className="w-2 h-3 bg-gray-800 rounded-t-sm z-10" />
                
                {/* The light bulb */}
                <div 
                  className={`w-6 h-8 rounded-full rounded-b-xl transition-all duration-300 ${light.colorClass} 
                  ${isLightActive 
                    ? `shadow-[0_0_15px_2px_currentColor] opacity-100` 
                    : `opacity-20 shadow-none saturate-50 brightness-50`
                  }`}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-20">
        <button
          onClick={() => setIsOn(!isOn)}
          className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all ${
            isOn 
              ? "bg-red-500/20 text-red-500 border border-red-500/30 hover:bg-red-500/30" 
              : "bg-green-500/20 text-green-500 border border-green-500/30 hover:bg-green-500/30"
          }`}
        >
          {isOn ? "Turn Off" : "Turn On"}
        </button>

        <button
          onClick={() => setBlinking(!blinking)}
          disabled={!isOn}
          className={`flex-1 py-3 px-6 rounded-xl font-bold transition-all border ${
            !isOn 
              ? "opacity-50 cursor-not-allowed border-muted/20 text-muted" 
              : blinking 
                ? "bg-primary/20 text-primary border-primary/30 hover:bg-primary/30" 
                : "bg-muted/10 text-foreground border-muted/20 hover:bg-muted/20"
          }`}
        >
          {blinking ? "Stop Blinking" : "Start Blinking"}
        </button>
      </div>
    </div>
  );
}
