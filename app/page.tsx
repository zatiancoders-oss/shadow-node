import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      
      <footer className="py-12 px-6 border-t border-slate-800 text-center">
        <div className="max-w-7xl mx-auto">
          <p className="text-slate-500 text-sm">
            © 2026 ShadowNode Hosting. All rights reserved. Built for peak performance. <br className="my-2" />
            <span className="text-primary font-bold">Made by Aditya Bajpai</span>
          </p>
        </div>
      </footer>
    </main>
  );
}


