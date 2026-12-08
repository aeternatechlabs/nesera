/**
 * Course list = the courses printed on the client's flyers.
 * Module outlines are standard industry syllabi.
 * DURATIONS, HOURS AND LEVELS ARE SAMPLE VALUES — replace with the institute's real ones.
 */

export type TrackId = "foundations" | "office" | "programming" | "design" | "language";

export type Module = { title: string; hours: number; topics: string[] };

export type Course = {
  slug: string;
  title: string;
  track: TrackId;
  summary: string;
  duration: string;
  totalHours: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  outcomes: string[];
  modules: Module[];
};

export const TRACKS: { id: TrackId; title: string; blurb: string }[] = [
  { id: "foundations", title: "Computer foundations", blurb: "Start here if computers are new to you." },
  { id: "office", title: "Office, accounts and data", blurb: "Skills every office and accounts job asks for." },
  { id: "programming", title: "Programming", blurb: "Write real programs, from first line to projects." },
  { id: "design", title: "Design and drafting", blurb: "Create graphics, layouts and technical drawings." },
  { id: "language", title: "Typing and language", blurb: "Speak and type with confidence." },
];

const m = (title: string, hours: number, ...topics: string[]): Module => ({ title, hours, topics });

export const COURSES: Course[] = [
  {
    slug: "basic-computer",
    title: "Basic Computer",
    track: "foundations",
    summary: "Windows, typing, internet and email — the first step for any learner.",
    duration: "1 month",
    totalHours: 30,
    level: "Beginner",
    outcomes: [
      "Use a computer, files and folders without help",
      "Browse the internet safely and send email",
      "Make simple documents and sheets",
    ],
    modules: [
      m("Meet the computer", 4, "Parts of a computer", "Starting, using and shutting down", "Mouse and keyboard practice"),
      m("Windows basics", 6, "Desktop, taskbar and settings", "Files, folders, copy, move, delete", "Pen drives and printers"),
      m("Typing and documents", 8, "Typing practice", "Writing a letter in Word", "Saving and printing"),
      m("Internet and email", 6, "Browsers and search", "Creating and using email", "Online safety basics"),
      m("Simple sheets and slides", 6, "Tables in Excel", "A first presentation in PowerPoint"),
    ],
  },
  {
    slug: "dca",
    title: "DCA — Diploma in Computer Applications",
    track: "foundations",
    summary: "A job-oriented diploma covering office tools, accounts basics and web fundamentals.",
    duration: "6 months",
    totalHours: 180,
    level: "Beginner",
    outcomes: [
      "Work confidently in the MS Office suite",
      "Handle basic accounts entries in Tally",
      "Design a simple web page",
    ],
    modules: [
      m("Computer fundamentals", 20, "Hardware and software", "Operating systems", "Networks and the internet"),
      m("MS Office", 60, "Word documents", "Excel sheets and formulas", "PowerPoint presentations"),
      m("Tally basics", 40, "Company creation", "Ledgers and vouchers", "Basic reports"),
      m("DTP basics", 30, "Page layout", "Image editing basics"),
      m("Web basics", 30, "HTML structure", "CSS styling", "Publishing a page"),
    ],
  },
  {
    slug: "pgdca",
    title: "PGDCA — Post Graduate Diploma in Computer Applications",
    track: "foundations",
    summary: "A post-graduate level diploma for graduates who want a thorough grounding in computing.",
    duration: "1 year",
    totalHours: 360,
    level: "Intermediate",
    outcomes: [
      "Manage databases and write SQL queries",
      "Build desktop applications in Java",
      "Handle accounts in Tally with GST",
    ],
    modules: [
      m("Advanced MS Office", 40, "Advanced Excel formulas", "Mail merge", "Macros"),
      m("Database management", 60, "Relational concepts", "SQL queries", "MySQL"),
      m("Programming in Java", 80, "OOP concepts", "Classes and objects", "File handling"),
      m("Tally with GST", 60, "GST configuration", "Purchase and sales", "Returns"),
      m("Web development", 60, "HTML, CSS, JavaScript", "Responsive design"),
      m("Project", 60, "Full project from requirements to delivery"),
    ],
  },
  {
    slug: "ms-office",
    title: "MS Office",
    track: "office",
    summary: "Word, Excel and PowerPoint — the three tools every office job requires.",
    duration: "2 months",
    totalHours: 60,
    level: "Beginner",
    outcomes: [
      "Write and format professional documents in Word",
      "Build spreadsheets with formulas and charts in Excel",
      "Design and deliver presentations in PowerPoint",
    ],
    modules: [
      m("Word", 20, "Formatting", "Tables", "Mail merge", "Templates"),
      m("Excel", 25, "Formulas and functions", "Charts", "Pivot tables", "Data validation"),
      m("PowerPoint", 15, "Slide design", "Animations", "Presenting"),
    ],
  },
  {
    slug: "tally-gst",
    title: "Tally with GST",
    track: "office",
    summary: "The accounts package used by most Indian businesses, with full GST compliance.",
    duration: "3 months",
    totalHours: 90,
    level: "Beginner",
    outcomes: [
      "Create and manage a company in Tally",
      "Record purchases, sales and payments with GST",
      "Generate GST returns and financial reports",
    ],
    modules: [
      m("Tally basics", 20, "Company creation", "Ledgers and groups", "Voucher types"),
      m("Inventory", 20, "Stock items", "Godowns", "Purchase and sales orders"),
      m("GST", 30, "GST configuration", "CGST, SGST, IGST", "GST returns"),
      m("Reports", 20, "Balance sheet", "P&L", "Trial balance", "Day book"),
    ],
  },
  {
    slug: "advance-excel",
    title: "Advance Excel",
    track: "office",
    summary: "Formulas, pivot tables, charts and automation for data-heavy roles.",
    duration: "2 months",
    totalHours: 60,
    level: "Intermediate",
    outcomes: [
      "Write complex formulas including VLOOKUP and IF nesting",
      "Summarise large datasets with pivot tables",
      "Automate repetitive tasks with basic macros",
    ],
    modules: [
      m("Advanced formulas", 20, "VLOOKUP, HLOOKUP, INDEX-MATCH", "Nested IF", "Array formulas"),
      m("Data analysis", 20, "Pivot tables and charts", "Slicers", "Power Query basics"),
      m("Automation", 20, "Macros", "VBA basics", "Form controls"),
    ],
  },
  {
    slug: "sap-fico",
    title: "SAP FICO",
    track: "office",
    summary: "SAP Financial Accounting and Controlling — the ERP module most in demand for accounts roles.",
    duration: "3 months",
    totalHours: 90,
    level: "Intermediate",
    outcomes: [
      "Navigate the SAP GUI and post basic FI documents",
      "Manage accounts payable and receivable",
      "Run standard financial reports",
    ],
    modules: [
      m("SAP overview", 10, "ERP concepts", "SAP navigation", "Company code"),
      m("General ledger", 25, "Chart of accounts", "Journal entries", "Period close"),
      m("Accounts payable", 20, "Vendor master", "Invoice posting", "Payment runs"),
      m("Accounts receivable", 20, "Customer master", "Customer invoices", "Collections"),
      m("Controlling basics", 15, "Cost centres", "Internal orders", "CO reports"),
    ],
  },
  {
    slug: "power-bi",
    title: "Power BI",
    track: "office",
    summary: "Microsoft's business intelligence tool for interactive dashboards and data stories.",
    duration: "2 months",
    totalHours: 50,
    level: "Intermediate",
    outcomes: [
      "Connect Power BI to Excel and database sources",
      "Build interactive dashboards",
      "Write basic DAX measures",
    ],
    modules: [
      m("Getting data", 15, "Connecting sources", "Power Query transformations"),
      m("Data modelling", 15, "Relationships", "DAX basics", "Calculated columns"),
      m("Visualisations", 20, "Charts and maps", "Slicers", "Publishing reports"),
    ],
  },
  {
    slug: "python",
    title: "Python",
    track: "programming",
    summary: "The most popular first programming language — clean syntax, huge job market.",
    duration: "3 months",
    totalHours: 90,
    level: "Beginner",
    outcomes: [
      "Write Python programs that solve real problems",
      "Work with files, APIs and databases",
      "Build a small project end to end",
    ],
    modules: [
      m("Basics", 20, "Variables and types", "Control flow", "Functions"),
      m("Data structures", 20, "Lists, tuples, dicts, sets", "Comprehensions"),
      m("Files and modules", 20, "File I/O", "Standard library", "pip packages"),
      m("OOP", 15, "Classes", "Inheritance", "Exceptions"),
      m("Project", 15, "Build a small real-world project"),
    ],
  },
  {
    slug: "java",
    title: "Java",
    track: "programming",
    summary: "Object-oriented programming with the language behind Android and enterprise software.",
    duration: "4 months",
    totalHours: 120,
    level: "Beginner",
    outcomes: [
      "Write object-oriented Java programs",
      "Handle files and exceptions",
      "Build a console application project",
    ],
    modules: [
      m("Java basics", 25, "Syntax", "Data types", "Control flow"),
      m("OOP", 35, "Classes and objects", "Inheritance", "Polymorphism", "Interfaces"),
      m("Collections and generics", 20, "ArrayList, HashMap", "Iterators"),
      m("File handling and exceptions", 20, "Try-catch", "File I/O", "Streams"),
      m("Project", 20, "Console application project"),
    ],
  },
  {
    slug: "c-cpp",
    title: "C and C++",
    track: "programming",
    summary: "The foundation languages — essential for understanding how computers really work.",
    duration: "3 months",
    totalHours: 90,
    level: "Beginner",
    outcomes: [
      "Write C programs using pointers and memory management",
      "Apply OOP concepts in C++",
      "Understand how programs interact with hardware",
    ],
    modules: [
      m("C basics", 30, "Variables", "Pointers", "Arrays", "Functions"),
      m("C advanced", 20, "Structures", "File handling", "Dynamic memory"),
      m("C++ OOP", 30, "Classes", "Inheritance", "Templates"),
      m("Project", 10, "Small project in C++"),
    ],
  },
  {
    slug: "html",
    title: "HTML, CSS and JavaScript",
    track: "programming",
    summary: "Build websites from scratch — the three languages every web page is made of.",
    duration: "2 months",
    totalHours: 60,
    level: "Beginner",
    outcomes: [
      "Build a multi-page website with HTML and CSS",
      "Make pages interactive with JavaScript",
      "Publish a site online",
    ],
    modules: [
      m("HTML", 15, "Structure", "Forms", "Semantic elements"),
      m("CSS", 20, "Selectors", "Flexbox", "Grid", "Responsive design"),
      m("JavaScript", 25, "DOM manipulation", "Events", "Fetch API"),
    ],
  },
  {
    slug: "photoshop",
    title: "Photoshop",
    track: "design",
    summary: "Photo editing and graphic design with the industry-standard tool.",
    duration: "2 months",
    totalHours: 50,
    level: "Beginner",
    outcomes: [
      "Edit and retouch photographs professionally",
      "Design posters, banners and social media graphics",
      "Export files for print and web",
    ],
    modules: [
      m("Interface and tools", 10, "Layers", "Selection tools", "Brushes"),
      m("Photo editing", 20, "Retouching", "Colour correction", "Filters"),
      m("Graphic design", 20, "Posters", "Banners", "Text effects"),
    ],
  },
  {
    slug: "coreldraw",
    title: "CorelDRAW",
    track: "design",
    summary: "Vector graphics for logos, flex boards, visiting cards and print layouts.",
    duration: "2 months",
    totalHours: 50,
    level: "Beginner",
    outcomes: [
      "Create logos and vector illustrations",
      "Design visiting cards and flex boards",
      "Prepare files for print",
    ],
    modules: [
      m("Vector basics", 15, "Shapes", "Bezier tool", "Colour fills"),
      m("Text and typography", 15, "Artistic text", "Paragraph text", "Font pairing"),
      m("Print design", 20, "Visiting cards", "Flex boards", "Brochures"),
    ],
  },
  {
    slug: "illustrator",
    title: "Adobe Illustrator",
    track: "design",
    summary: "Professional vector design for logos, icons and scalable graphics.",
    duration: "2 months",
    totalHours: 50,
    level: "Intermediate",
    outcomes: [
      "Create scalable vector artwork",
      "Design logos and brand assets",
      "Prepare artwork for print and digital",
    ],
    modules: [
      m("Illustrator basics", 15, "Artboards", "Pen tool", "Pathfinder"),
      m("Logo design", 20, "Brand identity", "Icon design", "Colour systems"),
      m("Export and production", 15, "Print-ready files", "SVG for web"),
    ],
  },
  {
    slug: "autocad",
    title: "AutoCAD",
    track: "design",
    summary: "2D and 3D technical drawing for architecture, engineering and interior design.",
    duration: "3 months",
    totalHours: 90,
    level: "Beginner",
    outcomes: [
      "Draw accurate 2D floor plans and elevations",
      "Apply dimensions and annotations",
      "Create basic 3D models",
    ],
    modules: [
      m("2D drawing", 40, "Lines, arcs, circles", "Layers", "Dimensions"),
      m("Editing and annotation", 25, "Trim, extend, offset", "Text and hatching"),
      m("3D basics", 25, "Extrude", "3D solids", "Rendering"),
    ],
  },
  {
    slug: "spoken-english",
    title: "Spoken English",
    track: "language",
    summary: "Build confidence speaking English in interviews, at work and in daily life.",
    duration: "3 months",
    totalHours: 60,
    level: "Beginner",
    outcomes: [
      "Speak English confidently in everyday situations",
      "Perform well in job interviews",
      "Write clear professional emails",
    ],
    modules: [
      m("Foundations", 15, "Pronunciation", "Basic grammar", "Common phrases"),
      m("Conversation", 20, "Daily situations", "Telephone calls", "Group discussion"),
      m("Professional English", 15, "Interviews", "Presentations", "Email writing"),
      m("Practice sessions", 10, "Role plays", "Mock interviews"),
    ],
  },
];

export const courseBySlug = (slug: string) => COURSES.find((c) => c.slug === slug);

export const trackTitle = (id: TrackId) => TRACKS.find((t) => t.id === id)?.title ?? id;
