import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
import FAQ from "@/components/FAQ";
import Locations from "@/components/Locations";
import Testimonials from "@/components/Testimonials";
import Team from "@/components/Team";
import VideoBackground from "@/components/VideoBackground";

const BG_VIDEO_URL = "https://assets.mixkit.co/videos/preview/mixkit-abstract-blue-and-purple-liquid-background-flow-31745-large.mp4";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      
      <div className="relative">
        <VideoBackground src={BG_VIDEO_URL} overlayOpacity={0.8} />
        <Stats />
        <Services />
      </div>

      <Features />

      <div className="relative">
        <VideoBackground src={BG_VIDEO_URL} overlayOpacity={0.85} />
        {/* <Pricing /> */}
        <Team />
      </div>

      <Locations />
      <FAQ />
      <Testimonials />
      
      {/* Community Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold mb-6">Join Our <span className="text-primary text-glow">Community</span></h2>
          <p className="text-slate-400 mb-10 text-lg">
            Connect with thousands of developers and gamers. Get support, share your projects, and stay updated.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="https://discord.gg/txnZpcmSJC" 
              target="_blank" 
              className="px-8 py-4 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-xl font-bold flex items-center gap-3 transition-all transform hover:scale-105"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.419-2.157 2.419z"/></svg>
              Discord Server
            </a>
            <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold border border-slate-700 transition-all transform hover:scale-105">
              Contact Sales
            </button>
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-slate-800 text-center bg-slate-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8 text-left">
            <div className="max-w-xs">
              <h3 className="text-xl font-orbitron font-bold text-white mb-4">SHADOW<span className="text-primary">NODE</span></h3>
              <p className="text-slate-500 text-sm">Next-generation game hosting with elite performance and budget-friendly options.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div>
                <h4 className="text-white font-bold mb-4">Product</h4>
                <ul className="text-slate-500 text-sm space-y-2">

                  <li className="hover:text-primary cursor-pointer">Budget Series</li>
                  <li className="hover:text-primary cursor-pointer">DDoS Protection</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">Company</h4>
                <ul className="text-slate-500 text-sm space-y-2">
                  <li className="hover:text-primary cursor-pointer">About Us</li>
                  <li className="hover:text-primary cursor-pointer">Terms of Service</li>
                  <li className="hover:text-primary cursor-pointer">Privacy Policy</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4">Support</h4>
                <ul className="text-slate-500 text-sm space-y-2">
                  <li className="hover:text-primary cursor-pointer"><a href="https://discord.gg/txnZpcmSJC" target="_blank">Discord</a></li>
                  <li className="hover:text-primary cursor-pointer">Knowledge Base</li>
                  <li className="hover:text-primary cursor-pointer">Billing</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-900">
            <p className="text-slate-500 text-sm">
              © 2026 ShadowNode Hosting. All rights reserved. Built for peak performance. <br className="my-2" />
              <span className="text-primary font-bold">Made with ❤️ by Aditya Bajpai</span>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}



