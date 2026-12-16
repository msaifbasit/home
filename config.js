/* ============================================================
   ✏️  EDIT THIS FILE TO CUSTOMIZE YOUR ENTIRE PORTFOLIO
   ------------------------------------------------------------
   Every piece of text, link, skill and project on the website
   lives here. Change a value, save, push — done. No other file
   needs to be touched.
   ============================================================ */

const CONFIG = {

  /* ---------- Identity ---------- */
  identity: {
    firstName: "Muhammad",
    middleName: "Saif",
    lastName: "Basit",
    shortName: "Saif Basit",          // used in navbar / footer
    location: "Jeddah, Saudi Arabia",
    // Roles cycled by the typing animation in the hero section
    roles: [
      "AI Engineer",
      "Data Scientist",
      "Machine Learning Engineer",
      "AWS Certified",
      "IEEE Published Researcher",
      "NLP & Computer Vision Practitioner",
    ],
    tagline: "Passionate about changing the world with technology.",
    // Bump the ?v= number whenever you replace the photo file so
    // visitors' browsers fetch the new one instead of a cached copy
    photo: "assets/profile.png?v=2",
  },

  /* ---------- Resume ----------
     resumeUrl: the live document. Keep editing it as usual; it must
       stay shared as "Anyone with the link → Viewer".
     resumePdf: every day the deploy turns that document into a PDF at
       this path (scripts/fetch-resume.mjs). The Resume buttons then
       offer View PDF / Download PDF / Live document. Set to "" to
       link straight to the live document instead.
     Set resumeUrl to "" to hide the resume buttons altogether.   */
  resumeUrl:
    "https://docs.google.com/document/d/1E4XQMZPFP5xhXg-Ajty2ks-39G84mv4m/edit?usp=sharing&ouid=103313520272293022509&rtpof=true&sd=true",
  resumePdf: "resume.pdf",
  // Text at the top of the chooser that opens when someone clicks Resume
  resumeChooser: {
    heading: "Want to hire or work with Saif? 🤝",
    subline: "Here's everything in one page.",
  },

  /* ---------- About ---------- */
  about: {
    heading: "About Me",
    // Each string renders as its own paragraph
    paragraphs: [
      "Hello world! This is Muhammad Saif Basit, a Computer Science graduate, an AWS Certified AI Practitioner and a data geek. I'm all about the tech world, with a passion for AI/ML, Data Science, Computer Vision and Natural Language Processing.",
      "At heart, I'm a researcher. As a first author of a publication in IEEE, the world's largest technical organization, I've experienced the full research cycle: framing the problem, digging through literature, experimenting rigorously and defending the results. That research-oriented mindset shapes how I work: I don't just apply models, I question them, benchmark them and push into the why behind every result.",
      "I'm the kind of person who can't resist the allure of the latest tech trends - always reading, always experimenting with what's next in AI.",
    ],
    // Quick facts shown as animated stat cards
    stats: [
      { value: "IEEE",  label: "First-Author Publication" },
      { value: "AWS",   label: "Certified AI Practitioner" },
      { value: "10+",   label: "AI / ML Projects" },
      { value: "MS",    label: "Applied AI (in progress)" },
    ],
  },

  /* ---------- Content creator (sub-section at the end of About) ----------
     The videos are picked automatically: the GitHub Pages deploy runs
     scripts/fetch-youtube.mjs every day and writes assets/youtube.json.
     They show as a stack of cards: youtube.latest newest uploads plus
     youtube.mostViewed all-time most-viewed. Nothing to update here when
     you post something new.

     Wrap words in [[double brackets]] to give them the amber highlight.
     channelId is optional (the deploy resolves it from the handle); set
     it only if you want the in-browser fallback to work before the first
     deploy. fallbackVideoId is shown if the automatic pick isn't there. */
  creator: {
    enabled: true,
    eyebrow: "// also on camera",
    title: "AI, data & tech news, explained in [[under 60 seconds]].",
    paragraphs: [
      "Off the clock, I make content as **Saif Made Simple**. I like sharing what I know, so I turn the noise of the AI world into quick, clear shorts: what just launched, what it actually means and why it matters, all explained in [[under 60 seconds]].",
      "The goal is simple: keep you updated, spread education and make tech feel a little less intimidating, with PC life hacks, tips and tricks along the way.",
    ],
    topics: ["AI", "Data", "Tech News", "Education", "PC Life Hacks", "Tips & Tricks"],
    youtube: {
      handle: "SaifMadeSimple",
      latest: 2,                // newest uploads in the stack
      mostViewed: 1,            // + most-viewed uploads not already in it
      channelId: "",
      fallbackVideoId: "",
    },
    subscribeLabel: "Drop a Subscribe",
    // Icon links shown beside the Subscribe button (keys from `socials`)
    platforms: ["facebook", "instagram", "twitter"],
  },

  /* ---------- Skills ----------
     Technical skills are grouped into cards. Add / remove a group or
     an item and the layout reflows automatically.
     Icons: brain, robot, code, chart, layers, dashboard, cloud       */
  skills: {
    heading: "Skills",
    technical: [
      {
        group: "Machine Learning & AI",
        icon: "brain",
        items: ["Machine Learning", "Deep Learning", "Computer Vision",
          "Natural Language Processing (NLP)", "Large Language Models (LLMs)",
          "Local LLMs", "Transformers", "Predictive Modeling", "Feature Engineering"],
      },
      {
        group: "Agentic AI & Automation",
        icon: "robot",
        items: ["Agentic Workflows", "AI Agents", "Prompt Engineering", "Ollama",
          "Cron Job Scheduling", "Background Workers", "Workflow Automation"],
      },
      {
        group: "Programming & Databases",
        icon: "code",
        items: ["Python", "SQL", "MySQL", "PostgreSQL", "MongoDB", "JavaScript", "C++", "DAX"],
      },
      {
        group: "Data Science & Analytics",
        icon: "chart",
        items: ["Exploratory Data Analysis (EDA)", "Data Cleaning & Transformation",
          "Statistical Analysis", "ETL Pipelines", "A/B Testing"],
      },
      {
        group: "ML Frameworks & Libraries",
        icon: "layers",
        items: ["TensorFlow", "Keras", "Scikit-learn", "PyTorch", "NumPy", "Pandas",
          "NLTK", "OpenCV", "Matplotlib", "Seaborn"],
      },
      {
        group: "BI & Visualization",
        icon: "dashboard",
        items: ["Power BI", "Tableau", "Looker Studio", "Excel", "KPI Dashboards"],
      },
      {
        group: "APIs, MLOps & Cloud",
        icon: "cloud",
        items: ["Tavily API", "Telegram Bot API", "REST APIs", "FastAPI", "AWS", "Azure",
          "GCP", "Docker", "Git & GitHub", "CI/CD Pipelines", "Model Deployment"],
      },
    ],
    softHeading: "Professional Skills",
    soft: [
      "Adaptability", "Creativity", "Positivity", "Problem Solving",
      "Collaboration", "Team Player", "Goal-Oriented", "Empathy",
    ],
  },

  /* ---------- Projects ----------
     date:  YYYY-MM — newest projects are sorted to the top
            automatically, so just add new ones anywhere in the list
     tags:  small tech chips on the card
     link:  where the card points (GitHub, demo, …)                  */
  projects: {
    heading: "Projects",
    // Sends "View All Projects" below the carousel — defaults to the
    // GitHub profile's repositories tab if left blank.
    viewAllUrl: "https://github.com/msaifbasit?tab=repositories",
    items: [
      {
        title: "This 3D Portfolio",
        date: "2026-07",
        description:
          "The site you're looking at - an interactive single-page portfolio with a custom WebGL neural-particle scene. Fully config-driven.",
        tags: ["WebGL", "JavaScript", "GitHub Pages"],
        link: "https://github.com/msaifbasit/portfolio",
        icon: "cube",
      },
      {
        title: "Chatbot with DialoGPT",
        date: "2023-09",
        description:
          "Conversational AI chatbot built on Microsoft's DialoGPT, served through both Gradio and Flask web interfaces.",
        tags: ["NLP", "Transformers", "Flask", "Gradio"],
        link: "https://github.com/msaifbasit/Chatbot_DialoGPT",
        icon: "chat",
      },
      {
        title: "Chicken Disease Classification",
        date: "2023-09",
        description:
          "End-to-end deep-learning website that classifies chicken diseases from fecal images using convolutional neural networks.",
        tags: ["CNN", "Computer Vision", "Deep Learning"],
        link: "https://github.com/msaifbasit/Chicken-Disease-Classification",
        icon: "vision",
      },
      {
        title: "Potato Disease Classification",
        date: "2023-03",
        description:
          "Deep-learning pipeline that detects early and late blight in potato plants from leaf images to help farmers act fast.",
        tags: ["TensorFlow", "CNN", "Image Classification"],
        link: "https://github.com/msaifbasit/Potato-Disease-Classification-Deep-Learning",
        icon: "leaf",
      },
      {
        title: "Drowsiness Detection",
        date: "2023-01",
        description:
          "Real-time driver-drowsiness detection system using computer vision and deep learning to reduce road accidents.",
        tags: ["OpenCV", "Deep Learning", "Real-Time"],
        link: "https://github.com/msaifbasit/Drowsiness-Detection-Deep-Learning",
        icon: "eye",
      },
      {
        title: "Movies Recommender System",
        date: "2023-01",
        description:
          "Content-based movie recommendation engine that suggests similar titles using NLP feature vectors and cosine similarity.",
        tags: ["Recommender", "NLP", "scikit-learn"],
        link: "https://github.com/msaifbasit/Movies-Recommender-System",
        icon: "film",
      },
    ],
  },

  /* ---------- Publications ----------
     featured: true pins the entry to the top of the list
     icon: journal (peer-reviewed) or article (blog / magazine)      */
  publications: {
    heading: "Publications",
    items: [
      {
        featured: true,
        icon: "journal",
        title:
          "Driver Drowsiness Detection with Region-of-Interest Selection Based Spatio-Temporal Deep Convolutional-LSTM",
        venue:
          "IEEE - 16th International Conference on Open Source Systems and Technologies (ICOSST), Lahore, Pakistan, 2022",
        meta: "DOI: 10.1109/ICOSST57195.2022.10016825",
        description:
          "First-authored IEEE study proposing an automatic region-of-interest selection based stacked ConvLSTM network for real-time, in-vehicle driver drowsiness detection and alerting.",
        tags: ["IEEE", "Deep Learning", "ConvLSTM", "Computer Vision"],
        link: "https://ieeexplore.ieee.org/document/10016825",
        linkLabel: "View Paper",
      },
      {
        icon: "article",
        title: "The Future of Data Analysts: What Can We Expect in 2030?",
        venue: "Medium",
        description:
          "Breaks down what a Data Analyst actually does beyond charts in Excel, then looks ahead to AI, advanced visualization, data ethics and cross-team collaboration, with real examples like Netflix's data-driven strategy.",
        tags: ["Data Analytics", "AI", "Career"],
        link: "https://medium.com/@SaifWritesData/the-future-of-data-analysts-what-can-we-expect-in-2030-8648acf702c6",
        linkLabel: "Read Article",
      },
      {
        icon: "article",
        title: "What is Data? Why is “Data, Data” everywhere?",
        venue: "Medium",
        description:
          "Why “data” became the buzzword of the century - a ride through the world of digital breadcrumbs and the personalized experiences they power.",
        tags: ["Data", "Explainer"],
        link: "https://medium.com/@SaifWritesData/what-is-data-why-is-data-data-everywhere-0690beed2736",
        linkLabel: "Read Article",
      },
    ],
  },

  /* ---------- Certifications ----------
     Listed in the order given here. Add: name, issuer, year (optional)
     and an optional link to the credential.
     featured: true pins the entry to the top of the grid, so it stays
     first no matter how many certifications are added below it.      */
  certifications: {
    heading: "Certifications",
    items: [
      {
        featured: true,
        name: "AWS Certified AI Practitioner",
        issuer: "Amazon Web Services (AWS)",
        year: "2026",
        link: "assets/AWS-Certified-AI-Practitioner.pdf",
      },
      {
        name: "Supervised Machine Learning: Regression and Classification",
        issuer: "DeepLearning.AI",
      },
      {
        name: "Model Context Protocol (MCP) Mastery",
        issuer: "Fractal Analytics",
      },
      {
        name: "Data Science Virtual Experience Programme",
        issuer: "British Airways",
      },
      {
        name: "Cybersecurity and The Internet of Things",
        issuer: "Kennesaw State University",
      },
      {
        name: "Databases and SQL for Data Science with Python",
        issuer: "IBM",
      },
      {
        name: "Responsive Website Basics: Code with HTML, CSS, and JavaScript",
        issuer: "University of London",
      },
    ],
  },

  /* ---------- Chatbot ----------
     The assistant answers from everything else in this file, so it stays
     correct as long as this file is. Two things to know:

     experience / education — the site doesn't show these anywhere, so the
       bot can't know them. Fill them in and it will answer questions about
       your work history; leave them empty and it honestly says it doesn't
       have them and points at the resume instead of inventing anything.

     apiUrl — leave "" and the built-in engine answers instantly with no
       key and no backend. Point it at your own proxy (see
       worker/chat-worker.js) to use a real LLM. Never put an API key in
       this file: it is public.                                        */
  chat: {
    enabled: true,
    greeting:
      "Hi! I'm Saif's assistant. Ask me about his skills, projects, publications or certifications - anything professional. I'll politely dodge the rest.",
    suggestions: [
      "What are his strongest skills?",
      "Tell me about the IEEE paper",
      "Is he AWS certified?",
      "How do I contact him?",
      "Does he make content?",
    ],
    apiUrl: "",                        // e.g. "https://msb-chat.<you>.workers.dev"
    model: "llama-3.3-70b-versatile",  // only used when apiUrl is set

    // One-line positioning statement, used when someone asks what he does
    summary:
      "AWS Certified Data Scientist and AI/ML Engineer with 5+ years of experience across computer vision, NLP, deep learning and business analytics, and a first-author IEEE publication.",

    // { role, org, period, summary }
    experience: [
      {
        role: "Data Scientist",
        org: "Sealand Foodstuff Trading Co., Jeddah",
        period: "Nov 2023 - Present",
        summary:
          "Builds real-time Power BI dashboards and commercial KPI reporting from ERP data, automates cleaning and transformation in Python and DAX, and applies AI methods to internal systems that raise operational efficiency.",
      },
      {
        role: "AI Engineer",
        org: "Shah Nosh, Lahore",
        period: "Jan 2021 - Oct 2023",
        summary:
          "Built a customer-traffic forecasting model that improved staff scheduling and cut food waste, ran NLP sentiment analysis on customer feedback, and shipped a live Looker Studio sales dashboard. His EDA work contributed to a 12% sales increase at peak hours, and he was named Innovator of the Month.",
      },
      {
        role: "Full-Stack Web Developer",
        org: "Freelance, Remote",
        period: "Jan 2021 - Nov 2023",
        summary:
          "Built React front-ends with Python (Django, Flask, FastAPI) and Node.js back-ends, integrated LLMs and Transformers into production applications, and deployed across AWS, Azure and GCP with Git and CI/CD.",
      },
    ],

    // { degree, org, period } — most recent first
    education: [
      {
        degree: "Master's in Applied Artificial Intelligence",
        org: "Eastern University, United States",
        period: "in progress",
      },
      {
        degree: "Bachelor of Science in Computer Science",
        org: "University of Management and Technology, Pakistan",
        period: "",
      },
    ],

    // Anything else worth answering that isn't elsewhere in this file
    facts: [
      "He is currently a Data Scientist at Sealand Foodstuff Trading Co. in Jeddah, Saudi Arabia.",
      "He is currently pursuing a Master's in Applied Artificial Intelligence at Eastern University in the United States, alongside his full-time role.",
      "He has 5+ years of experience across computer vision, NLP, deep learning and business analytics.",
      "He is a first author on an IEEE publication, presented at ICOSST 2022 in Lahore.",
      "He is an AWS Certified AI Practitioner, certified in 2026.",
      "His degree coursework covered Artificial Intelligence, Machine Learning, Computer Vision, Data Mining, Web Technologies, Software Engineering, Data Structures & Algorithms, Linear Algebra and Probability & Statistics.",
      "He builds BI and KPI dashboards in Power BI, Tableau and Looker Studio, and works in SQL, DAX and Excel alongside Python.",
      "He has built agentic AI systems, including a self-hosted 24/7 Telegram bot that discovers and analyses AI tools using Ollama and the Tavily API, with no paid LLM API dependency.",
      "He writes about data and AI on Medium.",
      "He is also a content creator: as Saif Made Simple he makes short videos on AI, data, tech news, education, PC life hacks, and tips and tricks, each explained in under 60 seconds.",
      "He makes content because he likes sharing his knowledge, keeping people updated on what is happening in the AI world and spreading education.",
    ],
  },

  /* ---------- Contact ---------- */
  contact: {
    heading: "Get In Touch",
    blurb:
      "Whether you have an idea to discuss, a role to fill, or just want to talk AI, my inbox is always open.",
    email: "msaifbasit@gmail.com",
  },

  /* ---------- Social links ----------
     Supported icons: github, linkedin, scholar, medium, twitter,
     facebook, instagram, youtube, email (twitter = X). Remove a line to hide it. */
  socials: [
    { icon: "github",    url: "https://github.com/msaifbasit" },
    { icon: "linkedin",  url: "https://www.linkedin.com/in/muhammad-saif-basit/" },
    { icon: "scholar",   url: "https://scholar.google.com/citations?user=Mh0PcvEAAAAJ&hl=en&authuser=1" },
    { icon: "youtube",   url: "https://www.youtube.com/@SaifMadeSimple" },
    { icon: "facebook",  url: "https://www.facebook.com/saifmadesimple" },
    { icon: "instagram", url: "https://www.instagram.com/saifmadesimple/" },
    { icon: "twitter",   url: "https://x.com/saifmadesimple" },   // X
  ],

  /* ---------- Theme ----------
     Tweak the site's accent colours (any CSS colour works).     */
  theme: {
    accent:  "#f2b544",   // amber    - the only hue on the page
    accent2: "#f6f5f2",   // off-white - a neutral, not a second colour
  },

  /* ---------- 3D background ---------- */
  scene: {
    enabled: true,        // set false to disable the 3D canvas entirely
    particleCount: 130,   // desktop particle count (mobile auto-reduces)
    linkDistance: 2.6,    // max distance at which particles connect
    // Brightness of the spotlight that follows the mouse on desktop.
    // 0 turns it off, 1 is the default, 1.5+ is dramatic.
    mouseGlow: 1,
  },
};

export default CONFIG;
