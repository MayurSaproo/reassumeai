import { useState, useEffect } from 'react';

// --- Animated Circular Progress Component ---
const CircularProgress = ({ percentage, label, size = 140 }) => {
  const radius = 50;
  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const [offset, setOffset] = useState(circumference);

  useEffect(() => {
    const timer = setTimeout(() => {
      const progressOffset = circumference - (percentage / 100) * circumference;
      setOffset(progressOffset);
    }, 150);
    return () => clearTimeout(timer);
  }, [percentage, circumference]);

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white/40 dark:bg-gray-800/40 backdrop-blur-md rounded-3xl border border-gray-200/50 dark:border-gray-700/50 shadow-lg w-full transition-colors">
      <div className="relative" style={{ width: size, height: size }}>
        <svg height={size} width={size} className="transform -rotate-90">
          <circle
            stroke="currentColor"
            fill="transparent"
            strokeWidth={stroke}
            className="text-gray-200 dark:text-gray-700 transition-colors"
            r={normalizedRadius}
            cx={size / 2}
            cy={size / 2}
          />
          <circle
            stroke="url(#purpleIndigoGradient)"
            fill="transparent"
            strokeWidth={stroke}
            strokeDasharray={`${circumference} ${circumference}`}
            style={{ strokeDashoffset: offset }}
            strokeLinecap="round"
            r={normalizedRadius}
            cx={size / 2}
            cy={size / 2}
            className="transition-all duration-1000 ease-out"
          />
          <defs>
            <linearGradient id="purpleIndigoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-gray-900 dark:text-white tracking-tight">{percentage}%</span>
        </div>
      </div>
      <p className="mt-4 text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest text-center w-full truncate px-2">{label}</p>
    </div>
  );
};

