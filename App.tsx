
import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  CheckCircle2, 
  XCircle, 
  PlayCircle, 
  ChevronDown, 
  ChevronRight, 
  Sparkles,
  ArrowRight,
  Plus,
  Minus,
  Users,
  Layout,
  Rocket as RocketIcon,
  Eye,
  EyeOff,
  Smartphone,
  CreditCard,
  Info,
  LogOut,
  BookOpen,
  Lock,
  Clock,
  Cpu,
  BarChart3,
  DollarSign,
  ShieldAlert,
  Search,
  MoreVertical,
  Activity,
  Layers,
  Award,
  Globe,
  Star,
  Terminal,
  Hash,
  Check,
  X,
  PartyPopper,
  Mail
} from 'lucide-react';

// --- Types ---
type View = 'landing' | 'checkout' | 'login' | 'dashboard' | 'admin';

interface UserProfile {
  name: string;
  email: string;
  isAdmin: boolean;
}

// --- Curriculum Data ---
const CURRICULUM = [
  { 
    id: 0, 
    title: "Module 0: Vibe Coding পরিচিতি (Foundation)", 
    desc: "Vibe Coding কী? Traditional Coding vs Vibe Coding এবং AI দিয়ে কী কী বানানো সম্ভব সেই প্রাথমিক ধারণা।",
    lessons: ["Vibe Coding পরিচিতি", "Traditional vs Vibe Coding", "AI এর ক্ষমতা ও সম্ভাবনা", "Prompt কেন গুরুত্বপূর্ণ"]
  },
  { 
    id: 1, 
    title: "Module 1: AI Tool Mastery", 
    desc: "ChatGPT ও অন্যান্য AI টুলের সঠিক ব্যবহার. AI কে Developer হিসেবে ব্যবহার করার সিক্রেট মেথড।",
    lessons: ["ChatGPT/AI কীভাবে কাজ করে", "Website বানাতে AI ব্যবহার", "AI Limitations & Best Practices", "Developer Assistant হিসেবে AI"]
  },
  { 
    id: 2, 
    title: "Module 2: Prompt Engineering (Core Skill)", 
    desc: "শক্তিশালী Prompt লেখার ক্ষমতা অর্জন। Role, Task, Context, Output এর সঠিক সমন্বয়।",
    lessons: ["Prompt Structure", "Beginner to Advanced Prompting", "Prompt Debugging", "নিজের Prompt তৈরি"]
  },
  { 
    id: 3, 
    title: "Module 3: Website তৈরি (Real Project)", 
    desc: "AI ব্যবহার করে কয়েক মিনিটের মধ্যে একটি প্রফেশনাল ওয়েবসাইট তৈরি করার প্র্যাকটিক্যাল প্রজেক্ট।",
    lessons: ["Landing Page তৈরি", "Portfolio Website", "Mobile Responsive Design", "Domain & Hosting Live"]
  },
  { 
    id: 4, 
    title: "Module 4: E-commerce Website (No Code)", 
    desc: "অনলাইন দোকান বা ই-কমার্স ওয়েবসাইট তৈরির পূর্ণাঙ্গ গাইডলাইন।",
    lessons: ["Product Page Design", "Cart & Checkout System", "Payment Gateway Concept", "Order Management"]
  },
  { 
    id: 5, 
    title: "Module 5: App & SaaS with Vibe Coding", 
    desc: "সফটওয়্যার অ্যাজ এ সার্ভিস (SaaS) এবং অ্যাপ্লিকেশন তৈরির মূল আর্কিটেকচার।",
    lessons: ["SaaS Architecture", "Dashboard & Admin Panel", "User Login System", "Subscription Models"]
  },
  { 
    id: 6, 
    title: "Module 6: AI Tool & Automation Build", 
    desc: "নিজের AI প্রোডাক্ট বা অটোমেশন টুল তৈরির প্র্যাকটিক্যাল গাইড।",
    lessons: ["AI Tool Idea Generation", "Prompt-based AI Tool Build", "Automation Workflow", "Chatbot Building"]
  },
  { 
    id: 7, 
    title: "Module 7: Freelancing with Vibe Coding", 
    desc: "মার্কেটপ্লেসে এই স্কিল ব্যবহার করে ইনকাম শুরু করার পদ্ধতি।",
    lessons: ["Fiverr/Upwork Setup", "Client Proposal Writing", "Project Pricing Strategy", "Project Delivery"]
  },
  { 
    id: 8, 
    title: "Module 8: Startup & Product Launch", 
    desc: "নিজের স্টার্টআপ লঞ্চ করার এবং MVP তৈরির সিক্রেট গাইডলাইন।",
    lessons: ["Idea Validation", "Landing Page Launch", "MVP Build Strategy", "Growth & Monetization"]
  },
  { 
    id: 9, 
    title: "Module 9: Real-World Case Study", 
    desc: "বাস্তব জীবনের ক্লায়েন্ট প্রজেক্ট এবং মিস্টেক ফিক্সিং গাইড।",
    lessons: ["Client Project Breakdown", "Prompt to Output Workflow", "Optimization Techniques", "Common Mistakes & Fixes"]
  },
  { 
    id: 10, 
    title: "Bonus Module: Prompt Pack", 
    desc: "১০০+ রেডিমেড প্রোম্পট প্যাক যা আপনার কাজকে ১০ গুণ সহজ করবে।",
    lessons: ["Landing Page Prompts", "SaaS Structure Prompts", "Client Handling Prompts", "Daily Workflow Automation"]
  }
];

