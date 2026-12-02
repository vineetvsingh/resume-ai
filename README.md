# ResumeAI

An AI-powered resume builder that generates, scores, and optimizes resumes for job applications.

Built as a final year B.Tech project at Shambhunath Institute of Engineering Technology, Prayagraj.

---

## Features

- **AI Resume Generation** — Generate professional resumes from basic input using the GPT-OSS 20B model via Groq
- **ATS Score Analysis** — Paste any job description and get a match score with found and missing keywords
- **Demo** — One click fills the form with a made-up person's details and writes their resume, so you can see the whole flow without typing
- **Multiple Qualifications** — Add every degree (for example a B.Tech, an M.Tech and a PhD); each appears in the Education section in the order you choose
- **Upload & Check a Resume** — Upload an existing resume (PDF, Word .docx or text) to see whether ATS software can read it, then score it against a job description or get a general review
- **AI Suggestions** — Get specific, actionable improvements for your resume based on target roles
- **Inline Editing** — Click any section of the generated resume to edit it directly
- **PDF Export** — Download your resume as a clean PDF file
- **Save & Manage Resumes** — Store multiple resume versions in MongoDB, load them anytime, update or duplicate as needed
- **Dark / Light Theme** — Toggle with a smooth circular reveal animation
- **Feedback System** — Built-in feedback form storing user feedback in the database
- **Mobile Responsive** — Works on phones and desktop

---

## Tech Stack

**Frontend**
- React 18 (Vite)
- Tailwind CSS
- Lucide React (icons)
- jsPDF (PDF generation)
- pdf.js and mammoth (reading uploaded PDF and Word resumes in the browser)

**Backend**
- Node.js
- Express
- Mongoose

**Database**
- MongoDB Atlas

**AI**
- Groq API (`openai/gpt-oss-20b`, low reasoning effort)

---

## Recent Updates

- **Try the demo.** The home page and dashboard have a Try the demo button that fills the Build form with a made-up PhD scholar's details and generates the resume. The Build form also has a Fill in demo details button that only fills the form. Both ask first if they would replace your own details.
- **Extra qualifications.** The Education section now takes any number of qualifications. Use Add another qualification, then reorder or remove them with the buttons on each one.
- **Show password.** The login and signup password field has an eye button to show or hide what you typed.
- **Example placeholders.** Form placeholders now come from a set of made-up people, picked at random each time, instead of fixed values.
- **Upload a resume to check it.** The ATS Score tab can now check a resume you already have, not just one built in the app. The file is read in the browser and never stored. It is checked straight away for readable text (scanned PDFs fail), email, phone, standard section headings, page count, and tables or images. Add a job description for a match score, or leave it empty for a general review of what works and what to fix.
- **Fixed resume generation 500 errors.** Groq removed `llama-3.1-8b-instant`, so every AI request failed. The backend now uses `openai/gpt-oss-20b`.
- **Fixed empty AI results.** The new model used almost its whole token budget on internal reasoning and returned no JSON. Build, ATS Score and Suggestions quietly fell back to empty results. `reasoning_effort` is now `"low"` and `max_tokens` is raised from 1000 to 1500.
- **Fixed PDF export clipping.** Long Projects and Experience sections no longer get cut off in the downloaded PDF.

---

## Folder Structure

```
resume-ai/
├── resume-builder/          Frontend (React + Vite)
│   ├── src/
│   │   ├── App.jsx          Main application
│   │   ├── resumeFile.js    Reads uploaded resumes and runs the readability checks
│   │   ├── components/
│   │   │   ├── ResumeForm.jsx
│   │   │   ├── ResumePreview.jsx
│   │   │   ├── ATSScorer.jsx
│   │   │   ├── Suggestions.jsx
│   │   │   └── Footer.jsx
│   │   └── index.css
│   └── package.json
│
└── resume-backend/          Backend (Node + Express)
    ├── server.js            Express server with all routes
    ├── .env                 Environment variables (not committed)
    └── package.json
```

---

## Getting Started

### Prerequisites

- Node.js v18 or higher
- A MongoDB Atlas account (free tier works)
- A Groq API key (free at console.groq.com)

### Backend Setup

1. Navigate to the backend folder:

```bash
cd resume-backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file with your credentials:

```
MONGODB_URI=your_mongodb_connection_string
GROQ_API_KEY=your_groq_api_key
PORT=5000
```

4. Start the backend:

```bash
node server.js
```

You should see "Server running on port 5000" and "MongoDB connected".

### Frontend Setup

1. Open a new terminal and navigate to the frontend folder:

```bash
cd resume-builder
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the localhost URL shown in your browser.

---

## API Endpoints

| Method | Endpoint            | Description                               |
| ------ | ------------------- | ----------------------------------------- |
| GET    | `/`                 | Health check                              |
| GET    | `/resumes`          | Fetch all saved resumes                   |
| POST   | `/resumes`          | Save a new resume                         |
| PUT    | `/resumes/:id`      | Update an existing resume                 |
| DELETE | `/resumes/:id`      | Delete a resume                           |
| POST   | `/api/generate`     | Proxy endpoint for Groq AI calls          |
| POST   | `/feedback`         | Submit feedback                           |

---

## How It Works

1. The user fills in basic details (name, skills, projects, experience) in the Build tab.
2. On clicking Generate, the frontend sends a structured prompt to the backend.
3. The backend forwards the prompt to Groq's API with the API key (never exposed to the browser).
4. Groq returns a structured JSON resume which gets rendered in the preview panel.
5. Users can paste a job description in the ATS Score tab to see how their resume matches. They can also upload an existing resume there: its text is extracted in the browser, checked for ATS readability, and sent for scoring.
6. The Suggestions tab provides AI-generated improvements for specific roles.
7. Resumes can be saved to MongoDB and loaded back into the editor anytime.

---

## Team

- **Swapnil Sahu**
- **Vineet Vikram Singh**
- **Virat Shukla**
- **Vishal Kashyap**

Shambhunath Institute of Engineering Technology, Prayagraj

---

## Contact

- Email — smashvineer@gmail.com
- GitHub — [vineetvsingh](https://github.com/vineetvsingh)
- LinkedIn — [vineetvsingh](https://www.linkedin.com/in/vineetvsingh)

---

## License

This project is built for academic purposes as part of a B.Tech final year submission.

**Live Demo:** [resume-ai-xi-fawn.vercel.app](https://resume-ai-xi-fawn.vercel.app)