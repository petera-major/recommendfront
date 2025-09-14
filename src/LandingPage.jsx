import React from "react";
import "./landing.css"; 
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  
  const navigate = useNavigate();  

  const goToApp = () => {
    navigate("/watch");
  }

  return (
    <main
      className=" w-screen h-screen bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: "url('/popcorn.png')" }} 
    >
      <section className="min-h-[60vh] flex items-center justify-center text-center px-6 py-20">

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
         <div className="w-1 h-3 bg-white/50 rounded-full mt-2"></div>
        </div>
       </div>

        <div className="absolute inset-0 bg-black/40 -z-10" />
        <div className="max-w-3xl text-black">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-shadow-lg/80">Stream Flick Movie</h1>
          <p className="text-lg md:text-xl text-shadow-lg/50">
            Find movies & shows that match your vibe across Netflix, Prime, Disney+, and HBO.
          </p>

          <button
            onClick={goToApp}
            className="mt-8 inline-flex items-center justify-center rounded-xl px-6 py-3 font-semibold border transition
            bg-black text-white hover:opacity-90 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-white"
           >
            Enter App
          </button>
        </div>
      </section>

      <FeaturesSection />
      <Footer />
    </main>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="py-16 px-6 max-w-6xl mx-auto grid gap-6 md:grid-cols-3">
      <FeatureCard title="Multi-Platform" desc="Search across Netflix, Disney+, Prime, and HBO." />
      <FeatureCard title="Mood-Based" desc="Tell us the vibe; we’ll match content to it." />
      <FeatureCard title="Trailers" desc="Preview before you commit. Save time." />
    </section>
  );
}

function FeatureCard({ title, desc }) {
  return (
    <div className="border rounded-xl p-6 bg-yellow/90 backdrop-blur">
      <div className="text-xl font-semibold mb-2">{title}</div>
      <div className="text-black/80">{desc}</div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl mb-4 text-yellow-400">Stream Flick Movie</h3>
            <p className="text-white/80 mb-4 leading-relaxed">
                The ultimate destination for premium recommendations happiness one pick at a time.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-white/80">
              <li>Orlando, FL</li>
            </ul>
          </div>
        </div>
        <div className="text-sm text-white/60">
          &copy; {new Date().getFullYear()} Stream Flick. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
