/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { 
  Phone, 
  MessageSquare, 
  MapPin, 
  Sparkles, 
  BookOpen, 
  Award, 
  PenTool, 
  Crown, 
  Calendar, 
  Wind, 
  Tv, 
  Shield, 
  Droplet, 
  Check, 
  CheckCircle2, 
  Users, 
  Target, 
  Lightbulb, 
  HelpCircle, 
  ClipboardCheck, 
  TrendingUp, 
  UserCheck, 
  FileText, 
  ChevronRight, 
  Info, 
  Lock, 
  Hourglass, 
  Search, 
  Share2, 
  GraduationCap,
  Clock,
  ChevronDown,
  AlertCircle,
  Undo
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { POSTER_DATA, Subject, Benefit, Facility, BatchState } from "./types";

export default function App() {
  // Mode toggle: Parent or Student focus
  const [userMode, setUserMode] = useState<"parent" | "student">("parent");
  
  // Board & Standard Selection
  const [selectedBoard, setSelectedBoard] = useState<"ICSE" | "CBSE">("ICSE");
  const [selectedStandard, setSelectedStandard] = useState<string>("10th Standard");
  
  // Custom WhatsApp message generator states
  const [studentName, setStudentName] = useState<string>("");
  const [currentStandard, setCurrentStandard] = useState<string>("10th Standard");
  const [currentBoard, setCurrentBoard] = useState<string>("ICSE");
  const [customQuery, setCustomQuery] = useState<string>("");
  const [inquirySent, setInquirySent] = useState<boolean>(false);

  // Handwritten English Canvas states
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [penColor, setPenColor] = useState("#1e3a8a");
  const [penWidth, setPenWidth] = useState(3);
  
  // Mock Dynamic Seat reserve simulation states
  const [batchesState, setBatchesState] = useState<BatchState[]>(POSTER_DATA.batches);
  const [activeReservationBatch, setActiveReservationBatch] = useState<string | null>(null);

  // Auto-updating testimonial rotation
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  // FAQs Accordion state
  const [openedFaq, setOpenedFaq] = useState<number | null>(null);

  const testimonials = [
    {
      name: "Ramesh Gowda",
      role: "Parent of 10th CBSE Student",
      quote: "The personalized attention at Younique has completely transformed my daughter's scoring. Her Math score improved from 65% to 94%! The printed science materials are high-quality.",
      rating: 5,
      board: "CBSE"
    },
    {
      name: "Saniya M.",
      role: "10th Standard ICSE Student",
      quote: "The experienced teachers teach with shortcuts and simple techniques. Doubt clearing sessions are extremely friendly, and we get lots of practice questions based on the exam pattern.",
      rating: 5,
      board: "ICSE"
    },
    {
      name: "Dr. K. N. Rao",
      role: "Parent of 8th Standard Student",
      quote: "Outstanding discipline & learning environment! Air-conditioned classroom, projector-based interactive lectures, and constant CCTV monitoring give us high peace of mind.",
      rating: 5,
      board: "CBSE & State"
    }
  ];

  // Canvas drawing functions
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Get exact mouse/touch coordinates relative to canvas
    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;

    if ("touches" in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;

    if ("touches" in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = penWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw guide lines for handwriting
    drawCanvasGuides(canvas, ctx);
  };

  const drawCanvasGuides = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    // Draw horizontal dashed writing lines
    for (let y = 30; y < canvas.height; y += 30) {
      ctx.beginPath();
      ctx.setLineDash([5, 5]);
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
    ctx.setLineDash([]); // Reset line dash
  };

  // Set up canvas initial config & guidelines
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        // Adjust canvas dimensions to look sharp
        canvas.width = canvas.parentElement?.clientWidth || 400;
        canvas.height = 150;
        drawCanvasGuides(canvas, ctx);
      }
    }
  }, []);

  // Handler to decrease available seats simulation
  const handleQuickBook = (batchInfo: BatchState) => {
    setActiveReservationBatch(batchInfo.standard + "-" + batchInfo.board);
    setTimeout(() => {
      setBatchesState(prev => prev.map(b => {
        if (b.standard === batchInfo.standard && b.board === batchInfo.board) {
          if (b.seatsTaken < b.seatsTotal) {
            return { ...b, seatsTaken: b.seatsTaken + 1 };
          }
        }
        return b;
      }));
      setActiveReservationBatch(null);
      
      // Auto pre-populate form with specific batch
      setCurrentStandard(batchInfo.standard);
      setCurrentBoard(batchInfo.board.includes("ICSE") ? "ICSE" : "CBSE");
      setCustomQuery(`Hello, I would like to reserve a seat in the ${batchInfo.standard} (${batchInfo.board}) batch. Please let me know the remaining procedure.`);
      
      // Scroll to Inquiry form
      const element = document.getElementById("inquiry-section");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 800);
  };

  // Compose dynamic WhatsApp message draft
  const getWhatsAppURL = () => {
    const defaultBoardDetails = currentBoard === "ICSE" ? "ICSE Syllabus" : "CBSE & State Syllabus";
    const baseMsg = `Hello Younique Coaching Institute!\n\nI want to inquire about admissions for the year *${POSTER_DATA.sessionYear}*.\n\n` +
      `*Student Name:* ${studentName ? studentName : "Interested Student"}\n` +
      `*Standard:* ${currentStandard}\n` +
      `*Syllabus:* ${defaultBoardDetails}\n` +
      (customQuery ? `*Query:* ${customQuery}\n` : "") +
      `\nPlease share the details about batches, fee schedule, and enrollment parameters.\n\nThank you!`;
    
    return `https://wa.me/91${POSTER_DATA.whatsappPhone}?text=${encodeURIComponent(baseMsg)}`;
  };

  // Dynamic board lists
  const availableStandards = ["10th Standard", "9th Standard", "8th Standard", "7th Standard", "6th Standard", "1st to 5th (Tuitions)"];

  // Helper functions to get Lucide Icons
  const renderIcon = (name: string, colorClass: string = "text-blue-600") => {
    const props = { className: `w-6 h-6 ${colorClass}` };
    switch (name) {
      case "UserCheck": return <UserCheck {...props} />;
      case "BookOpen": return <BookOpen {...props} />;
      case "FileText": return <FileText {...props} />;
      case "TrendingUp": return <TrendingUp {...props} />;
      case "Lightbulb": return <Lightbulb {...props} />;
      case "HelpCircle": return <HelpCircle {...props} />;
      case "ClipboardCheck": return <ClipboardCheck {...props} />;
      case "Users": return <Users {...props} />;
      case "Target": return <Target {...props} />;
      case "PenTool": return <PenTool {...props} />;
      case "MessageSquare": return <MessageSquare {...props} />;
      case "Crown": return <Crown {...props} />;
      case "Calendar": return <Calendar {...props} />;
      case "Wind": return <Wind {...props} />;
      case "Tv": return <Tv {...props} />;
      case "Shield": return <Shield {...props} />;
      case "Droplet": return <Droplet {...props} />;
      case "Sparkles": return <Sparkles {...props} />;
      default: return <GraduationCap {...props} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-900">
      
      {/* Dynamic Urgent Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-amber-600 to-blue-900 text-white py-2 text-center text-xs md:text-sm font-semibold tracking-wide flex items-center justify-center gap-2 px-4 shadow-sm">
        <span className="inline-block w-2.5 h-2.5 bg-yellow-400 rounded-full animate-ping"></span>
        <span>🔥 ADMISSIONS OPEN FOR 2026-2027 BATCHES • REGISTER NOW FOR LIMITED SEATS (30 ONLY PER BATCH)</span>
      </div>

      {/* Modern Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          
          {/* Logo with Pyramidal Icon */}
          <a href="#" className="flex items-center gap-3 group" id="logo-header">
            <div className="relative w-12 h-12 flex-shrink-0 bg-gradient-to-tr from-amber-500 to-blue-800 rounded-xl p-0.5 shadow-md group-hover:scale-105 transition-transform">
              <div className="bg-white rounded-lg w-full h-full flex flex-col items-center justify-center overflow-hidden">
                {/* Visual Representation of the colorful stacked triangle/pyramid logo */}
                <div className="w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[28px] border-b-amber-500 relative flex items-end justify-center">
                  <div className="absolute top-[2px] w-0 h-0 border-l-[13px] border-l-transparent border-r-[13px] border-r-transparent border-b-[21px] border-b-yellow-400"></div>
                  <div className="absolute top-[8px] w-0 h-0 border-l-[9px] border-l-transparent border-r-[9px] border-r-transparent border-b-[15px] border-b-green-400"></div>
                  <div className="absolute top-[14px] w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[9px] border-b-blue-600"></div>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-2xl font-black tracking-tight bg-gradient-to-r from-blue-900 via-blue-800 to-amber-600 bg-clip-text text-transparent">
                  YOUNIQUE
                </span>
                <span className="font-sans text-xs bg-amber-500 text-white font-bold py-0.5 px-1.5 rounded-full uppercase tracking-widest scale-90">
                  Institute
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-medium tracking-normal -mt-0.5 flex gap-1 items-center">
                <span className="text-amber-600 font-bold font-kannada">ಯೂನಿಕ್</span> 
                <span>• Chitradurga's Elite Academy</span>
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#about" className="hover:text-amber-600 transition-colors">Programs</a>
            <a href="#features" className="hover:text-amber-600 transition-colors">Features</a>
            <a href="#benefits" className="hover:text-amber-600 transition-colors font-medium">Extra Benefits</a>
            <a href="#facilities" className="hover:text-amber-600 transition-colors">Facilities</a>
            <a href="#batches" className="hover:text-amber-600 transition-colors flex items-center gap-1">
              Live Batches
              <span className="bg-red-500 text-[10px] text-white px-1.5 py-0.2 rounded-full font-bold animate-pulse">Hot</span>
            </a>
            <a href="#location" className="hover:text-amber-600 transition-colors">Location</a>
          </nav>

          {/* Interactive CTAs */}
          <div className="flex items-center gap-2">
            <a 
              href={`tel:${POSTER_DATA.mainContactPhone}`}
              className="flex items-center gap-1.5 px-3 py-1.5 md:py-2 rounded-xl text-xs md:text-sm font-bold border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
              id="call-btn-header"
            >
              <Phone className="w-4 h-4 text-amber-600" />
              <span className="hidden sm:inline">Call Us:</span>
              <span className="font-mono text-blue-900">86602 94048</span>
            </a>
            <a 
              href={getWhatsAppURL()}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 md:py-2 rounded-xl text-xs md:text-sm bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all shadow-md shadow-emerald-600/20"
              id="whatsapp-btn-header"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>Enquire & Register</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section styled specifically matching Poster look with high digital refinement */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-955 via-blue-900 to-indigo-950 text-white min-h-[500px] flex items-center justify-center py-16 px-4 md:px-8">
        
        {/* Subtle decorative background circles & glows to match poster background stars/confetti */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-blue-500/10 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-amber-500/10 blur-[120px] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>

        <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero text segment (Left side or Full) */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
            
            {/* Session Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-amber-500 text-slate-950 font-black text-xs uppercase px-4 py-1.5 rounded-full tracking-widest shadow-lg border border-amber-400"
            >
              <Award className="w-4 h-4" />
              <span>Academic Year 2026-2027</span>
            </motion.div>

            {/* Main Captivating Title - Inspired by "ADMISSIONS OPEN!" from the poster */}
            <div className="space-y-2">
              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none"
              >
                <span className="text-white">ADMISSIONS</span><br />
                <span className="text-yellow-400 drop-shadow-[0_4px_12px_rgba(234,179,8,0.3)] select-all uppercase">
                  OPEN NOW!
                </span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-amber-200 font-semibold font-sans text-sm sm:text-base md:text-lg max-w-xl"
              >
                "ICSE, CBSE & State 1st to 10th Standard Classes"
              </motion.p>
            </div>

            {/* Poster Tagline with Beautiful Card */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/10 max-w-xl text-left flex gap-3.5 items-start"
            >
              <span className="text-3xl">🎯</span>
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Our Core Philosophy</h4>
                <p className="text-xs sm:text-sm text-slate-100 font-medium leading-relaxed italic">
                  "{POSTER_DATA.tagline}"
                </p>
              </div>
            </motion.div>

            {/* Interactive Mode Explorer Trigger */}
            <div className="w-full max-w-md pt-2">
              <div className="bg-slate-900/50 p-1.5 rounded-2xl border border-slate-800 flex items-center justify-between">
                <button 
                  onClick={() => setUserMode("parent")}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${userMode === "parent" ? "bg-amber-500 text-slate-950 shadow-md" : "text-slate-300 hover:text-white"}`}
                >
                  👨‍👩- Parent View
                </button>
                <button 
                  onClick={() => setUserMode("student")}
                  className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${userMode === "student" ? "bg-blue-600 text-white shadow-md bg-gradient-to-r" : "text-slate-300 hover:text-white"}`}
                >
                  🎓- Student View
                </button>
              </div>
              <p className="text-[11px] text-slate-300 mt-2 text-center lg:text-left flex items-center justify-center lg:justify-start gap-1">
                <Info className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  {userMode === "parent" 
                    ? "Showing features customized for Safety, Syllabi & Regular Progress tracking." 
                    : "Showing features customized for Solving techniques, English Handwriting & doubt sessions."}
                </span>
              </p>
            </div>

            {/* Address callout */}
            <div className="flex items-center gap-2 text-slate-300 text-xs text-left bg-black/20 px-3 py-1.5 rounded-lg border border-white/5">
              <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0" />
              <span>Chitradurga Hub: Opp. Basaveshwara Talkies, 2nd Floor</span>
            </div>

          </div>

          {/* Quick interactive registration calculator / card widget (Right side) */}
          <div className="lg:col-span-5 w-full">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white text-slate-800 rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col"
              id="hero-enquiry-widget"
            >
              {/* Header of widget */}
              <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white p-5 text-center relative">
                <div className="absolute top-2 right-2 bg-red-500 text-[10px] text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider animate-pulse-soft">
                  Limited Batch!
                </div>
                <h3 className="font-display font-bold text-lg">⚡ Instant Seat Inquiry Composer</h3>
                <p className="text-xs text-blue-200 mt-1">Pre-compose a WhatsApp request to get instant details!</p>
              </div>

              {/* Form body */}
              <div className="p-5 space-y-4 flex-1">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Student's Name</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm font-medium transition-all" 
                    placeholder="Enter full name" 
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Standard / Class</label>
                    <div className="relative">
                      <select 
                        className="w-full w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm font-semibold transition-all appearance-none"
                        value={currentStandard}
                        onChange={(e) => setCurrentStandard(e.target.value)}
                      >
                        {availableStandards.map((std, i) => (
                          <option key={i} value={std}>{std}</option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1">Syllabus Board</label>
                    <div className="relative">
                      <select 
                        className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm font-semibold transition-all appearance-none"
                        value={currentBoard}
                        onChange={(e) => setCurrentBoard(e.target.value)}
                      >
                        <option value="ICSE">ICSE Board</option>
                        <option value="CBSE">CBSE & State</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Subject Selector Preview based on Board choice */}
                <div className="p-3 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-slate-500 uppercase">Subjects to be covered:</span>
                    <span className="text-[10px] bg-blue-105 text-blue-900 px-2 py-0.5 rounded font-bold uppercase tracking-wider">Estimated</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {(currentBoard === "ICSE" ? POSTER_DATA.boards.ICSE.subjects : POSTER_DATA.boards.CBSE.subjects).map((subj, idx) => (
                      <span key={idx} className="bg-white border border-slate-200/80 rounded-lg text-xs py-1 px-2.5 font-medium text-slate-700">
                        📚 {subj}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">Custom Queries / Questions (Optional)</label>
                    <span className="text-[10px] font-medium text-slate-400">Pre-defined prompts below</span>
                  </div>
                  <textarea 
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-sm font-medium transition-all h-20 resize-none" 
                    placeholder="Enter fees query or timing preferences..."
                    value={customQuery}
                    onChange={(e) => setCustomQuery(e.target.value)}
                  />
                  
                  {/* Preset helpers */}
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    <button 
                      onClick={() => setCustomQuery("What is the fee structure for this batch?")}
                      className="text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 py-1 px-2 rounded-lg font-medium transition-all"
                    >
                      💰 Fee Structure?
                    </button>
                    <button 
                      onClick={() => setCustomQuery("I want to know the timings of tuition classes.")}
                      className="text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 py-1 px-2 rounded-lg font-medium transition-all"
                    >
                      🕒 Class Timings?
                    </button>
                    <button 
                      onClick={() => setCustomQuery("When do registration admissions close?")}
                      className="text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 py-1 px-2 rounded-lg font-medium transition-all"
                    >
                      📅 Admission Deadline?
                    </button>
                  </div>
                </div>
              </div>

              {/* Composition Preview Block and CTA button */}
              <div className="p-4 bg-slate-50/80 border-t border-slate-100 space-y-3">
                <div className="bg-white p-3 rounded-lg border border-slate-100 text-[11px] text-slate-500 font-medium">
                  <div className="font-bold text-slate-400 mb-1 flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5 text-blue-900" />
                    <span>WhatsApp Draft Message Preview:</span>
                  </div>
                  <p className="line-clamp-2 leading-relaxed italic bg-slate-50/50 p-1.5 rounded border border-slate-200/55">
                    {studentName ? `Hello! I am inquiring about admissions. Name: ${studentName}...` : "Hello Younique Coaching Institute! I want to inquire about admissions..."}
                  </p>
                </div>
                
                <a 
                  href={getWhatsAppURL()}
                  target="_blank"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
                  onClick={() => setInquirySent(true)}
                  id="submit-whatsapp-composer"
                >
                  <MessageSquare className="w-5 h-5 fill-white" />
                  <span>Send Enquiry via WhatsApp</span>
                </a>
                
                {inquirySent && (
                  <p className="text-[11px] text-emerald-600 text-center font-bold flex items-center justify-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>Inquiry link prepared! Redirecting to WhatsApp...</span>
                  </p>
                )}
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* Program Division Section (Tution vs Coaching Card Selector based on details of the Poster) */}
      <section className="py-20 px-4 max-w-7xl mx-auto" id="about">
        <div className="text-center space-y-3 max-w-3xl mx-auto mb-16">
          <span className="text-amber-600 font-bold text-xs uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full">Explore Curricula</span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-blue-950 tracking-tight">
            Comprehensive Tuition & Coaching Schemes
          </h2>
          <p className="text-slate-500 text-sm md:text-base">
            We provide specialized, grade-appropriate guidance divided into two primary wings, catering to precise cognitive development milestones.
          </p>
        </div>

        {/* Double grid comparing Tuition and Coaching of poster with beautiful graphic accents */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Tuition card 1st-5th */}
          <motion.div 
            whileHover={{ y: -6 }}
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all border border-slate-100 flex flex-col justify-between"
            id="tuition-card"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="bg-indigo-50 text-indigo-700 font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                  Nurture Wing
                </span>
                <span className="text-indigo-600 text-3xl font-extrabold">1st to 5th Std.</span>
              </div>
              
              <div className="space-y-3">
                <h3 className="font-display font-extrabold text-2xl text-blue-950">Tuition Classes</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Focuses heavily on standard conceptual training, safe foundational learning, and personalized homework pacing. We help students achieve early self-discipline.
                </p>
              </div>

              {/* Salient Tuitions Sub-points */}
              <div className="space-y-3.5 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Focused Program Goals</h4>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                    <span>English handwriting development (Cursive & standard styles).</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                    <span>Basic communication skills to excel in speech and oral evaluation.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                    <span>Time management and simplified daily planning templates.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                    <span>Confidence & leadership building blocks for growing children.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8">
              <button 
                onClick={() => {
                  setCurrentStandard("1st to 5th (Tuitions)");
                  setCurrentBoard("CBSE");
                  setCustomQuery("Hello, I am looking for 1st-5th primary standard Tuition slots. Please share details.");
                  const element = document.getElementById("inquiry-section");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-extrabold py-3.5 px-6 rounded-2xl transition-all flex items-center justify-center gap-1.5"
              >
                <span>Select Tuition Program</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Coaching Classes card */}
          <motion.div 
            whileHover={{ y: -6 }}
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all border border-slate-100 flex flex-col justify-between relative overflow-hidden"
            id="coaching-card"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="bg-amber-50 text-amber-700 font-extrabold text-xs px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                  Academic Elite
                </span>
                <span className="text-amber-600 text-3xl font-extrabold">6th to 10th Std.</span>
              </div>

              <div className="space-y-3">
                <h3 className="font-display font-extrabold text-2xl text-blue-950">Academy Coaching Classes</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Tailored specifically for critical secondary school standards. Classes are rigorous, fully exam-centric, with exhaustive science & mathematics coverage to make students board-ready.
                </p>
              </div>

              {/* Salient Coaching Sub-points */}
              <div className="space-y-3.5 pt-4 border-t border-slate-100">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Key Focus Areas</h4>
                <ul className="space-y-2.5">
                  <li className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>Rigorous foundation classes for complex Mathematics.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>100% textbook syllabus completion without skipping anything.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>Exquisite custom printed Science reading material capsules.</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <span>Mock exams designed based on the latest board exam patterns.</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8">
              <button 
                onClick={() => {
                  setCurrentStandard("10th Standard");
                  setCurrentBoard("ICSE");
                  setCustomQuery("Hello, I'd like to check tuition times and enrollment state for 6th-10th High School Coaching batch.");
                  const element = document.getElementById("inquiry-section");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3.5 px-6 rounded-2xl transition-all shadow-md shadow-amber-500/10 flex items-center justify-center gap-1.5"
              >
                <span>Select Coaching Program</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Boards Offered & Subjects Interactive Section */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-blue-400 font-bold text-xs uppercase tracking-widest bg-blue-500/10 px-3.5 py-1.5 rounded-full">Structured Academics</span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">Board & Subjects Directory</h2>
            <p className="text-slate-400 text-sm">
              We specialize in deep syllabus mastering for multiple boards. Explore curriculum subjects offered for ICSE and CBSE/State divisions.
            </p>
          </div>

          {/* Board Interactive Switcher */}
          <div className="flex justify-center">
            <div className="bg-slate-800/80 p-1.5 rounded-2xl border border-slate-700/60 inline-flex">
              <button 
                onClick={() => setSelectedBoard("ICSE")}
                className={`py-2 px-6 rounded-xl font-bold text-sm tracking-wide transition-all ${selectedBoard === "ICSE" ? "bg-blue-600 text-white shadow-lg" : "text-slate-400 hover:text-slate-200"}`}
              >
                ICSE Syllabus
              </button>
              <button 
                onClick={() => setSelectedBoard("CBSE")}
                className={`py-2 px-6 rounded-xl font-bold text-sm tracking-wide transition-all ${selectedBoard === "CBSE" ? "bg-amber-500 text-slate-950 shadow-lg" : "text-slate-400 hover:text-slate-200"}`}
              >
                CBSE & State Board
              </button>
            </div>
          </div>

          {/* Subjects Grid presentation based on selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 pt-4">
            <AnimatePresence mode="wait">
              {selectedBoard === "ICSE" ? (
                <>
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="bg-slate-800/50 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-3xl mb-4 block">📐</span>
                      <h3 className="font-display font-extrabold text-xl text-white mb-2">Mathematics</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        Exhaustive theoretical instruction including algebraic structures, trigonometry, geometry theorems, and problem-solving exercises.
                      </p>
                    </div>
                    <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider group-hover:translate-x-1 inline-flex items-center gap-1 transition-transform">
                      100% Coverage Done <ChevronRight className="w-3 h-3" />
                    </span>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="bg-slate-800/50 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-3xl mb-4 block">🔬</span>
                      <h3 className="font-display font-extrabold text-xl text-white mb-2">Science Capsule</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        Comprehensive splitting of **Physics, Chemistry & Biology**. We supply unique printed summary books for deep scientific understanding.
                      </p>
                    </div>
                    <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider group-hover:translate-x-1 inline-flex items-center gap-1 transition-transform">
                      Printed Material Pack <ChevronRight className="w-3 h-3" />
                    </span>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="bg-slate-800/50 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-3xl mb-4 block">💻</span>
                      <h3 className="font-display font-extrabold text-xl text-white mb-2">Computer Applications</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        From basic digital logic to introductory coding syntax, Java concepts, and computer operations required for top-tier school results.
                      </p>
                    </div>
                    <span className="text-xs text-blue-400 font-semibold uppercase tracking-wider group-hover:translate-x-1 inline-flex items-center gap-1 transition-transform">
                      Practical Coding Prep <ChevronRight className="w-3 h-3" />
                    </span>
                  </motion.div>
                </>
              ) : (
                <>
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="bg-slate-800/50 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-3xl mb-4 block">🔢</span>
                      <h3 className="font-display font-extrabold text-xl text-white mb-2">Mathematics</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        Focus on building elementary foundations, conceptual mathematical proofs, arithmetic speeds, and simplified problem patterns.
                      </p>
                    </div>
                    <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider group-hover:translate-x-1 inline-flex items-center gap-1 transition-transform">
                      Foundation Special <ChevronRight className="w-3 h-3" />
                    </span>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="bg-slate-800/50 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-3xl mb-4 block">🧪</span>
                      <h3 className="font-display font-extrabold text-xl text-white mb-2">General Science</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        Active syllabus parsing of physical sciences, nature studies, chemical interactions, biology cycles, and daily examination-oriented testing.
                      </p>
                    </div>
                    <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider group-hover:translate-x-1 inline-flex items-center gap-1 transition-transform">
                      Daily Test Cycle <ChevronRight className="w-3 h-3" />
                    </span>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="bg-slate-800/50 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-3xl mb-4 block">🌍</span>
                      <h3 className="font-display font-extrabold text-xl text-white mb-2">Social Science</h3>
                      <p className="text-slate-400 text-sm leading-relaxed mb-4">
                        Interactive lessons on History, Geography, Civics, and Economics. Visual teaching aids with projectors make learning history fun and engaging.
                      </p>
                    </div>
                    <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider group-hover:translate-x-1 inline-flex items-center gap-1 transition-transform">
                      Digital Class Ready <ChevronRight className="w-3 h-3" />
                    </span>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Salient Features Section (Dynamic view switching depending on Parent/Student mode toggle) */}
      <section className="py-20 px-4 bg-white border-y border-slate-100" id="features">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-100">
            <div className="space-y-3">
              <span className="text-amber-600 font-bold text-xs uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full">Our Core Arsenal</span>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-blue-955 tracking-tight">
                Salient Coaching Features
              </h2>
              <p className="text-slate-500 text-sm max-w-xl">
                We design our methodology directly around target results. Select your focal view to see customized salient advantages.
              </p>
            </div>
            
            {/* Mode switch pills */}
            <div className="flex items-center bg-slate-150 p-1 rounded-xl self-start md:self-end">
              <button 
                onClick={() => setUserMode("parent")}
                className={`py-2 px-4 rounded-lg font-bold text-xs transition-all ${userMode === "parent" ? "bg-white text-blue-900 shadow-sm" : "text-slate-500"}`}
              >
                Parent Priorities
              </button>
              <button 
                onClick={() => setUserMode("student")}
                className={`py-2 px-4 rounded-lg font-bold text-xs transition-all ${userMode === "student" ? "bg-white text-blue-900 shadow-sm" : "text-slate-500"}`}
              >
                Student Priorities
              </button>
            </div>
          </div>

          {/* Salient Features Grid (Shows customized badges or orders based on Parent vs Student mode) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {POSTER_DATA.salientFeatures.map((feat, i) => {
              // Highlight priority features depending on chosen mode
              const isHighlighted = (userMode === "parent" && 
                ["Experienced Teachers", "100% Syllabus Coverage", "Regular Tests & Exams", "Extra Attention for Weaker Students"].includes(feat.title)) ||
                (userMode === "student" && 
                ["Simple Problem Techniques", "Active Doubt Resolution", "Mathematics Foundation", "Printed Reading Materials"].includes(feat.title));

              return (
                <motion.div 
                  layout
                  key={i}
                  className={`p-6 rounded-2xl border transition-all flex flex-col justify-between ${
                    isHighlighted 
                      ? "bg-slate-50 border-blue-600/30 shadow-md ring-1 ring-blue-500/5 relative" 
                      : "bg-white border-slate-200/60 hover:border-slate-300"
                  }`}
                >
                  {isHighlighted && (
                    <span className="absolute -top-2.5 right-4 bg-amber-500 text-[9px] text-slate-950 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                      {userMode === "parent" ? "Parent Priority" : "Student Favorite"}
                    </span>
                  )}
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-blue-50/80">
                      {renderIcon(feat.iconName, isHighlighted ? "text-blue-800" : "text-blue-600")}
                    </div>
                    <h3 className="font-display font-extrabold text-lg text-blue-955">{feat.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{feat.description}</p>
                  </div>
                </motion.div>
              );
            })}

          </div>

        </div>
      </section>

      {/* Benefits and handwriting interactive doodle section (Based on complementary benefits) */}
      <section className="py-20 px-4 bg-slate-50" id="benefits">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Informative column (Left) */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-indigo-600 font-bold text-xs uppercase tracking-widest bg-indigo-50 px-3.5 py-1.5 rounded-full">Added Value Packs</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-blue-955 tracking-tight">
              Complementary Benefits
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              We do not just teach academic curricula. We nurture whole personalities by integrating core professional life skills alongside general primary/secondary education.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {POSTER_DATA.complementaryBenefits.map((ben, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200/80 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
                    {renderIcon(ben.iconName, "text-indigo-600")}
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-slate-800">{ben.title}</h4>
                    <p className="text-[11px] text-slate-400">Included free of cost</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-amber-500/10 rounded-xl border border-amber-500/20 text-slate-700 text-xs flex gap-2">
              <span className="text-base">📅</span>
              <div>
                <strong className="text-slate-900 font-semibold">Handwriting & Presentation Mastery:</strong> Correct English handwriting scores high with board examiners. We emphasize calligraphy grids, slant metrics, alignments, and general presentation.
              </div>
            </div>
          </div>

          {/* Handwriting Doodle interactive canvas (Right) */}
          <div className="lg:col-span-6 w-full">
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xl space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">✍️</span>
                  <div>
                    <h3 className="font-display font-extrabold text-base text-slate-800">English Handwriting Canvas</h3>
                    <p className="text-[11px] text-slate-400">Try practicing your cursive signature here live!</p>
                  </div>
                </div>
                <button 
                  onClick={clearCanvas}
                  className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 py-1.5 px-3 rounded-lg border border-indigo-200/65 transition-all"
                >
                  <Undo className="w-3.5 h-3.5" />
                  <span>Clear Pad</span>
                </button>
              </div>

              {/* Drawing pad container */}
              <div className="border-2 border-dashed border-slate-200 bg-slate-50/50 rounded-2xl overflow-hidden cursor-crosshair">
                <canvas 
                  ref={canvasRef}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  className="w-full bg-white touch-none"
                />
              </div>

              {/* Controls */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 text-xs pt-1">
                <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-xl border border-slate-200/80">
                  <span className="font-bold text-slate-500">Brush Color:</span>
                  <div className="flex items-center gap-1.5">
                    {["#1e3a8a", "#dc2626", "#16a34a", "#4f46e5"].map((clr, i) => (
                      <button 
                        key={i} 
                        onClick={() => setPenColor(clr)}
                        className={`w-5 h-5 rounded-full border-2 transition-transform ${penColor === clr ? "scale-115 border-slate-700 shadow" : "border-transparent"}`}
                        style={{ backgroundColor: clr }}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200/80">
                  <span className="font-bold text-slate-500">Thickness:</span>
                  <input 
                    type="range" 
                    min="1" 
                    max="8" 
                    value={penWidth}
                    onChange={(e) => setPenWidth(Number(e.target.value))}
                    className="w-20 accent-indigo-600"
                  />
                  <span className="font-mono font-bold text-indigo-700 w-4 text-center">{penWidth}px</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Facilities Grid list */}
      <section className="py-20 px-4 bg-slate-900 text-white" id="facilities">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-amber-400 font-bold text-xs uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full">Premier Environment</span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold tracking-tight">Our Modern Facilities</h2>
            <p className="text-slate-400 text-sm">
              We provide a safe, high-tech, hygienic, and highly comfortable classroom space to support elite educational absorption.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {POSTER_DATA.otherFacilities.map((fac, i) => (
              <motion.div 
                whileHover={{ scale: 1.02 }}
                key={i} 
                className="bg-slate-800/80 p-5 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all text-center flex flex-col items-center justify-center space-y-3.5 group"
              >
                <div className="w-12 h-12 rounded-full bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  {renderIcon(fac.iconName, "text-amber-400 group-hover:text-slate-950")}
                </div>
                <h4 className="font-display text-sm font-bold text-slate-100">{fac.title}</h4>
                <p className="text-[10px] text-slate-400">Classroom Standard • Verified</p>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* LIVE batch seat simulation tracker (Based on Limited Seats statement) */}
      <section className="py-20 px-4 max-w-7xl mx-auto" id="batches">
        <div className="space-y-12">
          
          {/* Header block with countdown simulation */}
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 font-bold text-xs uppercase px-3 py-1 rounded-full border border-red-200">
              <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              <span>Live Seats Remaining Tracker</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-blue-955 tracking-tight">
              Class Batch Allocations (Max 30)
            </h2>
            <p className="text-slate-500 text-sm">
              "Limited Seats: Only 30 Students Allowed per Batch for high attention density." Check live available limits list below and lock your seat!
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-8 shadow-xl overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 text-xs font-black uppercase tracking-wider">
                  <th className="py-3 px-4">Standard / Class</th>
                  <th className="py-3 px-4">Board / Syllabus</th>
                  <th className="py-3 px-4 text-center">Batch Capacity</th>
                  <th className="py-3 px-4">Available Spots Remaining</th>
                  <th className="py-3 px-4">Timing</th>
                  <th className="py-3 px-4 text-right">Instant Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {batchesState.map((b, i) => {
                  const seatsRemaining = b.seatsTotal - b.seatsTaken;
                  const isUltraLow = seatsRemaining <= 3;
                  const isRowActive = activeReservationBatch === (b.standard + "-" + b.board);

                  return (
                    <tr key={i} className="hover:bg-slate-50/55 transition-colors group">
                      <td className="py-4 px-4 font-display font-extrabold text-slate-800 text-sm">
                        📚 {b.standard}
                      </td>
                      <td className="py-4 px-4">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          b.board.includes("ICSE") 
                            ? "bg-blue-50 text-blue-700" 
                            : "bg-amber-50 text-amber-700"
                        }`}>
                          {b.board}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center font-mono text-xs font-bold text-slate-500">
                        {b.seatsTotal} Seats
                      </td>
                      <td className="py-4 px-4">
                        <div className="space-y-1.5 max-w-[170px]">
                          <div className="flex justify-between items-center text-xs">
                            <span className={`font-black uppercase tracking-wider ${isUltraLow ? "text-red-500" : "text-green-600"}`}>
                              {seatsRemaining === 0 ? "FULLY BOOKED" : `${seatsRemaining} Spots Left`}
                            </span>
                            <span className="font-bold text-slate-400">{b.seatsTaken}/{b.seatsTotal}</span>
                          </div>
                          
                          {/* Progress bar container */}
                          <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all duration-1000 ${
                                isUltraLow ? "bg-red-500" : "bg-blue-600"
                              }`}
                              style={{ width: `${(b.seatsTaken / b.seatsTotal) * 100}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 font-mono text-xs text-slate-505 font-medium flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        <span>{b.timing}</span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        {seatsRemaining === 0 ? (
                          <span className="inline-block px-3.5 py-1.5 rounded-lg bg-slate-100 text-[11px] font-black text-slate-400 uppercase">
                            Closed
                          </span>
                        ) : (
                          <button 
                            disabled={isRowActive}
                            onClick={() => handleQuickBook(b)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold border border-blue-600/20 text-blue-700 hover:bg-blue-600 hover:text-white transition-all transform hover:scale-[1.02] flex items-center inline-flex gap-1 ml-auto ${isRowActive ? "opacity-50 pointer-events-none" : ""}`}
                          >
                            {isRowActive ? (
                              <span>Processing...</span>
                            ) : (
                              <>
                                <MessageSquare className="w-3.5 h-3.5" />
                                <span>Draft Inquiry</span>
                              </>
                            )}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* Dedicated Inquiry Form Section (Where inquiries redirect to whatsapp with specific message) */}
      <section className="bg-gradient-to-tr from-blue-900 to-indigo-950 text-white py-20 px-4" id="inquiry-section">
        <div className="max-w-4xl mx-auto bg-white/5 backdrop-blur-xl rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-44 h-44 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="space-y-8 relative z-10">
            <div className="text-center space-y-2">
              <span className="text-amber-400 font-bold text-xs uppercase tracking-widest bg-amber-400/15 py-1 px-3.5 rounded-full">Fast Admission Desk</span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">Direct WhatsApp Registration Form</h2>
              <p className="text-slate-350 text-xs sm:text-sm max-w-xl mx-auto">
                Fill the brief details below to craft a customized inquiry text, which launches WhatsApp instantly with predefined values. No hassle!
              </p>
            </div>

            {/* Custom composer inside section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">Student's Full Name</label>
                  <input 
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter candidate's name"
                    className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm font-medium transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">Desired Class / Standard</label>
                  <select 
                    value={currentStandard}
                    onChange={(e) => setCurrentStandard(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-slate-105 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm font-semibold transition-all appearance-none"
                  >
                    {availableStandards.map((std, i) => (
                      <option key={i} className="bg-slate-900 text-white" value={std}>{std}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">Preferred Board / Syllabus</label>
                  <select 
                    value={currentBoard}
                    onChange={(e) => setCurrentBoard(e.target.value)}
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-slate-105 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm font-semibold transition-all appearance-none"
                  >
                    <option className="bg-slate-900 text-white" value="ICSE">ICSE Board (Mathematics, Sciences, Computers)</option>
                    <option className="bg-slate-900 text-white" value="CBSE">CBSE & State Board (Mathematics, Science, Socials)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">Syllabus Subjects Covered</label>
                  <div className="bg-slate-900/45 p-4 rounded-xl border border-white/10">
                    <p className="text-[11px] text-amber-400 font-bold uppercase tracking-wider mb-2">Subject Suite Preview</p>
                    <div className="flex flex-wrap gap-1.5">
                      {(currentBoard === "ICSE" ? POSTER_DATA.boards.ICSE.subjects : POSTER_DATA.boards.CBSE.subjects).map((subj, idx) => (
                        <span key={idx} className="bg-slate-800/80 rounded-lg text-xs py-1.5 px-3 font-semibold text-slate-200">
                          ✓ {subj}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">Type Custom Notes / Demands</label>
                  <textarea 
                    value={customQuery}
                    onChange={(e) => setCustomQuery(e.target.value)}
                    placeholder="E.g. timings, discount structures, handwriting syllabus details..."
                    className="w-full bg-slate-900/40 border border-white/10 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm font-medium transition-all h-24 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Preview & Submit Action */}
            <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row items-center justify-between gap-5">
              <div className="flex gap-3 items-start md:max-w-md">
                <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-slate-300 leading-relaxed">
                  Upon submitting, the system launches WhatsApp dynamically packing all standard coordinates, selections, and queries. Direct link is configured to support student coordinator **Mr. Praveen** (`98801 37646`).
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto">
                <a 
                  href={`tel:${POSTER_DATA.mainContactPhone}`}
                  className="bg-transparent hover:bg-white/5 text-white font-bold py-3.5 px-6 rounded-xl border border-white/20 transition-all text-sm flex items-center justify-center gap-1.5 text-center"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Instantly</span>
                </a>
                <a 
                  href={getWhatsAppURL()}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setInquirySent(true)}
                  className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black py-4 px-8 rounded-xl shadow-xl shadow-amber-500/20 transition-all text-sm flex items-center justify-center gap-2 text-center"
                >
                  <MessageSquare className="w-5 h-5 fill-slate-950" />
                  <span>Configure & WhatsApp Now</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Testimonials Carousel section */}
      <section className="py-20 px-4 bg-white border-b border-slate-150">
        <div className="max-w-4xl mx-auto text-center space-y-10">
          <div className="space-y-3">
            <span className="text-amber-600 font-bold text-xs uppercase tracking-widest bg-amber-500/10 px-3.5 py-1 rounded-full">Success Reviews</span>
            <h2 className="font-display text-2.5xl sm:text-3xl font-extrabold text-blue-955 tracking-tight">Parent & Student Testimonials</h2>
          </div>
          
          <div className="bg-slate-50 border border-slate-200/60 p-6 sm:p-10 rounded-3xl relative overflow-hidden text-left shadow-lg">
            
            <div className="flex text-amber-400 gap-1 mb-4 text-lg">
              {Array.from({ length: testimonials[testimonialIdx].rating }).map((_, i) => (
                <span key={i}>★</span>
              ))}
            </div>

            <p className="text-slate-700 font-medium sm:text-lg italic leading-relaxed mb-6">
              "{testimonials[testimonialIdx].quote}"
            </p>

            <div className="flex items-center justify-between pt-6 border-t border-slate-200/70">
              <div>
                <h4 className="font-display font-extrabold text-slate-800 text-sm sm:text-base">
                  {testimonials[testimonialIdx].name}
                </h4>
                <p className="text-xs text-slate-400">{testimonials[testimonialIdx].role}</p>
              </div>
              <span className="bg-blue-50 text-blue-700 font-extrabold text-[10px] uppercase tracking-wider py-1 px-2.5 rounded-full">
                Syllabus: {testimonials[testimonialIdx].board}
              </span>
            </div>

            {/* Bullets for switching */}
            <div className="flex justify-center gap-1.5 mt-8">
              {testimonials.map((_, i) => (
                <button 
                  key={i}
                  onClick={() => setTestimonialIdx(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${testimonialIdx === i ? "bg-blue-600 w-6" : "bg-slate-300"}`}
                />
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Interactive FAQs Accordion */}
      <section className="py-20 px-4 bg-slate-50 border-b border-slate-100">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-blue-600 font-extrabold text-xs uppercase tracking-widest bg-blue-105 px-3 py-1 rounded-full">Help Desk</span>
            <h2 className="font-display text-3xl font-extrabold text-blue-955 tracking-tight">Frequently Answered Queries</h2>
          </div>

          <div className="space-y-4">
            
            {[
              {
                q: "What standards or levels does Younique admit?",
                a: "We cater comprehensively from 1st to 10th Standard across ICSE, CBSE, and State Board syllabi. Grades 1st-5th is managed under our Nurture Tuitions segment, while 6th-10th is managed under our Specialized Coaching Classes segment."
              },
              {
                q: "What is the policy for batch size and personalized attention?",
                a: "We maintain a STRICT limit of 30 students per batch to ensure high attention-density and safety. General feedback, printed booklets, and targeted worksheets are supplied individually."
              },
              {
                q: "Are the study materials provided at Younique, or must we purchase externally?",
                a: "No extra purchases are required! We supply fully-equipped, beautifully compiled printed reading books specifically optimized for science topics and mathematical concepts."
              },
              {
                q: "How are doubt-clearing sessions organized?",
                a: "We host dedicated daily concept-clarification hours before or after normal batches where students are free to bring homework queries, textbook complexities, or concept ambiguities for close group resolution."
              }
            ].map((faq, i) => {
              const isOpen = openedFaq === i;

              return (
                <div key={i} className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden transition-all duration-300">
                  <button 
                    onClick={() => setOpenedFaq(isOpen ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left text-blue-955 font-display font-extrabold text-sm sm:text-base hover:bg-slate-50 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isOpen ? "rotate-180 text-blue-600" : ""}`} />
                  </button>
                  
                  {isOpen && (
                    <div className="p-5 pt-0 border-t border-slate-100 bg-slate-50/50">
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed pt-4">
                        {faq.a}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Interactive Location / Map card specifically matching Basaveshwara Talkies location info */}
      <section className="py-20 px-4 bg-white" id="location">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <span className="text-amber-600 font-bold text-xs uppercase tracking-widest bg-amber-500/10 px-3.5 py-1 rounded-full">Find Our Hub</span>
            <h2 className="font-display text-3xl font-extrabold text-blue-955 tracking-tight">Location & Directions</h2>
            <p className="text-slate-500 text-sm">
              Opposite the famous Basaveshwara Talkies on 2nd Floor, Chitradurga. Visibly placed and easily accessible from all points of the town.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            
            {/* Visual illustration of route details */}
            <div className="lg:col-span-5 bg-gradient-to-tr from-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs bg-amber-505/15 text-amber-400 font-black tracking-widest uppercase">Visit Details</span>
                  <h3 className="font-display font-extrabold text-2xl">Younique Chitradurga Head Office</h3>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-4.5 items-start">
                    <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display text-xs text-slate-400 uppercase font-black tracking-wider">Exact Address</h4>
                      <p className="text-slate-200 text-sm font-semibold">{POSTER_DATA.address}</p>
                    </div>
                  </div>

                  <div className="flex gap-4.5 items-start">
                    <Phone className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display text-xs text-slate-400 uppercase font-black tracking-wider">Phone Call Desk</h4>
                      <p className="text-slate-200 font-mono text-sm font-semibold">86602 94048</p>
                    </div>
                  </div>

                  <div className="flex gap-4.5 items-start">
                    <MessageSquare className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-display text-xs text-slate-400 uppercase font-black tracking-wider">Student Coordinator Mr. Praveen</h4>
                      <p className="text-slate-200 font-mono text-sm font-semibold">98801 37646</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-2 text-xs text-indigo-200">
                  <div className="font-bold flex items-center gap-1.5">
                    <span>🕒</span>
                    <span>Opening Hours:</span>
                  </div>
                  <p className="text-[11px] leading-relaxed text-slate-350">
                    Monday to Saturday • 3:00 PM to 8:00 PM<br />
                    Sunday Special Sessions • 9:00 AM to 1:00 PM
                  </p>
                </div>
              </div>

              {/* Map Button Redirect */}
              <div className="pt-8">
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Basaveshwara Talkies, Chitradurga, Karnataka 577501")}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3.5 px-6 rounded-2xl transition-all shadow-lg flex items-center justify-center gap-1.5"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Open in Google Maps</span>
                </a>
              </div>
            </div>

            {/* Quick interactive Direction map placeholder simulator resembling the poster layout with location QR code details */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col justify-between items-center text-center shadow-md relative overflow-hidden min-h-[350px]">
              
              <div className="space-y-4 max-w-md">
                <h4 className="font-display font-extrabold text-lg text-slate-800">Scan or Click for GPS Coordinates</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Below is representing our QR locator coordinates as shown in the original advertisement poster. Scan on your phone or use the direct directional helper!
                </p>
              </div>

              {/* QR Indicator Visual Element */}
              <div className="relative p-6 bg-white border border-slate-250 rounded-2xl shadow-sm flex flex-col items-center justify-center space-y-2 grow my-4 w-full max-w-[280px]">
                <div className="w-36 h-36 border-2 border-slate-100 flex items-center justify-center bg-slate-50 rounded-xl relative overflow-hidden">
                  
                  {/* Styled simulated QR vector representing the location pointer */}
                  <div className="absolute inset-2 grid grid-cols-5 gap-1.5 opacity-90">
                    {/* Corners */}
                    <div className="bg-slate-800 rounded-sm"></div>
                    <div className="bg-slate-800 rounded-sm"></div>
                    <div className="bg-transparent"></div>
                    <div className="bg-slate-800 rounded-sm"></div>
                    <div className="bg-slate-800 rounded-sm"></div>

                    <div className="bg-slate-800 rounded-sm"></div>
                    <div className="bg-transparent"></div>
                    <div className="bg-slate-850 rounded-sm"></div>
                    <div className="bg-transparent"></div>
                    <div className="bg-slate-800 rounded-sm"></div>

                    <div className="bg-transparent"></div>
                    <div className="bg-slate-850 rounded-sm"></div>
                    <div className="bg-slate-800 rounded-sm"></div>
                    <div className="bg-slate-850 rounded-sm"></div>
                    <div className="bg-transparent"></div>

                    <div className="bg-slate-800 rounded-sm"></div>
                    <div className="bg-transparent"></div>
                    <div className="bg-slate-800 rounded-sm"></div>
                    <div className="bg-transparent"></div>
                    <div className="bg-slate-850 rounded-sm"></div>

                    <div className="bg-slate-800 rounded-sm"></div>
                    <div className="bg-slate-800 rounded-sm"></div>
                    <div className="bg-transparent"></div>
                    <div className="bg-slate-850 rounded-sm"></div>
                    <div className="bg-slate-800 rounded-sm"></div>
                  </div>

                  {/* Pulsing Location Flag */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="p-3 bg-red-500 text-white rounded-full shadow-lg shadow-red-500/35 relative animate-bounce z-10">
                      <MapPin className="w-5 h-5 fill-white" />
                    </div>
                  </div>

                </div>
                <span className="text-[10px] bg-amber-500 text-slate-950 font-black px-2 py-0.5 rounded uppercase tracking-wider">
                  Chitradurga Location GPS Map
                </span>
              </div>

              <div className="text-xs text-slate-400">
                Opp. Basaveshwara Talkies, Chitradurga • 577501
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Styled quick WhatsApp bubble in the bottom right corner */}
      <a 
        href={`https://wa.me/91${POSTER_DATA.whatsappPhone}?text=${encodeURIComponent("Hello! I want to inquire about Younique Coaching Institute admissions. What are the next slots?")}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl z-40 flex items-center justify-center hover:scale-105 transition-all group"
        id="whatsapp-sticky-bubble"
      >
        <MessageSquare className="w-6 h-6 fill-white" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-350 ease-out font-bold text-xs whitespace-nowrap pl-0 group-hover:pl-2">
          Chat With Coordinator
        </span>
      </a>

      {/* Footer structured beautifully */}
      <footer className="bg-slate-950 text-white py-12 px-4 border-t border-slate-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4 col-span-1 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white flex flex-col items-center justify-center overflow-hidden">
                <div className="w-0 h-0 border-l-[11px] border-l-transparent border-r-[11px] border-r-transparent border-b-[18px] border-b-amber-500 relative flex items-end">
                  <div className="absolute top-[2px] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[13px] border-b-yellow-400"></div>
                </div>
              </div>
              <span className="font-display text-xl font-black tracking-tight text-white uppercase">
                YOUNIQUE
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              "Unique Nurture to give Identity in Quest of Ultimate Education." Chitradurga's premium hub for ICSE, CBSE, and State Board secondary education coaching.
            </p>
            <div className="text-xs font-semibold text-amber-500 flex items-center gap-1">
              <span>ಕನ್ನಡ:</span>
              <span className="font-kannada">ಯೂನಿಕ್ ಕೋಚಿಂಗ್ ಇನ್ಸ್ಟಿಟ್ಯೂಟ್ - ಚಿತ್ರದುರ್ಗ</span>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-xs font-black uppercase tracking-wider text-slate-300">Quick Portal Index</h4>
            <div className="flex flex-col gap-2.5 text-xs text-slate-400">
              <a href="#about" className="hover:text-amber-500 transition-colors">Wing Divisions</a>
              <a href="#features" className="hover:text-amber-400 transition-colors">Salient Features</a>
              <a href="#benefits" className="hover:text-amber-400 transition-colors">Handwriting Doodle Pad</a>
              <a href="#batches" className="hover:text-amber-400 transition-colors">Instant Batch Capacity</a>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-display text-xs font-black uppercase tracking-wider text-slate-300">Enrollment Helplines</h4>
            <div className="flex flex-col gap-2 text-xs text-slate-400 font-medium">
              <span className="text-slate-300">Primary Support Desk:</span>
              <a href="tel:8660294048" className="hover:text-slate-200 transition-colors text-slate-100 font-mono">📞 86602 94048</a>
              
              <span className="text-slate-300 mt-2">WhatsApp / Praveen:</span>
              <a href={`https://wa.me/91${POSTER_DATA.whatsappPhone}`} className="hover:text-slate-200 transition-colors text-slate-100 font-mono">💬 98801 37646</a>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-slate-900/40 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <p>© 2026-2027 Younique Coaching Institute. All rights reserved.</p>
          <div className="flex gap-4">
            <span>Opp. Basaveshwara Talkies, Chitradurga</span>
            <span>•</span>
            <span className="text-slate-400">Class Batch Size: Exactly 30 limit</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
