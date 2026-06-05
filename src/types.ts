/**
 * Type declarations and structured poster data for Younique Coaching Institute
 */

export interface Subject {
  name: string;
  icon: string;
  description: string;
}

export interface BoardConfig {
  name: string;
  description: string;
  subjects: string[];
}

export interface Feature {
  title: string;
  description: string;
  iconName: string;
}

export interface Benefit {
  title: string;
  iconName: string;
}

export interface Facility {
  title: string;
  iconName: string;
}

export interface BatchState {
  standard: string;
  board: string;
  seatsTotal: number;
  seatsTaken: number;
  timing: string;
}

export const POSTER_DATA = {
  instituteName: "Younique Coaching Institute",
  kannadaName: "ಯೂನಿಕ್ ಕೋಚಿಂಗ್ ಇನ್ಸ್ಟಿಟ್ಯೂಟ್",
  tagline: "Unique Nurture to give Identity in Quest of Ultimate Education",
  address: "2nd Floor, Opp. Basaveshwara Talkies, Chitradurga – 577501",
  mainContactPhone: "8660294048",
  whatsappPhone: "9880137646",
  sessionYear: "2026-27",
  maxSeatsPerBatch: 30,
  
  boards: {
    ICSE: {
      name: "ICSE",
      description: "Indian Certificate of Secondary Education",
      subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Applications"]
    },
    CBSE: {
      name: "CBSE & State",
      description: "Central Board of Secondary Education & Karnataka State Syllabus",
      subjects: ["Mathematics", "Science", "Social Science"]
    }
  } as Record<string, BoardConfig>,

  programs: [
    {
      id: "tuition",
      title: "Tuitions",
      span: "1st to 5th Standard",
      description: "Unique nurture to give identity and strong foundation for primary school students.",
      focus: "Reading, handwriting, basic calculations, and confidence building."
    },
    {
      id: "coaching",
      title: "Coaching Classes",
      span: "6th to 10th Standard",
      description: "Academic-oriented coaching designed to help student master subjects and score high in examinations.",
      focus: "Concept clarification, continuous testing, structured study plan."
    }
  ],

  salientFeatures: [
    {
      title: "Experienced Teachers",
      description: "Well Qualified & Well Experienced Teachers who are empathetic & results-driven.",
      iconName: "UserCheck"
    },
    {
      title: "100% Syllabus Coverage",
      description: "Full resolution of all prescribed chapters without skipping any topic.",
      iconName: "BookOpen"
    },
    {
      title: "Printed Reading Materials",
      description: "Comprehensive printed reading materials specialized for Science Subjects.",
      iconName: "FileText"
    },
    {
      title: "Mathematics Foundation",
      description: "Integrated logic-first foundation classes to build high speed & precision.",
      iconName: "TrendingUp"
    },
    {
      title: "Simple Problem Techniques",
      description: "Easy and simple custom techniques to solve different complex problems.",
      iconName: "Lightbulb"
    },
    {
      title: "Active Doubt Resolution",
      description: "Dedicated daily or weekly doubt clearing sessions for absolute concept clarification.",
      iconName: "HelpCircle"
    },
    {
      title: "Regular Tests & Exams",
      description: "Frequent assessment tests and examinations to scientifically track student progress.",
      iconName: "ClipboardCheck"
    },
    {
      title: "Extra Attention for Weaker Students",
      description: "Focused care, simplified walkthroughs, and personalized pacing for slow learners.",
      iconName: "Users"
    },
    {
      title: "Exam Pattern Focus",
      description: "Strategic classes structured exactly according to periodic board examination patterns.",
      iconName: "Target"
    }
  ] as Feature[],

  complementaryBenefits: [
    { title: "English Handwriting Course", iconName: "PenTool" },
    { title: "Basic Communication Skills", iconName: "MessageSquare" },
    { title: "Building Leadership Qualities", iconName: "Crown" },
    { title: "Time Management & Academic Day Plan", iconName: "Calendar" }
  ] as Benefit[],

  otherFacilities: [
    { title: "Air-Conditioned Class Rooms", iconName: "Wind" },
    { title: "Digital Class Rooms with Projector", iconName: "Tv" },
    { title: "Classrooms under CCTV Surveillance", iconName: "Shield" },
    { title: "Purified Drinking Water facility", iconName: "Droplet" },
    { title: "Hygiene Washroom facility", iconName: "Sparkles" }
  ] as Facility[],

  // Set up mock batch states that mirror a real-time reservation scenario (with custom dynamic seating)
  batches: [
    { standard: "10th Standard", board: "ICSE", seatsTotal: 30, seatsTaken: 27, timing: "5:30 PM - 7:30 PM" },
    { standard: "10th Standard", board: "CBSE & State", seatsTotal: 30, seatsTaken: 28, timing: "4:00 PM - 6:00 PM" },
    { standard: "9th Standard", board: "ICSE", seatsTotal: 30, seatsTaken: 24, timing: "5:30 PM - 7:30 PM" },
    { standard: "9th Standard", board: "CBSE & State", seatsTotal: 30, seatsTaken: 26, timing: "4:00 PM - 6:00 PM" },
    { standard: "8th Standard", board: "CBSE & State", seatsTotal: 30, seatsTaken: 22, timing: "3:00 PM - 4:30 PM" },
    { standard: "6th - 7th Standard", board: "CBSE & State", seatsTotal: 30, seatsTaken: 21, timing: "4:30 PM - 5:45 PM" },
    { standard: "1st - 5th (Tuitions)", board: "State / CBSE", seatsTotal: 30, seatsTaken: 19, timing: "3:30 PM - 5:00 PM" }
  ] as BatchState[]
};
