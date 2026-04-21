"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import UploadSection from "@/components/UploadSection";
import ResultSection from "@/components/ResultSection";

interface AnalysisResult {
  identifiedItem: string;
  summary: string;
  ideas: {
    title: string;
    description: string;
    tutorialUrl: string;
    difficulty: string;
  }[];
  recycling: string;
  marketValue: string;
}

export default function Home() {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleUpload = async (file: File) => {
    setAnalyzing(true);
    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        let errorMessage = "Failed to analyze image";
        try {
          const errData = await response.json();
          errorMessage = errData.error || errorMessage;
        } catch (e) {
          // If response is not JSON (e.g. HTML error page)
          errorMessage = `Server error (${response.status}): ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      console.error("Upload error:", msg);
      alert("Error: " + msg);
    } finally {
      setAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <main className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary-900/20 via-background to-background pointer-events-none" />
      
      <div className="z-10 flex flex-col flex-grow">
        <Header />
        
        <div className="flex-grow flex flex-col items-center px-4 sm:px-6 lg:px-8 py-12 lg:py-20 max-w-7xl mx-auto w-full">
          <div className="text-center max-w-3xl mb-12 animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Turn your trash into <span className="text-gradient">Treasure</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300">
              Snap a photo of your leftovers or garbage. Our AI will instantly identify it, provide creative upcycling tutorials, and estimate its market value.
            </p>
          </div>

          <div className="w-full max-w-4xl transition-all duration-500 ease-in-out">
            {!result ? (
              <UploadSection onUpload={handleUpload} analyzing={analyzing} />
            ) : (
              <ResultSection result={result} onReset={handleReset} />
            )}
          </div>
        </div>

        <Footer />
      </div>
    </main>
  );
}
