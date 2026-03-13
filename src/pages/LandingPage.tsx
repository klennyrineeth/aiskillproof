import { useState, useEffect } from 'react';
import { Award, CheckCircle, ArrowRight, Shield, Zap, Globe, Menu, X, Star, Users, Briefcase, BarChart3 } from 'lucide-react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stats = [
    { label: 'Verified Experts', value: '50k+', icon: <Users className="w-5 h-5" /> },
    { label: 'Partner Companies', value: '200+', icon: <Briefcase className="w-5 h-5" /> },
    { label: 'Assessments Taken', value: '1M+', icon: <BarChart3 className="w-5 h-5" /> },
    { label: 'Average Score Increase', value: '45%', icon: <Star className="w-5 h-5" /> },
  ];

  const steps = [
    {
      title: 'Choose Your Skill',
      description: 'Select from our wide range of technical assessments including React, Node.js, Python, and more.',
      icon: <Zap className="w-6 h-6" />
    },
    {
      title: 'Take the Test',
      description: 'Complete a rigorous AI-proctored assessment designed to challenge your practical knowledge.',
      icon: <CheckCircle className="w-6 h-6" />
    },
    {
      title: 'Get Verified',
      description: 'Receive a blockchain-secured certificate you can share on LinkedIn and with employers.',
      icon: <Award className="w-6 h-6" />
    }
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFF] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-lg border-b border-slate-200 py-3' : 'bg-transparent py-5'
        }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2.5 group cursor-pointer">
              <div className="w-10 h-10 flex items-center justify-center group-hover:scale-110 transition-transform">
                <img src="/favicon-removebg-preview.png" alt="SkillProof Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">SkillProof</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition">Features</a>
              <a href="#how-it-works" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition">How it Works</a>
              <div className="h-4 w-px bg-slate-200"></div>
              <a href="/login" className="text-sm font-semibold text-slate-600 hover:text-blue-600 transition">Log in</a>
              <a href="/signup" className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-600/20 active:scale-95">
                Get Started
              </a>
            </div>

            {/* Mobile Nav Toggle */}
            <button
              className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-white z-[110] md:hidden transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}>
          {/* Mobile Menu Header */}
          <div className="flex justify-between items-center px-4 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center">
                <img src="/favicon-removebg-preview.png" alt="SkillProof Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900">SkillProof</span>
            </div>
            <button
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="flex flex-col p-6 space-y-6">
            <a
              href="#features"
              onClick={() => setIsMenuOpen(false)}
              className="text-lg font-bold text-slate-900 flex items-center justify-between group"
            >
              Features
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition" />
            </a>
            <a
              href="#how-it-works"
              onClick={() => setIsMenuOpen(false)}
              className="text-lg font-bold text-slate-900 flex items-center justify-between group"
            >
              How it Works
              <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition" />
            </a>
            <hr className="border-slate-100" />
            <div className="pt-2 space-y-3">
              <a
                href="/login"
                className="block w-full px-6 py-3.5 rounded-xl text-center text-base font-bold text-slate-600 bg-slate-50 hover:bg-slate-100 transition"
              >
                Log in
              </a>
              <a
                href="/signup"
                className="block w-full bg-blue-600 text-white px-6 py-3.5 rounded-xl text-center text-base font-bold shadow-lg shadow-blue-600/20 active:scale-95 transition"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-16 pb-16 lg:pt-24 lg:pb-32 overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[120px] -mr-64 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-100/30 rounded-full blur-[100px] -ml-32"></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center text-center lg:text-left">
              <div className="flex flex-col items-center lg:items-start">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50/80 backdrop-blur-sm border border-blue-100 text-blue-700 text-[10px] font-bold mb-6 animate-fade-in shadow-sm">
                  <Shield className="w-3.5 h-3.5" />
                  <span className="tracking-wide uppercase">AI-Powered Verification</span>
                </div>
                
                <h1 className="text-[2.2rem] sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-[1.05] tracking-tight">
                  Benchmark Your Skills <br className="hidden sm:block" />
                  Against <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Global Standards</span>
                </h1>
                
                <p className="text-[16px] sm:text-lg text-slate-600 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium opacity-90">
                  SkillProof helps developers land their dream roles with 
                  unbiased, high-stakes technical assessments and shareable 
                  blockchain-validated credentials.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto">
                  <a href="/signup" className="w-full sm:w-auto px-10 py-4 bg-blue-600 text-white rounded-2xl font-bold text-base hover:bg-blue-700 transition shadow-2xl shadow-blue-500/20 flex items-center justify-center gap-3 group active:scale-[0.98]">
                    Start My First Test 
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a href="#features" className="w-full sm:w-auto px-10 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold text-base hover:bg-slate-50 transition shadow-sm hover:shadow-md flex items-center justify-center active:scale-[0.98]">
                    Explore Categories
                  </a>
                </div>
              </div>

              <div className="relative animate-float mt-12 lg:mt-0">
                <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-blue-500/20 group max-w-sm mx-auto lg:max-w-md lg:ml-auto">
                  <img
                    src="/professional_expert_hero_1773369807618.png"
                    alt="SkillProof Professional Expert"
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/10 to-transparent pointer-events-none"></div>
                </div>
                {/* Decorative floating badge */}
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 lg:-left-4 bg-white p-3.5 rounded-xl shadow-2xl border border-slate-100 flex items-center gap-3 animate-bounce-slow z-20 w-[max-content]">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-lg">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Identity Verified</p>
                    <p className="text-base font-bold text-slate-900 leading-none">Professional Expert</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Trust Section */}
            <div className="mt-16 pt-8 border-t border-slate-100">
              <p className="text-[10px] sm:text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-8">TRUSTED BY INNOVATORS AT</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 opacity-40 grayscale">
                <div className="flex items-center justify-center gap-2 text-base sm:text-xl font-bold"><Globe className="w-4 h-4 sm:w-5 sm:h-5" /> TECHNET</div>
                <div className="flex items-center justify-center gap-2 text-base sm:text-xl font-bold"><Shield className="w-4 h-4 sm:w-5 sm:h-5" /> SECURELY</div>
                <div className="flex items-center justify-center gap-2 text-base sm:text-xl font-bold"><Zap className="w-4 h-4 sm:w-5 sm:h-5" /> FLOWUI</div>
                <div className="flex items-center justify-center gap-2 text-base sm:text-xl font-bold"><CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" /> TRUSTED</div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="text-center p-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-blue-50 text-blue-600 mb-4">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                  <div className="text-sm font-semibold text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-24 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-blue-600 font-bold uppercase tracking-wider text-[11px] mb-2">The Process</h2>
              <h3 className="text-xl sm:text-4xl font-bold text-slate-900 mb-3">Built for Professionals</h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed px-4">Our evaluation pipeline ensures every certificate is a true testament to technical ability.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-12 lg:gap-20">
              {steps.map((step, i) => (
                <div key={i} className="relative group flex flex-col items-center text-center px-4">
                  {i < steps.length - 1 && (
                    <div className="hidden md:block absolute top-12 left-[100%] w-full h-[1px] bg-slate-100 -translate-x-12 z-0" />
                  )}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-20 h-20 bg-white shadow-xl shadow-slate-200/50 border border-slate-100 rounded-[2.5rem] flex items-center justify-center text-blue-600 mb-8 group-hover:scale-110 group-hover:-rotate-6 transition duration-500 relative">
                      {step.icon}
                      <div className="absolute -top-3 -right-3 w-8 h-8 bg-blue-600 rounded-full text-white text-xs font-bold flex items-center justify-center shadow-lg border-4 border-white">
                        {i + 1}
                      </div>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h4>
                    <p className="text-[15px] text-slate-600 leading-relaxed max-w-xs">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-slate-900 text-white rounded-[3rem] mx-4 sm:mx-8 mb-24 overflow-hidden relative">
          <div className="absolute inset-0 bg-blue-600/10 mix-blend-overlay"></div>
          <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="text-center lg:text-left">
                <h2 className="text-3xl sm:text-5xl font-bold mb-6 leading-tight text-white">
                  Proof of Skill <br />
                  <span className="text-blue-400">That Matters</span>
                </h2>
                <div className="space-y-6 max-w-xl mx-auto lg:mx-0">
                  {[
                    { title: "Dynamic AI Questions", text: "Adaptive test difficulty based on your performance in real-time." },
                    { title: "Plagiarism Resistance", text: "Camera monitoring and copy-paste detection for maximum integrity." },
                    { title: "Public Profile", text: "A customizable portfolio page showcasing all your verified achievements." },
                  ].map((f, i) => (
                    <div key={i} className="flex gap-4 p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition cursor-default">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                        <CheckCircle className="w-5 h-5 text-blue-400" />
                      </div>
                      <div className="text-left">
                        <h5 className="font-bold text-lg mb-1">{f.title}</h5>
                        <p className="text-sm text-slate-400 leading-relaxed">{f.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative w-full max-w-2xl mx-auto lg:max-w-none">
                <div className="relative rounded-[3rem] overflow-hidden shadow-2xl group">
                  <img 
                    src="/verified_pro_celebration_1773369827942.png" 
                    alt="Verified SkillProof User Celebration" 
                    className="w-full h-auto rounded-[3rem] transform group-hover:scale-[1.02] transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-900/10 to-transparent pointer-events-none"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4">
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-6 md:p-24 text-center text-white shadow-2xl shadow-blue-500/40 relative overflow-hidden">
            <h2 className="text-xl md:text-5xl font-bold mb-6 leading-tight">Ready to boost your career?</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <a href="/signup" className="w-full sm:w-auto px-8 py-3.5 bg-white text-blue-600 rounded-xl font-extrabold text-base hover:bg-blue-50 transition shadow-xl transform active:scale-95">
                Join SkillProof Free
              </a>
              <p className="text-blue-100 text-sm font-medium">No credit card required. <br className="hidden sm:block" /> Start verifying in minutes.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-20 bg-white border-t border-slate-100 text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col items-center gap-12">
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <img src="/favicon-removebg-preview.png" alt="SkillProof Logo" className="w-full h-full object-contain" />
                </div>
                <span className="text-xl font-bold text-slate-900 uppercase tracking-tighter">SkillProof</span>
              </div>
              <p className="text-sm max-w-sm">The global standard for technical excellence and skill validation.</p>
            </div>

            <div className="flex gap-10 text-sm font-bold text-slate-900">
              <a href="#" className="hover:text-blue-600 transition">Support</a>
              <a href="#" className="hover:text-blue-600 transition">Terms</a>
              <a href="#" className="hover:text-blue-600 transition">Privacy</a>
            </div>
          </div>
          <div className="mt-20 pt-10 border-t border-slate-50 text-center text-xs font-medium uppercase tracking-[0.2em]">
            © 2024 SkillProof Global. Designed for excellence.
          </div>
        </div>
      </footer>
    </div>
  );
}
