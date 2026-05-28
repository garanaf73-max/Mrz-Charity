import React, { useState } from "react";
import { 
  Heart, 
  QrCode, 
  ArrowUpRight, 
  Copy, 
  Check, 
  Sparkles, 
  ShieldCheck, 
  Coins,
  ExternalLink
} from "lucide-react";

export default function App() {
  const upiUrl = "upi://pay?pa=paytmqr5nngab@ptys&pn=Paytm&tn=Verified Paytm Merchant";
  const upiId = "paytmqr5nngab@ptys";
  
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handlePayDirectly = () => {
    // Attempt redirecting to UPI native deep-link
    window.location.href = upiUrl;
  };

  const handleCopyUPI = () => {
    navigator.clipboard.writeText(upiId).then(() => {
      setCopied(true);
      setShowToast(true);
      setTimeout(() => {
        setCopied(false);
      }, 3000);
      setTimeout(() => {
        setShowToast(false);
      }, 4000);
    });
  };

  return (
    <div className="relative min-h-screen bg-[#07070a] text-zinc-100 font-sans overflow-x-hidden flex flex-col justify-between selection:bg-yellow-500 selection:text-black">
      
      {/* Liquid Organic Glass Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Yellow Blob 1 */}
        <div 
          className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-yellow-500/10 rounded-full mix-blend-screen filter blur-[100px] animate-float-slow animate-liquid-1"
        />
        {/* Yellow Blob 2 */}
        <div 
          className="absolute top-[40%] -right-[15%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] bg-yellow-400/8 rounded-full mix-blend-screen filter blur-[120px] animate-float-reverse animate-liquid-2"
        />
        {/* Center Accent Blob */}
        <div 
          className="absolute top-[20%] left-[30%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-yellow-600/5 rounded-full mix-blend-screen filter blur-[90px] animate-liquid-3"
        />
        {/* Dark Obsidian Overlay Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f2e_1px,transparent_1px),linear-gradient(to_bottom,#1f1f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-[0.07]" />
      </div>

      {/* Decorative Top Accent Bar */}
      <div className="h-[4px] w-full bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600 shadow-[0_2px_20px_rgba(250,204,21,0.5)] z-20" />

      {/* Main Container */}
      <main className="relative flex-1 flex flex-col items-center justify-center px-4 py-12 z-10 w-full max-w-4xl mx-auto">
        
        {/* Big Text: MRZ CHARITY */}
        <h1 className="text-6xl md:text-8xl font-black tracking-tight text-center relative pointer-events-none">
          <span className="block bg-gradient-to-b from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent opacity-90">
            MRZ CHARITY
          </span>
          <span className="absolute -inset-1 block bg-gradient-to-b from-yellow-400 via-amber-300 to-yellow-600 bg-clip-text text-transparent blur-2xl opacity-30 select-none">
            MRZ CHARITY
          </span>
        </h1>

        {/* Title: For MRZ Jasi */}
        <div className="mt-2 mb-8 relative">
          <h2 className="text-xl md:text-3xl font-semibold tracking-wider text-center bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 bg-clip-text text-transparent font-sans px-2 relative z-10 text-glow-yellow">
            For MRZ Jasi
          </h2>
          <div className="absolute -inset-x-4 h-px bottom-0 bg-gradient-to-r from-transparent via-yellow-500/55 to-transparent shadow-[0_1px_10px_rgba(250,204,21,0.4)]" />
        </div>

        {/* Liquid Glass QR Hub Card */}
        <div className="w-full max-w-md relative group">
          {/* Card Border Glow Background (Changes color dynamically) */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-yellow-500 to-amber-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-35 transition-opacity duration-500 pointer-events-none" />

          {/* Core Liquid Glass Card */}
          <div className="relative glass-gloss-yellow border border-yellow-500/20 rounded-3xl p-6 md:p-8 backdrop-blur-xl flex flex-col items-center gap-6 overflow-hidden">
            
            {/* Top Gloss Highlight Sweep */}
            <div className="absolute top-0 inset-x-0 h-[200px] bg-gradient-to-b from-yellow-400/[0.05] to-transparent pointer-events-none" />
            
            {/* Gloss Reflection Line */}
            <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_45%,rgba(250,204,21,0.1)_50%,transparent_55%)] -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

            {/* Verification Tag */}
            <div className="w-full flex justify-between items-center bg-zinc-950/40 border border-zinc-800/40 rounded-2xl px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
                </div>
                <span className="text-xs font-mono font-medium tracking-wider text-zinc-400">
                  Verified UPI Merchant
                </span>
              </div>
              <div className="flex items-center gap-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/25 px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase">
                <ShieldCheck className="w-3.5 h-3.5" />
                Active
              </div>
            </div>

            {/* QR Image Container with Scanning Effect */}
            <div className="relative scan-bar rounded-2xl p-3 bg-white border-2 border-yellow-500/40 shadow-[0_0_25px_rgba(250,204,21,0.15)] group-hover:border-yellow-400 transition-colors duration-300 w-full aspect-square max-w-[280px] flex items-center justify-center overflow-hidden">
              <img 
                src="https://i.imgur.com/VZrnuDp.jpeg" 
                alt="UPI Payment QR Code for MRZ Jasi" 
                className="w-full h-full object-contain rounded-lg select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Sub-label under QR */}
            <div className="flex items-center gap-2 bg-zinc-950/60 border border-zinc-800/80 rounded-xl px-3.5 py-2 w-full text-center justify-center text-xs select-none">
              <QrCode className="w-4 h-4 text-yellow-400 flex-shrink-0" />
              <span className="text-zinc-400 font-mono tracking-tight">Scan QR with Google Pay, PhonePe, or Paytm</span>
            </div>

            {/* Pay Directly Button (Deep Link with Native Safe Support) */}
            <a
              href={upiUrl}
              target="_top"
              id="pay-directly-btn"
              className="w-full relative group/btn h-14 bg-gradient-to-r from-yellow-500 via-amber-400 to-yellow-600 hover:from-yellow-400 hover:via-amber-300 hover:to-yellow-500 text-black font-extrabold text-base rounded-2xl flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_4px_24px_rgba(250,204,21,0.3)] hover:shadow-[0_8px_32px_rgba(250,204,21,0.55)] cursor-pointer active:scale-[0.98] outline-none border border-yellow-300/30 overflow-hidden text-center select-none no-underline"
              onClick={(e) => {
                // Fail-safe programmatic invocation for environments that block direct standard top redirects inside frames
                try {
                  window.parent.location.href = upiUrl;
                } catch (err) {
                  window.location.href = upiUrl;
                }
              }}
            >
              <Coins className="w-5 h-5 flex-shrink-0 transition-transform duration-300 group-hover/btn:translate-y-[-2px]" />
              <span className="tracking-wide text-black font-extrabold">Pay Directly</span>
              <ArrowUpRight className="w-5 h-5 flex-shrink-0 transition-all duration-300 group-hover/btn:translate-x-1 group-hover/btn:translate-y-[-1px]" />
              
              {/* Dynamic shining shimmer overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.45),transparent)] -translate-x-full group-hover/btn:animate-[shine-sweep_1.5s_infinite]" />
            </a>

            {/* Auxiliary Copy Action for Fallback */}
            <div className="w-full h-px bg-zinc-800/40 my-1" />

            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
              <div className="text-zinc-400 text-xs font-mono select-all">
                Merchant UPI ID: <span className="text-yellow-400 h-8 font-semibold">{upiId}</span>
              </div>
              <button
                onClick={handleCopyUPI}
                className="flex items-center gap-1.5 text-xs text-yellow-400/90 hover:text-yellow-400 transition-colors py-1.5 px-3 rounded-lg hover:bg-yellow-500/5 font-medium border border-transparent hover:border-yellow-500/10 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy UPI ID</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>

      </main>

      {/* Decorative Custom Bottom Bar */}
      <footer className="relative w-full py-6 px-4 border-t border-zinc-900 bg-zinc-950/20 backdrop-blur-md text-center z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-center text-xs font-mono text-zinc-650 tracking-wider">
          <span>MRZ CHARITY • FOR mrz jasi</span>
        </div>
      </footer>

      {/* Touch Notification Toast */}
      {showToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-yellow-500 text-black border border-yellow-400 px-6 py-3.5 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.5),0_0_20px_rgba(250,204,21,0.35)] flex items-center gap-3 font-semibold text-sm z-50 animate-bounce">
          <Check className="w-4 h-4 stroke-[3px]" />
          <span>UPI Address copied to clipboard!</span>
        </div>
      )}

    </div>
  );
}
