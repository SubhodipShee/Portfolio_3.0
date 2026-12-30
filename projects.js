/*
  ALL YOUR PROJECTS LIVE IN THIS FILE.

  TO ADD A PROJECT
  1. Put its screenshot in the "images" folder.
  2. Copy one block below, from { to }, and paste it where you want it to appear.
  3. Change the text. Keep the quotes "..." and the comma at the end of each line.

  WHAT EACH LINE MEANS
  id         short name for the page link, no spaces. Must be different for every project.
  name       project name
  featured   true = large row at the top, false = small card under "More projects"
  headline   one line that says what the project does
  summary    two or three sentences
  image      path of the screenshot
  tech       list of technologies
  demo       live link     (use "" if you don't have one)
  demoNote   small note about the demo (use "" for nothing)
  github     code link     (use "" if you don't have one)
  caseStudy  the detailed page (use null if you don't want one)
*/

const projects = [
  {
    id: "safe-ai-gateway",
    name: "Safe AI Data Gateway",
    featured: true,
    headline: "Use ChatGPT, Claude and Gemini without leaking private data",
    summary: "Replaces Aadhaar and PAN numbers, API keys, names and other private details with tags before a message reaches the AI, then puts the real values back in the reply. Works through a Chrome extension or an API.",
    image: "images/safe-ai-gateway.jpg",
    tech: ["Node.js", "Express", "MongoDB", "Transformers.js", "Chrome extension"],
    demo: "https://safe-ai-gateway.onrender.com",
    demoNote: "Please use fake data only. The demo runs on a free server, so the first load can take up to a minute.",
    github: "https://github.com/SubhodipShee/safe-ai-data-gateway",
    caseStudy: {
      problem: "People paste customer details, API keys and company code into AI chatbots every day, and can't take them back. Banning AI costs productivity. This gateway lets people keep using it while only masked text leaves.",
      steps: [
        "The Chrome extension or an app sends the message to the gateway first.",
        "Pattern checks and checksums find IDs, keys and contact details. A BERT model running inside the gateway finds people's names.",
        "Each private value is replaced with a tag such as [[PAN_1]] and stored encrypted.",
        "The AI answers using the tags, and the real values are put back on the user's screen."
      ],
      decisions: [
        { title: "Names are found locally", text: "The name model runs inside the gateway, so names are never sent to another AI just to be detected." },
        { title: "Disguised data is still caught", text: "Text is cleaned before checking, so Hindi digits, hidden characters and look-alike letters don't get past the checks." },
        { title: "If in doubt, don't send", text: "If the gateway is offline or the text can't be safely replaced, the extension stops the message." },
        { title: "Stored values are encrypted", text: "Values use AES-256-GCM with a separate key for each session, and are deleted after 24 hours." },
        { title: "Tested against tricks", text: "More than 250 automated tests cover detection, bypass attempts, encryption and the extension." }
      ]
    }
  },

  {
    id: "interviewtrained",
    name: "InterviewTrained AI",
    featured: true,
    headline: "Turns a job description and a resume into a personal interview plan",
    summary: "Get a match score, likely questions with model answers, your skill gaps and a 7-day plan. Then practise out loud and download a resume tailored to the job.",
    image: "images/interviewtrained.jpg",
    tech: ["React", "Node.js", "Express", "MongoDB", "Google Gemini"],
    demo: "https://interviewtrained.netlify.app/",
    demoNote: "",
    github: "https://github.com/SubhodipShee/Gen-Ai",
    caseStudy: {
      problem: "Most interview advice is generic. InterviewTrained compares one resume with one job, then shows what to study and which questions to expect.",
      steps: [
        "The user pastes a job description and adds a PDF resume or a short self-description.",
        "The Express API extracts the resume text and sends a structured prompt to Gemini.",
        "The answer is checked, saved in MongoDB and shown as an interview plan.",
        "Missed questions come back the next day. Known ones return after 3 days, then 7."
      ],
      decisions: [
        { title: "AI output is never trusted blindly", text: "A JSON schema tells Gemini what shape to return, and Zod checks the result before anything is saved." },
        { title: "A daily limit protects the AI quota", text: "Every Gemini call is counted in MongoDB. When the limit is reached, users see a clear message." },
        { title: "Tested on every push", text: "42 backend tests and 13 browser tests run in GitHub Actions, using a fake AI and a temporary database." },
        { title: "PDFs are generated safely", text: "Resumes and cheat sheets are rendered with JavaScript turned off, and cheat sheet text is escaped first." }
      ]
    }
  },

  {
    id: "finospark",
    name: "FinoSpark AI",
    featured: true,
    headline: "A personal finance dashboard that reads your receipts and answers money questions",
    summary: "Track income and spending, upload a receipt to turn it into data, and ask an AI advisor about your finances. It placed in the top 10% of projects at Mumbai Hacks 2025.",
    image: "images/finospark.jpg",
    tech: ["Next.js", "TypeScript", "FastAPI", "Google Gemini", "SQLite"],
    demo: "https://finospark-finance.onrender.com",
    demoNote: "The demo runs on a free server, so the first load can take up to a minute.",
    github: "https://github.com/SubhodipShee/FinoSparkAi",
    caseStudy: {
      problem: "Tracking spending by hand is slow, and a list of transactions doesn't tell you what to do next. FinoSpark puts the numbers, the receipts and the advice in one place.",
      steps: [
        "The Next.js dashboard sends every request to its own API routes.",
        "Accounts, sessions and transactions are stored in SQLite.",
        "Questions go to Google Gemini together with the user's financial profile.",
        "Receipt images go to a separate FastAPI service, where Gemini reads them and returns structured data."
      ],
      decisions: [
        { title: "Receipts have a backup reader", text: "If Gemini fails or runs out of quota, the service reads the image with Tesseract OCR and builds the receipt from that text." },
        { title: "Advice still works without AI", text: "If the Gemini call fails, the API returns advice calculated from the user's own balance and savings goal, not an error." },
        { title: "Receipt reading is its own service", text: "Image work runs in Python, where the OCR tools are, and the dashboard stays in TypeScript." }
      ]
    }
  },

  {
    id: "electroplaza",
    name: "Electroplaza",
    featured: false,
    headline: "An electronics store with online payments and an admin panel",
    summary: "Customers can search, review and buy products. Razorpay payments are verified on the server before an order is marked as paid.",
    image: "images/electroplaza.jpg",
    tech: ["React", "Node.js", "MongoDB", "Razorpay"],
    demo: "https://e-commerce-frontend-xgf2.onrender.com",
    demoNote: "",
    github: "https://github.com/SubhodipShee/e-commerce",
    caseStudy: null
  },

  {
    id: "cineva",
    name: "Cineva",
    featured: false,
    headline: "Movie recommendations based on what a film is made of",
    summary: "Compares genre, cast, director and keywords to find similar films. Final-year project, built in a team of five.",
    image: "images/cineva.jpg",
    tech: ["Python", "Flask", "scikit-learn", "React"],
    demo: "https://cinevamovies.netlify.app/",
    demoNote: "",
    github: "https://github.com/Git-Tuhin/FInal-Year-Project-Movie-Recommender-Website-",
    caseStudy: null
  },

  {
    id: "lenslumin",
    name: "LensLumin",
    featured: false,
    headline: "A simple image search",
    summary: "Search photos from Unsplash, load more results and open the original to download it.",
    image: "images/lenslumin.jpg",
    tech: ["JavaScript", "HTML", "CSS", "Unsplash API"],
    demo: "https://subhodipshee.github.io/ImageSearch/",
    demoNote: "",
    github: "https://github.com/SubhodipShee/ImageSearch",
    caseStudy: null
  }
];
