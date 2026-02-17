import {
    Code2,
    Lightbulb,
    Palette,
    Rocket,
} from "../components/helper_components/icons"




const info = {
    name: "Prathmesh Vairale",
    mail: "prathmeshvairale17@gmail.com",
    about: "I am a Computer Science graduate passionate about web development and AI/ML.",
    resume: "https://drive.google.com/file/d/1bLbH5s6ioaJEbjevTqmWMkntHrE38YAt/view?usp=sharing"

};

// src/data/heroInfo.js

const heroInfo = {
    greeting: "Namaste! My Name is",
    title: "Full-Stack developer & AIML Explorer",
    connectLine: "Nice to e-connect!",
    bio: [
        "Building elegant, consistant and powerful web applications.",
        `In my free time, I like to sketch for fun—it’s my way of relaxing and staying creative.
       You can find me sharing my sketches on <a href="https://www.pinterest.com" target="_blank" class="hover-underline-word">
       <span class='target-word'>Pinterest</span></a>.`
    ],
    contactText: "Contact Me !",
    currentWork: "Job Tracker Web App",
    currentStatus: "",
    availability: "Available for internships & freelance 🚀",
};


// src/data/info.js
const aboutInfo = {

    intro: "I’m Prathmesh Vairale from Indore. I love solving real-world problems and building solutions that make a difference.",
    introParagraphs: [
        {
            text: `My coding journey started in my first year at the 
          <span class='highlight color-mint'>Institute of Engineering and Science, IPS Academy, Indore</span>.
          <span class='color-blue'> I’m a B.Tech (CSE)</span> graduate with a passion for solving real-world problems through tech.`,
        },
        {
            text: "Currently exploring opportunities and open to freelance gigs—I love projects that push my creativity and skills.",
        },
        {
            text: `When I’m not working, you’ll find me geeking out on 
          <span class='color-blue'>AI</span>, trying new tech, or learning the next cool language.`,
        },
    ],
    hobbiesTitle: "A Peek into My Hobbies and Interests",
    hobbies: [
        "Sketching my thoughts and ideas",
        "The Joy of Gardening",
    ],
    imageUrl: require('../assets/images/my_image.jpeg')
    ,
};

const techStack = [
    { name: "Django", icon: "devicon-django-plain" },
    { name: "JavaScript", icon: "devicon-javascript-plain" },
    { name: "Flask", icon: "devicon-flask-original" },
    { name: "Numpy", icon: "devicon-numpy-plain" },
    { name: "Git", icon: "devicon-git-plain" },
    { name: "GitHub", icon: "devicon-github-original" },
    { name: "Python", icon: "devicon-python-plain" },
    { name: "React", icon: "devicon-react-original" },
    { name: "MongoDB", icon: "devicon-mongodb-plain" },
    { name: "Tailwind", icon: "devicon-tailwindcss-plain" },
    { name: "Node.js", icon: "devicon-nodejs-plain" },
    { name: "Express", icon: "devicon-express-original" },
];



const skillAndServicesData = {
    processSteps: [
        {
            number: "01",
            title: "Concept",
            description: "Understanding your requirements and goals",
            icon: <Lightbulb className="w-5 h-5" />,
        },
        {
            number: "02",
            title: "Design",
            description: "Creating wireframes and visual designs",
            icon: <Palette className="w-5 h-5" />,
        },
        {
            number: "03",
            title: "Develop",
            description: "Building with clean, scalable code",
            icon: <Code2 className="w-5 h-5" />,
        },
        {
            number: "04",
            title: "Launch",
            description: "Testing, deployment, and ongoing support",
            icon: <Rocket className="w-5 h-5" />,
        },
    ]
}





const socialprofils = {
    mail: "prathmeshvairale17@gmail.com",
    github: "https://github.com/prathmesh-27",
    linkedin: "https://www.linkedin.com/in/prathmesh-vairale",
    twitter: "https://twitter.com/PrathmVairale27",
    codepen: "https://codepen.io/prathmesh-vairale",
    // hackerrank: "https://www.hackerrank.com/profile/prathmeshvairale",
    kaggle: "https://www.kaggle.com/prathmeshvairale",
    // youtube: "",
    pinterest: "https://www.pinterest.com/prathmeshvairale",
};