// --- Perfect 3D Logo ---
const Logo = () => (
  <div className="flex items-center gap-3 group cursor-pointer relative perspective-container">
    <div className="relative transform-gpu group-hover:scale-110 transition-transform duration-700 ease-out preserve-3d">
      <div className="absolute -inset-1.5 bg-gradient-to-tr from-brand-red to-brand-orange rounded-xl blur-md opacity-30 group-hover:opacity-60 transition-opacity"></div>
      <div className="relative w-12 h-12 bg-slate-950 rounded-xl flex items-center justify-center shadow-[0_10px_30px_-5px_rgba(0,0,0,0.4)] border border-white/20 overflow-hidden transform group-hover:rotate-y-12">
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-red/30 to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_0%,transparent_100%)]"></div>
        <Terminal className="text-white w-7 h-7 z-10 animate-pulse" />
        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-brand-orange/60 rounded-full blur-lg"></div>
      </div>
    </div>
    <div className="flex flex-col -space-y-1.5">
      <div className="flex items-center gap-1.5">
        <span className="text-2xl font-black text-slate-900 tracking-tighter uppercase leading-none">Vibely</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="text-[10px] font-black text-brand-red tracking-[0.4em] uppercase opacity-80">AI ACADEMY</span>
      </div>
    </div>
  </div>
);

