// Made-up people for form placeholders and the demo. None of them is a real person.

// Placeholder sets: each form picks one at random, so the hints vary and never show anyone's own details
export const EXAMPLES = [
  {
    name: "Ananya Iyer", email: "ananya.iyer@example.com", phone: "+91 90000 12345",
    linkedin: "linkedin.com/in/ananya-iyer", github: "github.com/ananyaiyer", website: "ananyaiyer.dev",
    city: "Chennai", collegeLocation: "Chennai, Tamil Nadu", degree: "B.E. in Information Technology",
    eduDates: "Jun 2021 – May 2025", gradYear: "2025", cgpa: "8.7",
    coursework: "Computer Networks, Web Technologies, Software Engineering",
    skills: "Java, Spring Boot, PostgreSQL, Docker", role: "Backend Developer",
    certifications: "Oracle Certified Associate, Java SE 8 Programmer - Oracle",
    achievements: "CodeChef Starters: global rank 245"
  },
  {
    name: "Rohan Mehta", email: "rohan.mehta@example.com", phone: "+91 91111 23456",
    linkedin: "linkedin.com/in/rohan-mehta", github: "github.com/rohanmehta", website: "rohanmehta.dev",
    city: "Pune", collegeLocation: "Pune, Maharashtra", degree: "B.Tech in Computer Engineering",
    eduDates: "Aug 2020 – Jul 2024", gradYear: "2024", cgpa: "9.1",
    coursework: "Algorithms, Compiler Design, Distributed Systems",
    skills: "C++, Go, Redis, Kubernetes", role: "Software Development Engineer",
    certifications: "Google Cloud Associate Cloud Engineer - Google Cloud",
    achievements: "ICPC Asia Regional 2023: rank 58 of 400 teams"
  },
  {
    name: "Sneha Reddy", email: "sneha.reddy@example.com", phone: "+91 92222 34567",
    linkedin: "linkedin.com/in/sneha-reddy", github: "github.com/snehareddy", website: "snehareddy.dev",
    city: "Hyderabad", collegeLocation: "Hyderabad, Telangana", degree: "Master of Computer Applications (MCA)",
    eduDates: "Sep 2023 – Jun 2025", gradYear: "2025", cgpa: "82%",
    coursework: "Machine Learning, Cloud Computing, Data Mining",
    skills: "Python, Pandas, scikit-learn, SQL", role: "Data Analyst",
    certifications: "Microsoft Certified: Azure Data Fundamentals - Microsoft",
    achievements: "Kaggle Playground Series: top 8% of 2,100 teams"
  },
  {
    name: "Kabir Malhotra", email: "kabir.malhotra@example.com", phone: "+91 93333 45678",
    linkedin: "linkedin.com/in/kabir-malhotra", github: "github.com/kabirmalhotra", website: "kabirmalhotra.dev",
    city: "Chandigarh", collegeLocation: "Chandigarh", degree: "B.Sc. in Computer Science",
    eduDates: "Jul 2022 – Jun 2025", gradYear: "2025", cgpa: "76%",
    coursework: "Python Programming, DBMS, Discrete Mathematics",
    skills: "JavaScript, React, Tailwind CSS, Firebase", role: "Frontend Developer",
    certifications: "Meta Front-End Developer Certificate - Coursera",
    achievements: "Inter-college web design contest: 1st of 40 entries"
  },
  {
    name: "Meera Joshi", email: "meera.joshi@example.com", phone: "+91 94444 56789",
    linkedin: "linkedin.com/in/meera-joshi", github: "github.com/meerajoshi", website: "meerajoshi.dev",
    city: "Jaipur", collegeLocation: "Jaipur, Rajasthan", degree: "M.Tech in Artificial Intelligence",
    eduDates: "Aug 2023 – Jun 2025", gradYear: "2025", cgpa: "8.2",
    coursework: "Deep Learning, Natural Language Processing, Computer Vision",
    skills: "PyTorch, Python, Hugging Face, FastAPI", role: "Machine Learning Engineer",
    certifications: "TensorFlow Developer Certificate - Google",
    achievements: "National AI hackathon: semi-finalist of 900 teams"
  },
  {
    name: "Arjun Das", email: "arjun.das@example.com", phone: "+91 95555 67890",
    linkedin: "linkedin.com/in/arjun-das", github: "github.com/arjundas", website: "arjundas.dev",
    city: "Kolkata", collegeLocation: "Kolkata, West Bengal", degree: "B.Tech in Electronics and Computer Engineering",
    eduDates: "Aug 2021 – Jul 2025", gradYear: "2025", cgpa: "7.8",
    coursework: "Operating Systems, Object Oriented Programming, Computer Architecture",
    skills: "Kotlin, Android, Firebase, Git", role: "Android Developer",
    certifications: "Associate Android Developer - Google",
    achievements: "Google Solution Challenge 2024: top 100 globally"
  },
  {
    name: "Fatima Sheikh", email: "fatima.sheikh@example.com", phone: "+91 96666 78901",
    linkedin: "linkedin.com/in/fatima-sheikh", github: "github.com/fatimasheikh", website: "fatimasheikh.dev",
    city: "Bhopal", collegeLocation: "Bhopal, Madhya Pradesh", degree: "Bachelor of Computer Applications (BCA)",
    eduDates: "Jul 2022 – Jun 2025", gradYear: "2025", cgpa: "8.5",
    coursework: "Web Development, Data Structures, Computer Graphics",
    skills: "PHP, Laravel, MySQL, JavaScript", role: "Full Stack Developer",
    certifications: "AWS Certified Cloud Practitioner - Amazon Web Services",
    achievements: "College coding league: winner of 3 of 5 rounds"
  },
  {
    name: "Aditya Kulkarni", email: "aditya.kulkarni@example.com", phone: "+91 97777 89012",
    linkedin: "linkedin.com/in/aditya-kulkarni", github: "github.com/adityakulkarni", website: "adityakulkarni.dev",
    city: "Bengaluru", collegeLocation: "Bengaluru, Karnataka", degree: "Ph.D. in Computer Science",
    eduDates: "Jan 2023 – Present", gradYear: "2027", cgpa: "9.0",
    coursework: "Advanced Algorithms, Information Retrieval, Research Methods",
    skills: "TypeScript, Node.js, MongoDB, AWS", role: "Cloud Engineer",
    certifications: "HashiCorp Certified: Terraform Associate - HashiCorp",
    achievements: "LeetCode: 600+ problems solved, contest rating 1,850"
  }
]