function App() {
  const [activeTab, setActiveTab] = useState('main');
  // Changed default state to false (Light Mode by default)
  const [darkMode, setDarkMode] = useState(false);

  // Analyzer / Calculator Parameters
  const [file, setFile] = useState(null);
  const [experience, setExperience] = useState(0);
  const [education, setEducation] = useState("Bachelors");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  // Apply Dark Mode Class to HTML body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

// --- PRODUCTION API URL CONFIGURATION ---
  // This automatically switches between your local machine and your live Vercel deployment.
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
  
  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please select a PDF file first.");
    setLoading(true);
    setResults(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("experience", experience);
    formData.append("education", education);

    try {
// 1. Grab the URL from Vercel (or default to localhost if testing locally)
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// 2. Use it in your fetch request!
const response = await fetch(`${API_BASE_URL}/analyze-resume`, {
  method: "POST",
  body: formData,
});      const data = await response.json();
      setResults(data);
    } catch (error) {
      alert("Could not connect to the backend engine.");
    }
    setLoading(false);
  };

  // Functional Contact Form Handler
  const handleContactSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    window.location.href = `mailto:admin@reassumeai.com?subject=Contact from ${name}&body=${message} %0D%0A%0D%0AReply to: ${email}`;
  };

  // --- Background Domains List ---
  const bgDomains = [
    { text: "Data Scientist", top: "15%", left: "5%", delay: "0s", rotate: "-10deg" },
    { text: "Machine Learning Engineer", top: "25%", right: "8%", delay: "2s", rotate: "5deg" },
    { text: "Data Engineer", bottom: "20%", left: "10%", delay: "1s", rotate: "-5deg" },
    { text: "Generative AI Specialist", top: "50%", left: "20%", delay: "4s", rotate: "15deg" },
    { text: "Full-Stack Developer", bottom: "35%", right: "15%", delay: "0.5s", rotate: "-15deg" },
    { text: "Frontend Engineer", top: "10%", right: "30%", delay: "3s", rotate: "8deg" },
    { text: "Backend Engineer", bottom: "10%", right: "30%", delay: "2.5s", rotate: "-8deg" },
    { text: "Mobile App Developer", top: "40%", left: "5%", delay: "1.5s", rotate: "12deg" },
    { text: "DevOps Engineer", top: "70%", left: "8%", delay: "5s", rotate: "-12deg" },
    { text: "System Administrator", bottom: "15%", left: "40%", delay: "3.5s", rotate: "4deg" },
    { text: "Product Manager", top: "5%", left: "40%", delay: "4.5s", rotate: "-4deg" },
    { text: "UI/UX Designer", top: "60%", right: "5%", delay: "1.2s", rotate: "10deg" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-500 selection:bg-purple-500 selection:text-white overflow-x-hidden">
      
      {/* --- Fixed Navigation Header --- */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-900/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('main')}>
            <div className="w-10 h-10 flex items-center justify-center bg-linear-to-br from-purple-600 to-indigo-600 text-white font-black rounded-xl text-lg shadow-md">Ra</div>
            <span className="font-black text-xl tracking-tighter hidden sm:block">Reassume<span className="text-purple-600">ai</span></span>
          </div>
          
          <div className="flex items-center gap-6 sm:gap-10">
            <div className="flex gap-4 sm:gap-8">
              {['main', 'about', 'contact'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`text-[10px] sm:text-xs font-bold uppercase tracking-widest transition-colors ${activeTab === tab ? 'text-purple-600' : 'text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
                >
                  {tab === 'main' ? 'Home' : tab}
                </button>
              ))}
            </div>

            {/* Simple Toggle Button */}
            <div className="flex items-center gap-3 border-l border-gray-200 dark:border-gray-800 pl-4 sm:pl-8 transition-colors">
              <span className="text-xs text-gray-400">☀️</span>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`relative inline-flex h-6 w-12 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-950 ${darkMode ? 'bg-purple-600' : 'bg-gray-300'}`}
              >
                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ease-in-out ${darkMode ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
              <span className="text-xs text-gray-400">🌙</span>
            </div>
          </div>
        </div>
      </nav>

      {/* --- Dynamic Background Words (Only on Main) --- */}
      {activeTab === 'main' && (
        <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30 dark:opacity-20 z-0">
          {bgDomains.map((domain, i) => (
            <div 
              key={i} 
              // Changed size to text-xs/text-sm and made the color more subtle
              className="absolute font-black text-xs sm:text-sm text-gray-300 dark:text-gray-800 whitespace-nowrap transition-colors"
              style={{
                top: domain.top, left: domain.left, right: domain.right, bottom: domain.bottom,
                transform: `rotate(${domain.rotate})`
              }}
            >
              <div className="animate-float" style={{ animationDelay: domain.delay }}>
                {domain.text}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* --- Main Platform Layout --- */}
      <div className="pt-10 relative z-10">
        
        {/* 1. HERO LANDING PAGE */}
        {activeTab === 'main' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 min-h-[calc(100vh-80px)] flex items-center py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full items-center">
              
              <div className="lg:col-span-6 space-y-8 text-center lg:text-left animate-slide-right">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 dark:bg-purple-900/20 border border-purple-200/50 dark:border-purple-800/50 text-purple-700 dark:text-purple-300 font-bold text-[10px] sm:text-xs tracking-widest uppercase transition-colors">
                  Powered by React, FastAPI & Scikit-Learn
                </div>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1]">
                  Discover Your  <br />
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-purple-500 via-indigo-500 to-blue-500">Tech Potential.</span>
                </h1>
                <p className="text-lg text-gray-500 dark:text-gray-400 font-medium max-w-xl mx-auto lg:mx-0 leading-relaxed transition-colors">
                  Upload your professional profile to analyze skill variance indexes, map structural match vectors, and pinpoint exact domain knowledge gaps automatically.
                </p>
                <div className="pt-4 flex justify-center lg:justify-start">
                  <button
                    onClick={() => setActiveTab('analyzer')}
                    className="px-8 py-4 sm:px-10 sm:py-5 bg-gray-900 dark:bg-white text-white dark:text-gray-950 font-black text-xs sm:text-sm tracking-wider rounded-2xl shadow-xl transition-all hover:scale-[1.02] hover:shadow-purple-500/25 active:scale-95 flex items-center gap-3"
                  >
                    LAUNCH AI CALCULATOR
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 animate-slide-left hidden md:block">
                <div className="relative p-6 sm:p-8 rounded-[2.5rem] bg-white/50 dark:bg-gray-900/50 backdrop-blur-xl border border-gray-200/60 dark:border-gray-800/60 shadow-2xl overflow-hidden transition-colors">
                  <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl"></div>
                  
                  <div className="space-y-6 relative z-10">
                    <div className="flex justify-between items-center border-b border-gray-200 dark:border-gray-800 pb-4 transition-colors">
                      <span className="text-[10px] font-black tracking-widest text-gray-400 uppercase">System Overview Preview</span>
                      <div className="flex gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-[#FF5F56] transition-colors"></span>
                      <span className="w-3 h-3 rounded-full bg-[#FFBD2E] transition-colors"></span>
                      <span className="w-3 h-3 rounded-full bg-[#27C93F] transition-colors"></span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-5 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-colors">
                        <p className="text-[10px] font-black text-gray-400 tracking-wider">PRIMARY FIT</p>
                        <p className="text-lg sm:text-xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-purple-500 to-indigo-500 mt-1">DATA SCIENTIST</p>
                      </div>
                      <div className="p-5 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm transition-colors">
                        <p className="text-[10px] font-black text-gray-400 tracking-wider">CONFIDENCE INDEX</p>
                        <p className="text-lg sm:text-xl font-extrabold text-gray-900 dark:text-white mt-1 transition-colors">94.2% ACCURACY</p>
                      </div>
                    </div>

                    <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm space-y-3 transition-colors">
                      <div className="flex justify-between text-[10px] font-black text-gray-400 tracking-widest">
                        <span>MODEL ALIGNMENT MAP</span>
                        <span className="text-purple-500">85% OPTIMIZED</span>
                      </div>
                      <div className="w-full bg-gray-100 dark:bg-gray-800 h-3 rounded-full overflow-hidden transition-colors">
                        <div className="bg-linear-to-r from-purple-500 to-indigo-500 h-full w-[85%] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* 2. CORE WORKSPACE / CALCULATOR */}
        {activeTab === 'analyzer' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 animate-fade-in-up">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white dark:bg-gray-900/80 backdrop-blur-lg p-6 sm:p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl transition-colors">
                  <div className="mb-6">
                    <h2 className="text-xl font-black tracking-tight text-gray-900 dark:text-white transition-colors">ENGINE CONTROL</h2>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 transition-colors">Configure profile data variables.</p>
                  </div>

                  <form onSubmit={handleAnalyze} className="space-y-6">
                    <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-6 text-center bg-gray-50 hover:bg-gray-100 dark:bg-gray-950/50 dark:hover:bg-gray-900 transition-colors">
                      <input 
                        type="file" 
                        accept=".pdf" 
                        onChange={(e) => setFile(e.target.files[0])} 
                        className="w-full text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 file:bg-gray-900 dark:file:bg-white file:text-white dark:file:text-gray-900 file:border-0 file:px-4 file:py-2 file:rounded-xl file:font-bold file:mr-3 file:cursor-pointer file:transition-transform hover:file:scale-105 transition-colors" 
                      />
                      <p className="text-[10px] text-gray-400 mt-3 font-bold uppercase tracking-widest">Accepts .PDF Profiles</p>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-950/50 p-5 rounded-2xl border border-gray-100 dark:border-gray-800 transition-colors">
                      <div className="flex justify-between text-xs font-bold tracking-widest mb-4">
                        <span className="text-gray-500 dark:text-gray-400 transition-colors">EXPERIENCE</span>
                        <span className="text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/30 px-2 py-0.5 rounded transition-colors">{experience} YRS</span>
                      </div>
                      <input 
                        type="range" min="0" max="15" 
                        value={experience} 
                        onChange={(e) => setExperience(Number(e.target.value))} 
                        className="w-full accent-purple-600 cursor-pointer" 
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={loading} 
                      className="w-full py-4 sm:py-5 bg-linear-to-r from-purple-600 to-indigo-600 text-white font-black text-xs sm:text-sm tracking-widest rounded-2xl shadow-lg active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> PROCESSING...</>
                      ) : 'RUN MATRIX ANALYSIS'}
                    </button>
                  </form>
                </div>

                <div className="bg-white dark:bg-gray-900/80 backdrop-blur-lg p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-lg transition-colors">
                  <h4 className="text-[10px] font-black text-gray-400 mb-4 uppercase tracking-widest border-b border-gray-100 dark:border-gray-800 pb-2 transition-colors">System Diagnostics</h4>
                  <ul className="text-xs space-y-3 text-gray-600 dark:text-gray-400 font-bold transition-colors">
                    <li className="flex justify-between items-center"><span>FastAPI Backend</span> <span className="flex items-center gap-1.5 text-green-500"><span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span> Online</span></li>
                    <li className="flex justify-between items-center"><span>Scikit-Learn Model</span> <span className="text-purple-500 bg-purple-50 dark:bg-purple-900/20 px-2 py-0.5 rounded transition-colors">v2.4 Active</span></li>
                    <li className="flex justify-between items-center"><span>Vector Engine</span> <span>Standby</span></li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-8 bg-white dark:bg-gray-900/80 backdrop-blur-lg p-6 sm:p-10 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl min-h-125 flex flex-col justify-center transition-colors">
                {results && results.status === "success" ? (
                  <div className="space-y-10 w-full animate-fade-in-up">
                    <div className="text-center border-b border-gray-100 dark:border-gray-800 pb-8 transition-colors">
                      <span className="inline-block px-3 py-1 bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 rounded-full text-[10px] font-black tracking-widest uppercase mb-4 transition-colors">Primary Target</span>
                      <h3 className="text-4xl sm:text-5xl font-black tracking-tighter uppercase text-transparent bg-clip-text bg-linear-to-r from-purple-600 to-indigo-600">{results.insights.primary_role}</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {Object.entries(results.insights.match_probabilities).slice(0, 3).map(([role, probability]) => (
                        <CircularProgress key={role} percentage={probability} label={role} />
                      ))}
                    </div>

                    <div className="pt-6">
                      <span className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 text-center">Verified Technical Tokens</span>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 w-full">
                        {results.extracted_skills.map(skill => (
                          <span key={skill} className="px-3 py-2.5 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 font-bold text-[10px] sm:text-xs tracking-wider rounded-lg uppercase shadow-sm text-center w-full flex items-center justify-center transition-colors">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="m-auto text-center space-y-4 max-w-md">
                    <div className="w-20 h-20 mx-auto bg-gray-50 dark:bg-gray-950 rounded-full flex items-center justify-center border border-gray-200 dark:border-gray-800 shadow-inner transition-colors">
                      <svg className="w-8 h-8 text-gray-300 dark:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                    </div>
                    <h3 className="text-sm font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest transition-colors">Awaiting Engine Activation</h3>
                    <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed transition-colors">Upload your PDF profile data matrix on the left and initialize the scan to compute your structural career vector mapping.</p>
                  </div>
                )}
              </div>

            </div>
          </div>
        )}

        {/* 3. ABOUT VIEW */}
        {activeTab === 'about' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-35 animate-fade-in-up">
            <div className="bg-white dark:bg-gray-900/80 backdrop-blur-xl p-8 sm:p-12 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl space-y-6 transition-colors">
              <h2 className="text-3xl font-black tracking-tight uppercase text-gray-900 dark:text-white transition-colors">System Infrastructure</h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed transition-colors text-justify">
              Reassumeai relies on mathematical classification models coupled with robust NLP tokenization. The system computes match coefficients across professional target domains to derive statistical convergence coordinates; however, because these outputs are based on probabilistic algorithms, predictive accuracy is subject to a margin of variance.              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                <div className="p-5 bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl text-center shadow-sm transition-colors">
                  <p className="font-black text-purple-600 dark:text-purple-400 text-sm transition-colors">Frontend</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-bold mt-1 transition-colors">React 18 & Tailwind</p>
                </div>
                <div className="p-5 bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl text-center shadow-sm transition-colors">
                  <p className="font-black text-purple-600 dark:text-purple-400 text-sm transition-colors">Backend</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-bold mt-1 transition-colors">Python & FastAPI</p>
                </div>
                <div className="p-5 bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl text-center shadow-sm transition-colors">
                  <p className="font-black text-purple-600 dark:text-purple-400 text-sm transition-colors">AI / ML</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-bold mt-1 transition-colors">Scikit-Learn</p>
                </div>
                <div className="p-5 bg-gray-50 dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl text-center shadow-sm transition-colors">
                  <p className="font-black text-purple-600 dark:text-purple-400 text-sm transition-colors">Parsing</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-bold mt-1 transition-colors">PyPDF2 & NLP</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. CONTACT VIEW */}
        {activeTab === 'contact' && (
          <div className="max-w-xl mx-auto px-4 sm:px-6 py-52 animate-fade-in-up">
            <div className="bg-white dark:bg-gray-900/80 backdrop-blur-xl p-8 sm:p-12 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl space-y-8 transition-colors">
              <h2 className="text-3xl font-black tracking-tight text-center uppercase text-gray-900 dark:text-white transition-colors">Connect Layer</h2>
              
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <input name="name" required type="text" placeholder="NAME IDENTIFIER" className="w-full p-4 bg-gray-50 dark:bg-gray-950 rounded-xl text-xs font-bold uppercase tracking-wider outline-none border border-gray-200 dark:border-gray-800 focus:border-purple-500 transition-all dark:text-white" />
                <input name="email" required type="email" placeholder="COMMUNICATION ENDPOINT" className="w-full p-4 bg-gray-50 dark:bg-gray-950 rounded-xl text-xs font-bold uppercase tracking-wider outline-none border border-gray-200 dark:border-gray-800 focus:border-purple-500 transition-all dark:text-white" />
                <textarea name="message" required placeholder="TRANSMISSION MESSAGE" rows="4" className="w-full p-4 bg-gray-50 dark:bg-gray-950 rounded-xl text-xs font-bold uppercase tracking-wider outline-none border border-gray-200 dark:border-gray-800 focus:border-purple-500 transition-all dark:text-white"></textarea>
                
                <button type="submit" className="w-full py-5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-black text-xs tracking-widest rounded-xl hover:scale-[1.02] active:scale-95 transition-all shadow-lg">
                  DISPATCH MESSAGE
                </button>
              </form>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;