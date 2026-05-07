import React from "react";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff11_1px,transparent_1px)] bg-[size:32px_32px]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#9c48ea]/5 to-[#f271b5]/5"></div>
      
      {/* Animated Hearts */}
      <svg className="heart-float text-secondary w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '5%', animationDuration: '18s', animationDelay: '0s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-primary w-12 h-12" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '12%', animationDuration: '25s', animationDelay: '5s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-secondary w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '18%', animationDuration: '15s', animationDelay: '2s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-primary w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '24%', animationDuration: '22s', animationDelay: '8s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-secondary w-14 h-14" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '30%', animationDuration: '30s', animationDelay: '12s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-primary w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '35%', animationDuration: '12s', animationDelay: '1s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-secondary w-9 h-9" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '40%', animationDuration: '20s', animationDelay: '15s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-primary w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '48%', animationDuration: '17s', animationDelay: '3s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-secondary w-16 h-16" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '55%', animationDuration: '35s', animationDelay: '6s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-primary w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '62%', animationDuration: '21s', animationDelay: '10s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-secondary w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '68%', animationDuration: '28s', animationDelay: '0s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-primary w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '74%', animationDuration: '14s', animationDelay: '4s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-secondary w-12 h-12" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '80%', animationDuration: '32s', animationDelay: '9s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-primary w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '88%', animationDuration: '19s', animationDelay: '13s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      <svg className="heart-float text-secondary w-11 h-11" fill="none" stroke="currentColor" strokeWidth="1" style={{ left: '95%', animationDuration: '26s', animationDelay: '2s' }}>
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path>
      </svg>
      
      <div className="grain-filter absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
    </div>
  );
}