const dataportfolio = [
    {
        section: "Projects",
        items: [
            {
                img: require('../assets/projects/Medilink.png'),
                glink: "https://github.com/prathmesh-27/Medilink",
                title: "Medi-Link",
                description: "MediLink is a comprehensive healthcare management system designed to streamline patient records, appointments, and medical data management. Built using Django and SQLite, MediLink provides a user-friendly interface for doctors, patients, and administrators to access and manage health records efficiently.",
                ylink: "",
                duration: "Jan,2025 to April,2025",
                technologies: ["Python", "Django", "Sqlite", "Flask",],
            },
            {
                img: require('../assets/projects/SurveilAI.png'),
                glink: "https://github.com/prathmesh-27/SurveilAI",
                title: "SurveilAI",
                description: "SurveilAI is a real-time crime detection web application that uses AI and computer vision to monitor security cameras and identify suspicious activities. It sends alerts to authorities in case of a crime, offering an intuitive interface for organization admins to manage their cameras. The app is under development, with ongoing improvements to model accuracy and email notification integration.",
                ylink: "",
                duration: "August,2024 to Nov,2024",
                technologies: ["Python", "Tensorflow", "MongoDB", "Flask",],
            },
        ],
    }
];

const projectsOld = [


    {
        title: "Book Suggestion Chatbot",
        description: "Developed a book recommendation system using Retrieval-Augmented Generation (RAG) with Ollama. Cleaned and processed a book dataset, converted it into CSV, and built a pipeline that retrieves relevant books and generates personalized suggestions using a local LLM.",
        tags: ["Python", "Pandas", "CSV", "RAG", "Ollama"],
        glink: "https://github.com/prathmesh-27/Book_suggestion_using_RAG",
    },
    {
        title: "CineSense",
        description: "CineSense is a Flask-based movie recommendation system using sentiment analysis and content-based filtering with cosine similarity to deliver personalized, rating-based OTT movie suggestions efficiently.",
        tags: ["Python", "Flask", "SQLite", "REST API", "Cosine similarity"],
        glink: "https://github.com/prathmesh-27/CineSense",
    },
    {
        title: "Breast Cancer Prediction System",
        description: "A web app that predicts breast cancer risk using machine learning and diagnostic data.",
        tags: ["Python", "ML", "REST API"],
        glink: "https://github.com/prathmesh-27/Breast_Cancer_Prediction",
    },

];


const archieveData = [
    {
        title: "Query Writer",
        category: "Project",
        date: "July-2025",
        description: "Transform natural language into powerful SQL queries — and understand them too — using Google Gemini + Django by providing table structure and goal",
        glink: "https://github.com/prathmesh-27/Query-Writer",
    },
    {
        title: "Computer Vision Builder",
        category: "Course",
        date: "Jan-Mar-2024",
        description: "A Course Provided by MP-FIITD covering the basic to medium knowledge on computer vision",
        glink: "https://drive.google.com/file/d/1KwX9ZVtG8pxKzJ3KpTqNzUehLf4jd1qc/view?usp=sharing",
    },
    {
        title: "Flight Ticket Booking Management",
        category: "Project",
        date: "May-July-2023",
        description: "A full-stack application that streamlines the process of booking, managing, and cancelling flight tickets using java.",
        glink: "https://github.com/prathmesh-27/flight-ticket-management",
    },
];


const contactConfig = {
    YOUR_EMAIL: "prathmeshvairale1803@gmail.com",
    YOUR_FONE: "(+91)88279-71844",
    description: "My inbox is always open. Whether you have a question or just want to say hello, I'll try my best to get back to you! Feel free to mail me about any relevant job updates.",
};


export { info, socialprofils, dataportfolio, projectsOld, aboutInfo, heroInfo, skillAndServicesData, archieveData, contactConfig, techStack };