"use client";
import { useState, useEffect } from "react";

export default function Preloader({ duration = 1500 }) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden z-50 bg-black">
      {/* Hero-style gradient & glowing blobs */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cyan-900/20 via-transparent to-black" />
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />

      {/* Local image with alternating blue-purple neon pulse */}
      <img
        src="/images/brian.JPEG"
        alt="Brian Cheruiyot"
        className="w-40 h-40 object-cover rounded-full neon-pulse"
      />

      {/* Welcome text */}
      <h1 className="mt-6 text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent animate-pulse">
        Welcome Back
      </h1>
    </div>
  );
}