const Navbar = ({ onViewChange, currentView, user, onLogout }: { 
  onViewChange: (v: View) => void, 
  currentView: View,
  user: UserProfile | null,
  onLogout: () => void
}) => (
  <nav className="glass py-4 fixed top-0 w-full z-50 border-b border-slate-200/50">
    <div className="container mx-auto px-6 flex justify-between items-center">
      {/* Clicking the Logo redirects to home and scrolls to top */}
      <div onClick={() => { onViewChange('landing'); window.scrollTo(0, 0); }} className="cursor-pointer">
        <Logo />
      </div>
      <div className="flex items-center gap-4 md:gap-8">
        {user ? (
          <>
            <button 
              onClick={() => onViewChange(user.isAdmin ? 'admin' : 'dashboard')}
              className={`font-black flex items-center gap-2 px-6 py-2.5 rounded-xl transition-all ${
                currentView === 'dashboard' || currentView === 'admin' 
                ? 'bg-slate-950 text-white shadow-2xl shadow-slate-900/30 ring-4 ring-slate-900/5' 
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {user.isAdmin ? <ShieldAlert size={18} className="text-brand-orange" /> : <Activity size={18} className="text-brand-red" />} 
              <span className="hidden sm:inline">{user.isAdmin ? 'Admin Panel' : 'My Dashboard'}</span>
            </button>
            <button 
              onClick={onLogout}
              className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-100 text-slate-500 hover:text-brand-red hover:bg-red-50 transition-all border border-slate-200"
            >
              <LogOut size={20} />
            </button>
          </>
        ) : (
          <>
            <button 
              onClick={() => onViewChange('login')}
              className="hidden md:block text-slate-600 font-bold hover:text-brand-red transition-colors px-4 py-2"
            >
              লগইন
            </button>
            <button 
              onClick={() => onViewChange('checkout')}
              className="bg-brand-red text-white font-black px-8 py-3 rounded-xl shadow-[0_15px_30px_-5px_rgba(225,29,72,0.3)] hover:shadow-[0_20px_40px_-5px_rgba(225,29,72,0.5)] hover:-translate-y-1 active:translate-y-0 transition-all text-sm uppercase tracking-wider"
            >
              জয়েন করুন
            </button>
          </>
        )}
      </div>
    </div>
  </nav>
);

const StickyBar = ({ onEnroll }: { onEnroll: () => void }) => {
  const [timeLeft, setTimeLeft] = useState({ days: '04', hours: '06', minutes: '34', seconds: '00' });

  useEffect(() => {
    const targetDate = new Date().getTime() + (4 * 24 * 60 * 60 * 1000) + (6 * 60 * 60 * 1000) + (34 * 60 * 1000);
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      if (distance < 0) { clearInterval(timer); return; }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)).toString().padStart(2, '0'),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0'),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0'),
        seconds: Math.floor((distance % (1000 * 60)) / 1000).toString().padStart(2, '0')
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed bottom-0 left-0 w-full z-[100] md:bottom-8 md:left-1/2 md:-translate-x-1/2 md:w-max px-6 pb-8 md:pb-0">
      <div className="glass-dark border border-white/10 rounded-2xl md:rounded-full p-2.5 pl-8 flex flex-col md:flex-row items-center gap-6 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-6 text-white py-2 md:py-0">
          <span className="text-sm md:text-base font-bold text-white/80 uppercase tracking-widest">নতুন বছর উপলক্ষে বিশেষ ছাড়:</span>
          <div className="flex gap-3">
            {[timeLeft.days, timeLeft.hours, timeLeft.minutes, timeLeft.seconds].map((val, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="bg-white/10 w-10 h-10 rounded-xl flex items-center justify-center font-black text-brand-orange text-lg border border-white/5">{val}</span>
              </div>
            ))}
          </div>
        </div>
        <button 
          onClick={onEnroll}
          className="w-full md:w-auto bg-brand-red text-white px-10 py-3.5 rounded-xl md:rounded-full font-black hover:scale-105 transition-transform flex items-center justify-center gap-3 shadow-xl shadow-red-500/20"
        >
          এনরোল করুন <Zap size={18} fill="currentColor" />
        </button>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const [students, setStudents] = useState([
    { id: 1, name: 'Ashikur Rahman', email: 'ashik@gmail.com', method: 'bKash', paymentNumber: '01711223344', txnId: 'BKX992288', status: 'Pending' },
    { id: 2, name: 'Sabbir Hossain', email: 'sabbir@hotmail.com', method: 'Nagad', paymentNumber: '01855667788', txnId: 'NGD443311', status: 'Pending' },
    { id: 3, name: 'Mehedi Hasan', email: 'mehedi@gmail.com', method: 'Rocket', paymentNumber: '01911992233', txnId: 'RCK554433', status: 'Pending' }
  ]);
  const [reviewingOrder, setReviewingOrder] = useState<any>(null);

  const stats = [
    { label: 'মোট শিক্ষার্থী', val: '১,২৫০', icon: <Users size={24} />, color: 'blue' },
    { label: 'মোট আয়', val: '১২.৫ লক্ষ', icon: <DollarSign size={24} />, color: 'green' },
    { label: 'পেন্ডিং অর্ডার', val: students.filter(s => s.status === 'Pending').length.toString(), icon: <Clock size={24} />, color: 'orange' },
    { label: 'সফলতা হার', val: '৯৫%', icon: <Award size={24} />, color: 'purple' }
  ];

  const handleFinalApprove = (id: number) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: 'Approved' } : s));
    setReviewingOrder(null);
  };

  return (
    <div className="pt-32 pb-24 container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between mb-16 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <ShieldAlert className="text-brand-orange" size={28} />
            <h1 className="text-4xl font-black text-slate-900 tracking-tighter">সিস্টেম কন্ট্রোল প্যানেল</h1>
          </div>
          <p className="text-slate-500 font-bold flex items-center gap-3 bg-white w-max px-4 py-2 rounded-full border border-slate-100 shadow-sm">
            <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span> এ আই ইঞ্জিন: অনলাইন ও অপ্টিমাইজড
          </p>
        </div>
        <div className="flex gap-6">
          <div className="bg-white p-5 rounded-3xl shadow-premium border border-slate-100 flex items-center gap-5">
            <div className="bg-slate-950 text-white p-3 rounded-2xl shadow-xl"><Layers size={22} /></div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">কার্নেল ভার্সন</p>
              <p className="font-black text-slate-900">VIBELY-3.1-PRO</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
        {stats.map((s, i) => (
          <div key={i} className="card-3d bg-white p-8 rounded-[2rem] border border-slate-100 shadow-premium relative overflow-hidden group">
            <div className={`absolute -right-4 -bottom-4 opacity-5 group-hover:scale-150 transition-transform duration-700 text-slate-900`}>{s.icon}</div>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-${s.color}-50 text-${s.color}-600 shadow-inner ring-4 ring-${s.color}-50/50`}>
              {s.icon}
            </div>
            <p className="text-slate-400 font-black text-xs uppercase tracking-widest mb-2 opacity-70">{s.label}</p>
            <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{s.val}</h3>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] border border-slate-100 p-10 relative">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-6">
          <div className="flex items-center gap-4">
             <div className="w-1.5 h-8 bg-brand-red rounded-full"></div>
             <h3 className="text-2xl font-black text-slate-900 tracking-tight">পেমেন্ট রিকোয়েস্ট ম্যানেজমেন্ট</h3>
          </div>
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-14 pr-6 py-4 focus:ring-4 ring-brand-red/5 focus:bg-white transition-all font-bold text-slate-700 outline-none" placeholder="নাম বা ইমেইল দিয়ে খুঁজুন..." />
          </div>
        </div>
        <div className="overflow-x-auto scroll-hide">
          <table className="w-full">
            <thead>
              <tr className="text-left text-slate-400 font-black text-[11px] uppercase tracking-[0.1em] border-b border-slate-50">
                <th className="pb-8 px-4">শিক্ষার্থী</th>
                <th className="pb-8 px-4">আবেদন তারিখ</th>
                <th className="pb-8 px-4">পেমেন্ট মেথড</th>
                <th className="pb-8 px-4">অবস্থা</th>
                <th className="pb-8 px-4 text-right">কার্যক্রম</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {students.map(student => (
                <tr key={student.id} className="group hover:bg-slate-50/50 transition-colors">
                  <td className="py-7 px-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-slate-100 to-slate-200 flex items-center justify-center font-black text-slate-600 border border-slate-200 group-hover:rotate-6 transition-transform">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-slate-900 text-lg">{student.name}</p>
                        <p className="text-xs font-bold text-slate-400 tracking-wide">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-7 px-4 font-bold text-slate-600">২১ মে, ২০২৫</td>
                  <td className="py-7 px-4">
                    <span className={`px-4 py-1.5 ${student.method === 'bKash' ? 'bg-pink-50 text-pink-600 ring-pink-500/20' : student.method === 'Nagad' ? 'bg-orange-50 text-orange-600 ring-orange-500/20' : 'bg-purple-50 text-purple-600 ring-purple-500/20'} rounded-xl font-black text-[10px] uppercase tracking-widest ring-1`}>
                      {student.method}
                    </span>
                  </td>
                  <td className="py-7 px-4">
                    {student.status === 'Approved' ? (
                      <span className="flex items-center gap-2 text-green-600 font-black text-sm">
                        <CheckCircle2 size={16} /> অনুমোদিত
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 text-orange-500 font-black text-sm">
                        <Clock size={16} /> পেন্ডিং
                      </span>
                    )}
                  </td>
                  <td className="py-7 px-4 text-right">
                    <div className="flex justify-end gap-3">
                      {student.status === 'Pending' ? (
                        <button 
                          onClick={() => setReviewingOrder(student)}
                          className="bg-slate-950 text-white px-7 py-2.5 rounded-xl font-black text-sm hover:bg-brand-red shadow-xl shadow-slate-900/10 transition-all"
                        >
                          অনুমোদন করুন
                        </button>
                      ) : (
                        <div className="p-2.5 text-green-500 bg-green-50 rounded-xl">
                          <Check size={20} />
                        </div>
                      )}
                      <button className="p-2.5 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all"><MoreVertical size={20} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Payment Review Modal */}
        {reviewingOrder && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-950/60 backdrop-blur-md">
            <div className="bg-white w-full max-w-lg rounded-[3.5rem] p-10 shadow-2xl border border-slate-100 card-3d animate-in zoom-in-95 duration-300">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-3xl font-black text-slate-900 tracking-tighter">পেমেন্ট রিভিউ</h3>
                  <p className="text-slate-400 font-bold mt-1">শিক্ষার্থীর পেমেন্ট তথ্য যাচাই করুন</p>
                </div>
                <button 
                  onClick={() => setReviewingOrder(null)}
                  className="p-3 bg-slate-50 text-slate-400 hover:text-brand-red rounded-2xl transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-6 mb-10">
                <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-slate-900 shadow-sm border border-slate-100">
                      <Layout size={24} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">শিক্ষার্থী</p>
                      <p className="font-black text-slate-900 text-lg">{reviewingOrder.name}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                        <Smartphone size={10} className="text-brand-red" /> পাঠানোর নাম্বার
                      </p>
                      <p className="font-black text-slate-900 tracking-tight">{reviewingOrder.paymentNumber}</p>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-slate-100">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                        <Hash size={10} className="text-brand-orange" /> TxnID
                      </p>
                      <p className="font-black text-slate-900 tracking-tight">{reviewingOrder.txnId}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                  <Info className="text-blue-500 shrink-0" size={18} />
                  <p className="text-xs font-bold text-blue-600 leading-relaxed">
                    অনুগ্রহ করে আপনার {reviewingOrder.method} স্টেটমেন্ট থেকে এই লেনদেনটি মিলিয়ে দেখুন।
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setReviewingOrder(null)}
                  className="flex-1 py-4 rounded-2xl font-black text-slate-400 bg-slate-50 hover:bg-slate-100 transition-all"
                >
                  বাতিল করুন
                </button>
                <button 
                  onClick={() => handleFinalApprove(reviewingOrder.id)}
                  className="flex-2 grow-[2] bg-slate-900 text-white py-4 rounded-2xl font-black text-lg hover:bg-green-600 shadow-xl shadow-slate-900/10 transition-all flex items-center justify-center gap-3"
                >
                  অ্যাক্টিভ করুন <CheckCircle2 size={20} fill="currentColor" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const Comparison = ({ onEnroll }: { onEnroll: () => void }) => (
  <section className="py-32 bg-slate-950 text-white overflow-hidden relative">
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-red/10 rounded-full blur-[100px]"></div>
    <div className="container mx-auto px-6 relative z-10">
      <div className="text-center mb-24">
        <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">
          কেন <span className="text-brand-red">৯৫% নতুনরা</span> ঝরে পড়ে?
        </h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <p className="text-2xl font-bold opacity-60">আর বাকি সফল</p>
          <span className="text-7xl md:text-9xl font-black text-brand-orange drop-shadow-2xl">৫%</span>
          <p className="text-2xl font-bold opacity-60 text-left">কিভাবে মার্কেটে <br/> রাজত্ব করে?</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto mb-20">
        <div className="bg-white/5 p-10 rounded-[3rem] border border-white/10 backdrop-blur-md card-3d">
          <div className="flex items-center gap-5 mb-10 text-brand-red">
            <XCircle className="w-10 h-10" />
            <h3 className="text-2xl font-black uppercase tracking-tight">ভুল পথ ও হার্ড ওয়ার্ক</h3>
          </div>
          <ul className="space-y-6">
            {[
              "ফ্রিল্যান্সিং মার্কেটে দিনের পর দিন বিড করছেন কিন্তু কাজ পাচ্ছেন না?",
              "চ্যাটজিপিটি আসার পর ভয় পাচ্ছেন যে স্কিলটি ভ্যালুলেস হয়ে যাবে?",
              "AI আপনাকে রিপ্লেস করে দিবে সে ভয়ে আছেন?",
              "কোডিং শিখতে শুরু করেছিলেন, কিন্তু সিনট্যাক্স লজিক দেখে হাল ছেড়ে দিয়েছেন?"
            ].map((text, i) => (
              <li key={i} className="flex gap-4 text-white/60 font-medium pb-5 border-b border-white/5">
                <span className="text-brand-red font-black">✖</span> {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-gradient-to-br from-white/10 to-transparent p-10 rounded-[3rem] border border-white/20 backdrop-blur-md card-3d">
          <div className="flex items-center gap-5 mb-10 text-brand-orange">
            <CheckCircle2 className="w-10 h-10" />
            <h3 className="text-2xl font-black uppercase tracking-tight">স্মার্ট ওয়ার্ক মেথডোলজি</h3>
          </div>
          <p className="text-white/50 mb-8 font-bold text-sm tracking-widest uppercase">আমরা হার্ড ওয়ার্ক নয়, স্মার্ট ওয়ার্ক শেখাবো</p>
          <ul className="space-y-6">
            {[
              "জটিল কোড মুখস্থ করার প্যারা নেই, লজিক জানলেই হবে প্রফেশনাল সফটওয়্যার।",
              "যে কাজ করতে আগে ৭ দিন লাগত, আমাদের মেথডে সেটি হবে মাত্র ৩০ মিনিটে।",
              "বাংলাদেশ মার্কেটে এই স্কিল এখনো নতুন, এখনই শেখার শ্রেষ্ঠ সুযোগ।",
              "AI আপনাকে রিপ্লেস করবে না, আপনি AI-কে আপনার অ্যাসিস্ট্যান্ট বানাবেন।"
            ].map((text, i) => (
              <li key={i} className="flex gap-4 text-white font-bold pb-5 border-b border-white/10">
                <CheckCircle2 className="text-brand-orange w-6 h-6 flex-shrink-0" /> {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className="text-center">
        <button 
          onClick={onEnroll}
          className="group bg-brand-red text-white px-12 py-6 rounded-2xl font-black text-2xl hover:scale-105 transition-all shadow-2xl shadow-red-500/40 flex items-center gap-4 mx-auto"
        >
          আমিও সফল ৫% এর একজন হতে চাই <ArrowRight className="group-hover:translate-x-2 transition-transform" />
        </button>
      </div>
    </div>
  </section>
);

const Checkout = ({ onComplete, id }: { onComplete: () => void, id?: string }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (isSubmitted) {
    return (
      <section className="py-32 bg-white relative min-h-[80vh] flex items-center animate-in fade-in zoom-in duration-1000">
        <div className="container mx-auto px-6 max-w-4xl text-center">
           <div className="relative w-48 h-48 mx-auto mb-16">
              <div className="absolute inset-0 bg-brand-red/10 rounded-full animate-ping"></div>
              <div className="absolute inset-4 bg-brand-orange/20 rounded-full animate-pulse"></div>
              <div className="relative w-48 h-48 bg-gradient-to-tr from-green-500 to-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40">
                <CheckCircle2 size={100} strokeWidth={2.5} />
              </div>
              <PartyPopper className="absolute -top-6 -right-6 text-brand-orange animate-bounce" size={48} />
              <PartyPopper className="absolute -bottom-6 -left-6 text-brand-red animate-bounce" style={{ animationDelay: '0.5s' }} size={48} />
           </div>
           
           <h2 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter mb-8">
             অসাধারণ! <br />
             <span className="bg-gradient-to-r from-brand-red to-brand-orange bg-clip-text text-transparent italic">এনরোলমেন্ট কনফার্ম</span> হয়েছে
           </h2>
           
           <div className="bg-slate-50 p-12 rounded-[4rem] border border-slate-100 max-w-3xl mx-auto mb-16 shadow-premium relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-5"><RocketIcon size={120} /></div>
              <p className="text-2xl font-bold text-slate-600 leading-relaxed relative z-10">
                ধন্যবাদ! Vibely AI একাডেমিতে আপনাকে স্বাগতম। আপনার পেমেন্ট রিকোয়েস্টটি আমরা সফলভাবে পেয়েছি। এডমিন ভেরিফিকেশন শেষ হলে <span className="text-slate-900 font-black">৩০ মিনিটের মধ্যে</span> আপনার ড্যাশবোর্ড এক্টিভেট হবে।
              </p>
              <div className="mt-10 flex items-center justify-center gap-6 text-slate-400">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-slate-200"></div>)}
                </div>
                <span className="font-bold text-sm">আপনিসহ আজ ১২৫০+ শিক্ষার্থী জয়েন করেছেন!</span>
              </div>
           </div>

           <button 
             onClick={onComplete}
             className="group bg-slate-950 text-white px-16 py-8 rounded-[2.5rem] font-black text-3xl hover:bg-brand-red transition-all shadow-3xl hover:scale-105 active:scale-95 flex items-center justify-center gap-6 mx-auto"
           >
             ড্যাশবোর্ডে প্রবেশ করুন <ArrowRight className="group-hover:translate-x-3 transition-transform" size={32} />
           </button>
        </div>
      </section>
    );
  }

  return (
    <section id={id} className="py-32 bg-white relative">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-20">
          <div className="hero-pill mb-8 mx-auto w-max px-6 py-2 rounded-full flex items-center gap-3">
             <Award className="text-brand-red" size={18} />
             <span className="font-black text-xs uppercase tracking-[0.2em] text-slate-600">মাস্টারপিস প্রোগ্রামে এনরোল করুন</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter">
            এ আই এর <span className="text-brand-red underline decoration-8 underline-offset-8 decoration-brand-red/10">ভয়কে জয়</span> করুন
          </h2>
        </div>

        <div className="bg-slate-50 rounded-[4rem] shadow-premium p-8 md:p-16 border border-slate-200 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-red/5 rounded-full blur-[100px] -mr-40 -mt-40"></div>
          
          <div className="grid lg:grid-cols-12 gap-16">
            <div className="lg:col-span-7">
              <h3 className="text-3xl font-black mb-10 text-slate-900 flex items-center gap-4">
                <CreditCard className="text-brand-red" size={32} /> পেমেন্ট ও এনরোলমেন্ট ডিটেইলস
              </h3>
              
              <form onSubmit={e => { e.preventDefault(); setIsSubmitted(true); window.scrollTo(0, 0); }} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">আপনার নাম</label>
                    <input required className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-5 font-bold focus:ring-4 ring-brand-red/5 outline-none transition-all" placeholder="Enter Full Name" />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">হোয়াটসঅ্যাপ নাম্বার</label>
                    <input required className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-5 font-bold focus:ring-4 ring-brand-red/5 outline-none transition-all" placeholder="01XXXXXXXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">আপনার ইমেইল</label>
                  <input required type="email" className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-5 font-bold focus:ring-4 ring-brand-red/5 outline-none transition-all" placeholder="name@email.com" />
                </div>
                
                <div className="p-8 bg-slate-950 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/20 rounded-full blur-3xl"></div>
                  <h4 className="text-xl font-black mb-8 flex items-center gap-3">
                     <Smartphone className="text-brand-orange" /> পেমেন্ট গাইডলাইন
                  </h4>
                  <p className="text-white/60 mb-8 font-bold italic border-l-4 border-brand-red pl-4">নিচের যেকোনো একটি পার্সোনাল নাম্বারে <span className="text-brand-orange font-black text-xl">৯৯৯ টাকা</span> সেন্ড মানি করুন।</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
                    {['bKash', 'Nagad', 'Rocket'].map(m => (
                      <div key={m} className="bg-white/5 border border-white/10 p-5 rounded-2xl text-center group-hover:bg-white/10 transition-colors">
                        <div className={`font-black text-[10px] uppercase tracking-widest mb-2 ${m === 'bKash' ? 'text-pink-400' : m === 'Nagad' ? 'text-orange-400' : 'text-purple-400'}`}>{m}</div>
                        <div className="font-black text-lg tracking-tighter">01700-000000</div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-6">
                    <input required className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 font-bold focus:bg-white/10 outline-none placeholder:text-white/20" placeholder="যে নাম্বার থেকে টাকা পাঠিয়েছেন" />
                    <input required className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 font-bold focus:bg-white/10 outline-none placeholder:text-white/20" placeholder="ট্রানজ্যাকশন আইডি (TxnID)" />
                  </div>
                  
                  {/* Invisible submit button to handle form enter key */}
                  <button type="submit" className="hidden"></button>
                </div>
              </form>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 sticky top-32 card-3d">
                <h3 className="text-2xl font-black mb-8 tracking-tight">আপনার অর্ডার সামারি</h3>
                <div className="space-y-6 mb-10">
                  <div className="flex items-center gap-5 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="w-16 h-16 bg-slate-950 text-white rounded-xl flex items-center justify-center shadow-lg">
                      <Terminal size={30} />
                    </div>
                    <div>
                      <p className="font-black text-slate-900">Vibe Coding Masterclass</p>
                      <p className="text-xs font-bold text-slate-400">লাইফটাইম এক্সেস + মেন্টরশিপ</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center py-4 border-b border-slate-50">
                    <span className="font-bold text-slate-500">সাব-টোটাল</span>
                    <span className="font-black">৯৯৯.০০৳</span>
                  </div>
                  <div className="flex justify-between items-center py-6 text-3xl">
                    <span className="font-black text-slate-900 tracking-tighter">টোটাল পে</span>
                    <span className="font-black text-brand-red tracking-tighter">৯৯৯.০০৳</span>
                  </div>
                </div>

                <div className="bg-brand-orange/5 p-6 rounded-2xl border border-brand-orange/10 mb-8 flex gap-4">
                  <Info className="text-brand-orange flex-shrink-0" />
                  <p className="text-xs font-bold text-slate-600 leading-relaxed">পেমেন্ট করার পর এডমিন ম্যানুয়ালি চেক করে ৩০ মিনিটের মধ্যে আপনার কোর্স এক্টিভেট করে দিবে।</p>
                </div>

                <button 
                  onClick={() => { setIsSubmitted(true); window.scrollTo(0, 0); }}
                  className="w-full bg-slate-950 text-white py-6 rounded-2xl font-black text-2xl hover:bg-brand-red hover:shadow-[0_20px_40px_-10px_rgba(225,29,72,0.5)] transition-all active:scale-95 flex items-center justify-center gap-4"
                >
                  এনরোল কনফার্ম করুন <Zap size={22} fill="currentColor" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Landing = ({ onEnroll }: { onEnroll: () => void }) => {
  const [activeModule, setActiveModule] = useState<number | null>(0);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-48 pb-32 relative overflow-hidden perspective-container">
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="hero-pill mb-12 mx-auto w-max px-8 py-3 rounded-full flex items-center gap-3 floating">
            <Sparkles className="text-brand-orange" size={20} fill="currentColor" />
            <span className="font-black text-sm uppercase tracking-[0.3em] text-slate-600">এ আই বিপ্লব 2026 - এ স্বাগতম</span>
          </div>
          
          <h1 className="text-6xl md:text-[9rem] font-black text-slate-950 leading-[0.85] mb-12 tracking-tighter preserve-3d">
            এ আই এর যুগে <br />
            <span className="bg-gradient-to-r from-brand-red via-brand-orange to-brand-red bg-[length:200%_auto] animate-gradient bg-clip-text text-transparent italic">স্মার্ট স্কিল</span>
          </h1>
          
          <p className="text-xl md:text-3xl text-slate-500 max-w-4xl mx-auto font-bold mb-16 leading-relaxed opacity-80">
            আগামী ৫০ বছর রাজত্ব করবে তারাই, যারা AI কে দিয়ে কাজ করিয়ে নিতে পারবে। <br className="hidden md:block" />
            Vibe Coding শিখে ক্যারিয়ারকে আনবিটেবল করে তুলুন।
          </p>

          <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
            <button 
              onClick={onEnroll}
              className="group relative w-full sm:w-auto px-14 py-7 bg-slate-950 text-white rounded-3xl font-black text-2xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition-all"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-red to-brand-orange opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative z-10 flex items-center justify-center gap-4">
                এখনই যাত্রা শুরু করুন <Zap size={24} className="fill-current" />
              </span>
            </button>
            <button 
              onClick={() => {
                const modSection = document.getElementById('curriculum');
                if (modSection) modSection.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center gap-4 font-black text-slate-900 hover:text-brand-red transition-all group px-8 py-4 rounded-3xl hover:bg-white shadow-sm border border-transparent hover:border-slate-100"
            >
              <div className="w-16 h-16 rounded-full bg-slate-50 border-2 border-slate-200 flex items-center justify-center group-hover:border-brand-red group-hover:bg-brand-red/5 transition-all">
                <PlayCircle className="group-hover:scale-110 transition-transform" />
              </div>
              কোর্স কারিকুলাম দেখুন
            </button>
          </div>
        </div>

        {/* 3D Floating Elements */}
        <div className="hidden lg:block absolute top-1/3 -left-20 floating opacity-10">
          <div className="w-64 h-64 bg-brand-red rounded-[4rem] rotate-12 blur-2xl"></div>
        </div>
        <div className="hidden lg:block absolute bottom-1/4 -right-20 floating opacity-10" style={{ animationDelay: '3s' }}>
          <div className="w-80 h-80 border-[40px] border-brand-orange rounded-full rotate-45 blur-xl"></div>
        </div>
      </section>

      {/* Stats / Trust Badges */}
      <section className="py-16 border-y border-slate-200/50 glass">
        <div className="container mx-auto px-6">
           <div className="flex flex-wrap justify-center md:justify-between items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
              {['GOOGLE CLOUD', 'MICROSOFT AI', 'META PARTNERS', 'OPENAI LABS', 'BANGALORE TECH'].map(t => (
                <span key={t} className="text-2xl font-black tracking-[0.3em] uppercase">{t}</span>
              ))}
           </div>
        </div>
      </section>

      {/* Modules Section */}
      <section id="curriculum" className="py-32 relative bg-white scroll-mt-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-col items-center text-center mb-24">
            <span className="text-brand-red font-black text-xs uppercase tracking-[0.5em] mb-4">Complete Curriculum</span>
            <h2 className="text-5xl md:text-7xl font-black text-slate-950 tracking-tighter mb-6">মাস্টারমাইন্ড কোর্সের মডিউল</h2>
            <div className="h-2 w-32 bg-brand-red rounded-full"></div>
          </div>
          
          <div className="space-y-6">
            {CURRICULUM.map((m, i) => (
              <div key={i} className="bg-slate-50 rounded-[2.5rem] border border-slate-200 overflow-hidden shadow-sm group transition-all hover:shadow-xl hover:border-brand-red/20">
                <button 
                  onClick={() => setActiveModule(activeModule === i ? null : i)}
                  className={`w-full p-8 md:p-10 text-left flex justify-between items-center transition-all ${activeModule === i ? 'bg-slate-950 text-white' : 'hover:bg-slate-100 text-slate-900'}`}
                >
                  <div className="flex items-center gap-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner ${activeModule === i ? 'bg-brand-red text-white' : 'bg-white text-brand-red border border-slate-200'}`}>
                      {i}
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-black">{m.title}</h3>
                      <p className={`text-sm font-bold opacity-60 mt-1 hidden md:block ${activeModule === i ? 'text-white' : 'text-slate-500'}`}>{m.desc}</p>
                    </div>
                  </div>
                  {activeModule === i ? <Minus className="text-brand-orange" /> : <Plus className="text-slate-400" />}
                </button>
                {activeModule === i && (
                  <div className="p-10 bg-white border-t border-slate-200 animate-in fade-in slide-in-from-top-4 duration-500">
                    <p className="text-slate-600 font-bold mb-8 text-lg leading-relaxed">{m.desc}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {m.lessons.map((lesson, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 group/lesson hover:bg-brand-red/5 hover:border-brand-red/20 transition-all">
                          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-brand-red shadow-sm group-hover/lesson:scale-110 transition-transform">
                            <PlayCircle size={20} />
                          </div>
                          <span className="font-black text-slate-800">{lesson}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Comparison onEnroll={onEnroll} />

      {/* Enrollment Section at the bottom */}
      <Checkout id="home-enroll" onComplete={onEnroll} />
    </>
  );
};

const Dashboard = ({ user }: { user: UserProfile }) => {
  const [activeModule, setActiveModule] = useState(0);

  return (
    <div className="pt-40 pb-32 container mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-12 items-start">
        <div className="flex-grow space-y-12 w-full lg:w-2/3">
          <div className="bg-slate-950 p-10 rounded-[4rem] text-white shadow-3xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/20 rounded-full blur-[100px] -mr-48 -mt-48 group-hover:scale-125 transition-transform duration-1000"></div>
            <div className="relative z-10">
              <h2 className="text-4xl font-black mb-4 tracking-tight">স্বাগতম, {user.name}!</h2>
              <p className="text-white/60 font-bold text-lg mb-10">আজ আপনার লার্নিং টার্গেট: মডিউল ২ শেষ করা</p>
              <div className="flex gap-4">
                <button className="bg-white text-slate-950 px-8 py-3 rounded-2xl font-black shadow-xl hover:bg-brand-red hover:text-white transition-all">কন্টিনিউ লার্নিং</button>
                <button className="bg-white/10 text-white px-8 py-3 rounded-2xl font-black border border-white/10 hover:bg-white/20 transition-all">নোটিফিকেশন</button>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
               { label: 'কোর্স প্রগ্রেস', val: '১২%', color: 'brand-red', icon: <Activity size={20} /> },
               { label: 'পয়েন্ট অর্জন', val: '৮৫০', color: 'brand-orange', icon: <Star size={20} /> },
               { label: 'র‍্যাঙ্ক', val: '#৪২', color: 'slate-900', icon: <Award size={20} /> }
            ].map((s, i) => (
              <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-premium flex flex-col items-center text-center group card-3d">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-${s.color === 'slate-900' ? 'slate-100' : 'slate-50'} text-${s.color} shadow-inner`}>
                  {s.icon}
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{s.label}</p>
                <h4 className="text-3xl font-black text-slate-900 tracking-tighter">{s.val}</h4>
              </div>
            ))}
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-premium">
             <div className="aspect-video bg-slate-900 rounded-[2.5rem] flex items-center justify-center relative shadow-2xl overflow-hidden group mb-10">
                <PlayCircle size={80} className="text-white opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all cursor-pointer z-10" />
                <img src="https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=1200" className="absolute inset-0 w-full h-full object-cover opacity-30" />
             </div>
             <h3 className="text-3xl font-black mb-4">Lesson 1: Introduction to Vibe Coding</h3>
             <p className="text-slate-500 font-bold leading-relaxed">
               এই লেসনে আমরা শিখব কীভাবে প্রথাগত কোডিংয়ের চেয়ে ভাইব কোডিং অনেক বেশি কার্যকর এবং কীভাবে AI কে আপনার ডেভেলপমেন্ট পার্টনার হিসেবে ব্যবহার করবেন।
             </p>
          </div>
        </div>

        <div className="w-full lg:w-96 space-y-8 sticky top-40">
          <div className="bg-white p-10 rounded-[3rem] shadow-premium border border-slate-100 h-[calc(100vh-250px)] flex flex-col">
             <h3 className="text-xl font-black mb-8 flex items-center gap-3 shrink-0">
               <BookOpen className="text-brand-red" /> কোর্স কারিকুলাম
             </h3>
             <div className="space-y-4 overflow-y-auto pr-4 scroll-hide grow">
               {CURRICULUM.map((m, i) => (
                 <div key={i} onClick={() => setActiveModule(i)} className={`p-5 rounded-2xl border transition-all cursor-pointer hover:scale-[1.02] ${activeModule === i ? 'border-brand-red bg-red-50/30 ring-4 ring-red-500/5' : 'border-slate-50 bg-slate-50/50'}`}>
                   <div className="flex justify-between items-center mb-3">
                      <span className={`font-black text-sm truncate max-w-[200px] ${activeModule === i ? 'text-slate-900' : 'text-slate-400'}`}>{m.title}</span>
                      {activeModule === i ? <Zap className="text-brand-red animate-pulse" size={16} /> : <div className="w-4 h-4 rounded-full border-2 border-slate-200"></div>}
                   </div>
                   <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                      <div className={`h-full bg-brand-red transition-all duration-1000`} style={{ width: activeModule > i ? '100%' : activeModule === i ? '24%' : '0%' }}></div>
                   </div>
                   {activeModule === i && (
                     <div className="mt-4 space-y-2">
                       {m.lessons.map((lesson, idx) => (
                         <div key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-brand-red">
                           <PlayCircle size={12} /> {lesson}
                         </div>
                       ))}
                     </div>
                   )}
                 </div>
               ))}
             </div>
          </div>
          
          <div className="bg-gradient-to-tr from-brand-red to-brand-orange p-8 rounded-[3.5rem] text-white shadow-2xl">
            <h4 className="text-xl font-black mb-4 flex items-center gap-2"><Sparkles /> সাপোর্ট দরকার?</h4>
            <p className="text-sm font-bold opacity-90 mb-6 leading-relaxed">মেন্টরদের সাথে সরাসরি কথা বলতে নিচের বাটনে ক্লিক করুন।</p>
            <button className="w-full bg-white text-brand-red py-4 rounded-2xl font-black hover:scale-105 transition-transform shadow-lg">লাইভ চ্যাট শুরু করুন</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState<View>('landing');
  const [user, setUser] = useState<UserProfile | null>(null);

  const handleLogin = (email: string, pass: string) => {
    if (email === 'ubaidihasan510@gmail.com' && pass === '558510') {
      setUser({ name: 'Ubaidi Hasan', email, isAdmin: true });
      setCurrentView('admin');
    } else {
      setUser({ name: email.split('@')[0], email, isAdmin: false });
      setCurrentView('dashboard');
    }
    window.scrollTo(0, 0);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('landing');
    window.scrollTo(0, 0);
  };

  const handleEnrollClick = () => {
    if (currentView === 'landing') {
      const enrollSection = document.getElementById('home-enroll');
      if (enrollSection) {
        enrollSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        setCurrentView('checkout');
        window.scrollTo(0, 0);
      }
    } else {
      setCurrentView('checkout');
      window.scrollTo(0, 0);
    }
  };

  return (
    <div className="min-h-screen text-slate-900">
      <Navbar 
        onViewChange={setCurrentView} 
        currentView={currentView} 
        user={user} 
        onLogout={handleLogout} 
      />
      
      <main>
        {currentView === 'landing' && <Landing onEnroll={handleEnrollClick} />}
        {currentView === 'checkout' && <Checkout onComplete={() => { setCurrentView('login'); window.scrollTo(0,0); }} />}
        {currentView === 'login' && <LoginView onLogin={handleLogin} onBack={() => setCurrentView('landing')} />}
        {currentView === 'dashboard' && user && !user.isAdmin && <Dashboard user={user} />}
        {currentView === 'admin' && user && user.isAdmin && <AdminDashboard />}
      </main>
      
      {currentView === 'landing' && <StickyBar onEnroll={handleEnrollClick} />}
      
      {['landing', 'checkout', 'login'].includes(currentView) && (
        <footer className="py-24 container mx-auto px-6 border-t border-slate-200/50 text-center">
          <div 
            onClick={() => { setCurrentView('landing'); window.scrollTo(0, 0); }} 
            className="mb-12 flex justify-center scale-125 cursor-pointer transition-transform hover:scale-[1.3]"
          >
            <Logo />
          </div>
          <p className="text-slate-400 font-bold max-w-lg mx-auto leading-relaxed mb-10">© ২০২৫ Vibely AI Academy. আধুনিক ক্যারিয়ার গঠনে আপনার বিশ্বস্ত সঙ্গী। সকল স্বত্ব সংরক্ষিত।</p>
          <div className="flex justify-center gap-12">
            {['ফেসবুক', 'ইউটিউব', 'ইনস্টাগ্রাম', 'সাপোর্ট'].map(link => (
              <a key={link} href="#" className="font-black text-slate-600 hover:text-brand-red transition-all uppercase text-xs tracking-widest">{link}</a>
            ))}
          </div>
        </footer>
      )}
    </div>
  );
}

const LoginView = ({ onLogin, onBack }: { onLogin: (e: string, p: string) => void, onBack: () => void }) => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [show, setShow] = useState(false);

  return (
    <div className="pt-48 pb-32 container mx-auto px-6 flex justify-center">
      <div className="bg-white p-12 rounded-[4rem] shadow-premium border border-slate-100 w-full max-md relative overflow-hidden card-3d">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-red to-brand-orange"></div>
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-slate-50 text-slate-900 rounded-[1.5rem] flex items-center justify-center mx-auto mb-6 border border-slate-100 shadow-inner">
            <Lock size={32} />
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">লগইন করুন</h2>
          <p className="text-slate-400 font-bold">একাডেমি ড্যাশবোর্ড</p>
        </div>
        <form onSubmit={e => { e.preventDefault(); onLogin(email, pass); }} className="space-y-6">
          <div className="relative">
             <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="আপনার ইমেইল" className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 font-bold outline-none focus:ring-4 ring-brand-red/5 focus:bg-white transition-all" required />
          </div>
          <div className="relative">
            <input value={pass} onChange={e => setPass(e.target.value)} type={show ? "text" : "password"} placeholder="পাসওয়ার্ড" className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-5 font-bold outline-none focus:ring-4 ring-brand-red/5 focus:bg-white transition-all" required />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 transition-colors">
              {show ? <EyeOff size={22} /> : <Eye size={22} />}
            </button>
          </div>
          <button className="w-full bg-slate-950 text-white py-5 rounded-2xl font-black text-xl hover:bg-brand-red shadow-2xl shadow-slate-900/10 transition-all flex items-center justify-center gap-4">
             ড্যাশবোর্ডে প্রবেশ <Zap size={20} fill="currentColor" />
          </button>
        </form>
        <button onClick={onBack} className="w-full mt-8 text-slate-400 font-bold text-sm hover:text-slate-900 transition-colors">ফিরে যান</button>
      </div>
    </div>
  );
};