// A random index into EXAMPLES; components keep it in state so the placeholders stay put while typing
export const randomExampleIndex = () => Math.floor(Math.random() * EXAMPLES.length)

// The example after `index` by `offset`, wrapping round, so a list of entries can show different hints
export const exampleAt = (index, offset = 0) => EXAMPLES[(index + offset) % EXAMPLES.length]

// The Build form filled in for the demo: a made-up PhD scholar with three qualifications,
// so every part of the form, including extra qualifications, has something in it.
export const DEMO_FORM = {
  name: "Kavya Menon",
  email: "kavya.menon@example.com",
  phone: "+91 98000 11223",
  linkedin: "linkedin.com/in/kavya-demo",
  github: "github.com/kavya-demo",
  website: "",
  college: "Greenfield Institute of Technology",
  collegeLocation: "Bengaluru, Karnataka",
  degree: "Ph.D. in Computer Science and Engineering",
  eduDates: "Jul 2023 – Present",
  cgpa: "9.2",
  coursework: "Advanced Machine Learning, Information Retrieval",
  moreEducation: [
    {
      college: "Riverside College of Engineering", collegeLocation: "Kochi, Kerala",
      degree: "M.Tech in Computer Science", eduDates: "Aug 2021 – Jun 2023", cgpa: "8.9",
      coursework: "Deep Learning, Natural Language Processing"
    },
    {
      college: "Lakeview Institute of Engineering", collegeLocation: "Thrissur, Kerala",
      degree: "B.Tech in Information Technology", eduDates: "Aug 2017 – Jun 2021", cgpa: "8.1",
      coursework: "Data Structures, Operating Systems, DBMS"
    }
  ],
  skills: "Python, PyTorch, Hugging Face Transformers, scikit-learn, FAISS, FastAPI, SQL, Docker, Git, LaTeX",
  projects: [
    "IndicSumm - a summariser for Malayalam news articles. Fine-tuned mT5 with PyTorch and Hugging Face Transformers on 40,000 articles and raised ROUGE-L from 31.2 to 38.6. github.com/kavya-demo/indicsumm",
    "Lecture Search - semantic search over 600 hours of recorded lectures using sentence embeddings and FAISS, served with FastAPI in Docker. Cut the average time to find a topic from 4 minutes to 10 seconds for 150 students."
  ].join("\n"),
  experience: [
    "Teaching Assistant, Greenfield Institute of Technology, Bengaluru, Jan 2024 – Present: run weekly Machine Learning lab sessions for 60 M.Tech students and grade their assignments.",
    "Research Intern, Brightpath Analytics, Bengaluru, May 2022 – Jul 2022: built a Python pipeline that cleaned 2 million social media posts for a hate-speech classifier, which raised its F1 score from 0.71 to 0.78."
  ].join("\n"),
  role: "Machine Learning Researcher",
  certifications: "Deep Learning Specialization - Coursera\nAWS Certified Cloud Practitioner - Amazon Web Services",
  achievements: "GATE 2021: All India Rank 412 in Computer Science\nBest Student Paper, Regional Conference on Language Technology 2024",
  openSource: "indic-nlp-toolkit: added a Malayalam sentence splitter with unit tests, github.com/kavya-demo/indic-nlp-toolkit, pull request merged"
}
