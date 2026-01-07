/* data.js - With Roadmap AND Courses */
const careerDatabase = [
    {
        title: "Data Scientist",
        tags: ["logic", "money", "deep", "data", "python", "ai"],
        salary: "$95k - $160k",
        difficulty: "Hard (Math Heavy)",
        desc: "You identify patterns to predict the future. The bridge between math and code.",
        matchReason: "Matches your analytical mindset & Python skills.",
        skills: ["Python", "SQL", "Statistics", "Machine Learning"],
        roadmap: "https://roadmap.sh/ai-data-scientist",
        courses: [
            { name: "IBM Data Science (Coursera)", link: "https://www.coursera.org/professional-certificates/ibm-data-science" },
            { name: "Python for Data Science (Udemy)", link: "https://www.udemy.com/course/python-for-data-science-and-machine-learning-bootcamp/" }
        ],
        certs: ["Certified Analytics Professional", "Google Data Analytics"],
        searchQuery: "Entry Level Data Scientist"
    },
    {
        title: "UX/UI Designer",
        tags: ["visual", "app", "creative", "web", "js", "design"],
        salary: "$75k - $125k",
        difficulty: "Medium",
        desc: "You design how apps look and feel. A mix of psychology, art, and tech.",
        matchReason: "Matches your Visual creativity & App interest.",
        skills: ["Figma", "Wireframing", "User Research", "Prototyping"],
        roadmap: "https://roadmap.sh/ux-design",
        courses: [
            { name: "Google UX Design (Coursera)", link: "https://www.coursera.org/professional-certificates/google-ux-design" },
            { name: "Complete Web Design (Udemy)", link: "https://www.udemy.com/course/web-design-for-beginners-real-world-coding-in-html-css/" }
        ],
        certs: ["Google UX Design Certificate", "NN/g UX Master"],
        searchQuery: "Junior UX Designer"
    },
    {
        title: "Cybersecurity Analyst",
        tags: ["logic", "security", "deep", "network", "linux", "tech"],
        salary: "$85k - $140k",
        difficulty: "Hard (High Pressure)",
        desc: "Digital detectives who protect companies from hackers and breaches.",
        matchReason: "Matches your interest in solving Security puzzles.",
        skills: ["Network Security", "Linux", "Ethical Hacking", "Python"],
        roadmap: "https://roadmap.sh/cyber-security",
        courses: [
            { name: "Google Cybersecurity (Coursera)", link: "https://www.coursera.org/professional-certificates/google-cybersecurity" },
            { name: "Complete Cyber Security (Udemy)", link: "https://www.udemy.com/course/the-complete-internet-security-privacy-course-volume-1/" }
        ],
        certs: ["CompTIA Security+", "CEH (Ethical Hacker)"],
        searchQuery: "Cybersecurity Analyst"
    },
    {
        title: "Full Stack Developer",
        tags: ["build", "app", "creative", "structured", "web", "js", "java"],
        salary: "$70k - $130k",
        difficulty: "Medium",
        desc: "The 'Jack of all trades'. You build both the front and back of websites.",
        matchReason: "Matches your desire to Build Apps from scratch.",
        skills: ["React.js", "Node.js", "Databases", "API Design"],
        roadmap: "https://roadmap.sh/full-stack",
        courses: [
            { name: "Meta Front-End Dev (Coursera)", link: "https://www.coursera.org/professional-certificates/meta-front-end-developer" },
            { name: "Web Developer Bootcamp (Udemy)", link: "https://www.udemy.com/course/the-web-developer-bootcamp/" }
        ],
        certs: ["Meta Front-End Developer", "AWS Certified Developer"],
        searchQuery: "Junior Full Stack Developer"
    },
    {
        title: "Robotics Engineer",
        tags: ["build", "robot", "deep", "structured", "java", "ai"],
        salary: "$90k - $150k",
        difficulty: "Hard (Hardware + Code)",
        desc: "You program hardware to move. Where code meets the physical world.",
        matchReason: "Matches your interest in Machines & Robotics.",
        skills: ["C++", "Embedded Systems", "ROS", "Circuits"],
        roadmap: "https://roadmap.sh/cpp", 
        courses: [
            { name: "Robotics Specialization (Coursera)", link: "https://www.coursera.org/specializations/robotics" },
            { name: "Mastering ROS (Udemy)", link: "https://www.udemy.com/course/ros-for-beginners/" }
        ],
        certs: ["Certified Robotics Professional", "NVIDIA Deep Learning"],
        searchQuery: "Robotics Software Engineer"
    },
    {
        title: "Product Manager",
        tags: ["people", "app", "money", "creative", "business"],
        salary: "$100k - $170k",
        difficulty: "Medium (Soft Skills)",
        desc: "The 'CEO' of the product. You lead teams and decide what gets built.",
        matchReason: "Matches your Leadership & Business strategy.",
        skills: ["Agile", "Market Research", "Communication", "Jira"],
        roadmap: "https://roadmap.sh/product-manager",
        courses: [
            { name: "Product Management (Udacity)", link: "https://www.udacity.com/course/product-manager-nanodegree--nd036" },
            { name: "Become a Product Manager (Udemy)", link: "https://www.udemy.com/course/become-a-product-manager-learn-the-skills-get-the-job/" }
        ],
        certs: ["PMP Certification", "CSPO"],
        searchQuery: "Associate Product Manager"
    },
    {
        title: "AI Engineer",
        tags: ["logic", "robot", "deep", "ai", "python", "math"],
        salary: "$110k - $180k",
        difficulty: "Very Hard",
        desc: "You build the brains behind Siri, ChatGPT, and self-driving cars.",
        matchReason: "Matches your interest in Logic & Future Tech.",
        skills: ["Python", "Deep Learning", "TensorFlow", "Math"],
        roadmap: "https://roadmap.sh/ai-data-scientist",
        courses: [
            { name: "Deep Learning (Coursera)", link: "https://www.coursera.org/specializations/deep-learning" },
            { name: "Artificial Intelligence A-Z (Udemy)", link: "https://www.udemy.com/course/artificial-intelligence-az/" }
        ],
        certs: ["TensorFlow Developer", "Azure AI Engineer"],
        searchQuery: "Junior AI Engineer"
    },
    {
        title: "Game Developer",
        tags: ["visual", "logic", "gaming", "creative", "C++", "build"],
        salary: "$65k - $120k",
        difficulty: "Hard (Math + Logic)",
        desc: "You create immersive worlds and gameplay mechanics.",
        matchReason: "Matches your Creative & Logic mix.",
        skills: ["Unity/Unreal", "C# / C++", "3D Math", "Physics"],
        roadmap: "https://roadmap.sh/game-developer",
        courses: [
            { name: "C# Unity Game Dev (Udemy)", link: "https://www.udemy.com/course/unitycourse/" },
            { name: "Game Design (Coursera)", link: "https://www.coursera.org/specializations/game-design" }
        ],
        certs: ["Unity Certified Programmer", "Unreal Certification"],
        searchQuery: "Game Developer"
    },
    {
        title: "DevOps Engineer",
        tags: ["logic", "build", "structured", "network", "python"],
        salary: "$95k - $155k",
        difficulty: "Hard",
        desc: "You automate the cloud. You help code get released faster and safer.",
        matchReason: "Matches your interest in Automation & Logic.",
        skills: ["AWS", "Docker", "Kubernetes", "CI/CD"],
        roadmap: "https://roadmap.sh/devops",
        courses: [
            { name: "AWS Certified Solutions (Udemy)", link: "https://www.udemy.com/course/aws-certified-solutions-architect-associate-saa-c03/" },
            { name: "DevOps Culture (Coursera)", link: "https://www.coursera.org/learn/devops-culture-and-mindset" }
        ],
        certs: ["AWS Certified DevOps", "Docker Certified"],
        searchQuery: "Junior DevOps Engineer"
    }
];