import type { ResumeData } from '../types';

export const resumeData: ResumeData = {
  name: "Mohammed Yasir Khan",
  objective: "Computer Science graduate with a strong foundation in Python, Data Structures and Algorithms, and Full-Stack Development, seeking an entry-level position to apply technical skills and contribute to innovative projects. Passionate about AI, Machine Learning, and Data Science with hands-on experience in academic projects such as Heart Disease Prediction using Deep Learning Algorithms. Eager to learn, adapt, and grow within a collaborative environment while delivering high-quality solutions.",
  contact: {
    phone: "7013181295",
    email: "mohammedyasirkhan5787@gmail.com",
    linkedin: "mohammed-yasirkhan-082048289",
    linkedinUrl: "https://linkedin.com/in/mohammed-yasirkhan-082048289",
  },
  education: [
    {
      institution: "Sathyabama Institute of Science and Technology",
      degree: "Bachelor of Engineering",
      field: "Computer Science",
      period: "2022 – 2026",
      achievement: "CGPA: 7.69",
    },
    {
      institution: "Narayana junior College",
      degree: "Intermediate",
      field: "Maths, Physics, Chemistry",
      period: "2020 – 2022",
      achievement: "Percentage: 62.9%",
    },
    {
      institution: "Sri Chaitanya techno School",
      degree: "10th Grade",
      field: "Indian Certificate of Secondary Education",
      period: "2019 – 2020",
      achievement: "GRADE: 10/10",
    },
  ],
  skills: {
    technical: ["Python", "Java", "MySQL", "MongoDB", "Excel", "Power BI", "HTML", "CSS", "Apexclass", "Integration", "PostgreSQL", "TensorFlow/Keras", "Pandas", "NumPy", "Flask/Django"],
    languages: ["English", "Hindi", "Telugu", "Urdu", "Tamil"],
    soft: ["Communicative", "Team-oriented", "Organized", "Quick learner", "Problem-solving", "Leadership", "Critical-thinking"],
  },
  experience: [
    {
      company: "Bluestock Fintech",
      role: "Software Developer Intern",
      location: "Chennai, TamilNadu",
      period: "September 2025 – Present",
      details: [
        "Gained hands-on experience with Postgresql and other database management systems through real world projects and mentorship opportunities.",
        "Gained experience on frontend to build authentication login for the company client.",
      ],
    },
  ],
  projects: [
    {
      title: "Real-time Sales Monitoring for an E-commerce Site using Power BI",
      description: [
        "Designed and developed interactive dashboards in Power BI to visualize real-time sales data, revenue trends, and product performance.",
        "Built real-time data reports with slicers and filters for dynamic insights based on product category, region, and time period.",
      ],
    },
    {
      title: "Heart Disease Prediction using Deep Learning Algorithms",
      description: [
        "Developed a predictive model using CNN, ANN, RNN, and MLP to classify heart disease risk based on patient health data.",
        "Collected, cleaned, and preprocessed dataset, including feature scaling, missing value handling, and normalization for optimal model performance.",
        "Trained and evaluated multiple deep learning architectures, achieving high accuracy and robust generalization using TensorFlow/Keras.",
      ],
      techStack: "Python, TensorFlow/Keras, Pandas, NumPy, Matplotlib, Seaborn, Jupyter Notebook."
    },
    {
      title: "Sathyabama Assistant Bot",
      description: [
        "Designed and developed a chatbot to assist students with academic queries such as course details, exam dates, and schedules.",
        "Implemented using Python (Flask/Django) with a structured JSON/database backend to store and retrieve information.",
        "Integrated rule-based query handling with keyword matching to provide quick and accurate responses, improving accessibility of academic information for students.",
      ],
    },
  ],
  activities: [
    {
      organization: "IEI Student Chapter",
      role: "Member",
      location: "Chennai, Tamil Nadu",
      details: [
        "Collaborated with faculty advisors and industry professionals to provide mentorship and networking opportunities for student members.",
        "Member of this IEI SIST Chapter of our college which organizes events to students to enhance their professional career."
      ]
    }
  ],
  certifications: [
    { name: "Python with machine learning from Imarticus company" },
    { name: "Data Analytics & Visualization Tools - Excel, Power BI, Tableau from ExcelR" },
    { name: "Workshop training on POWER BI" },
    { name: "Workshop training on AI TOOLS" },
    { name: "Trained in MySQL" },
  ],
  interests: ["Singing", "Outdoor games"],
};