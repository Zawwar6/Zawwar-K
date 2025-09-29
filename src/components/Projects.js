import Project from "./Project";
import SectionTitle from "./SectionTitle";


const data = [
    {
        id: 1,
        title: "2113 MERC - An USA Shipping Service",
        img1: "./merc.png",
        img2: "./merc.png",
        description:
        "2113merc.com is a USA-based import-export service provider offering reliable logistics, customs support, and global trade solutions. Built with React.js and Tailwind CSS, the website delivers a fast, modern, and user-friendly experience for seamless international business.",
        tools: [
            "React JS",
            "Tailwind CSS",
        ],
        liveLink: "https://www.2113merc.com/",
    },

    {
        id: 2,
        title: "SPYLT - An Awwards Website Clone",
        img1: "./h.png",
        img2: "./h.png",
        description:
            "This project is a Spylt clone built using React.js, Tailwind CSS, and GSAP to deliver smooth animations and a modern UI. The design focuses on clean layouts, fluid transitions, and responsive styling. It replicates the Awwwards-style interactive experience with powerful motion effects.",
        tools: [
            "React JS",
            "Tailwind CSS",
            "GSAP"
        ],
        liveLink: "https://gsap-awwards.vercel.app/",
    },
    {
        id: 3,
        title: "Proxima - A Powerful Project Management App",
        img1: "https://res.cloudinary.com/dh0ado2ir/image/upload/v1677934511/Screenshot_33_b3fq76.png",
        img2: "https://res.cloudinary.com/dh0ado2ir/image/upload/v1677934525/Screenshot_35_f60au2.png",
        description:
            "Proxima is a secure and powerful project management system built with React, Express, Tailwind CSS, Node.js, and MongoDB. It features JWT authentication, easy project creation, task assignment, and progress tracking. Proxima is highly customizable, responsive, and scalable.",
        tools: [
            "React",
            "Nodejs",
            "Express",
            "Jwt",
            "Mongodb",
            "Tailwind CSS",
            "Context-api",
        ],
        liveLink: "https://proxima-app-project.netlify.app",
    },
    {
        id: 4,
        title: "Tech Alph _ An Ecommerce Website",
        img1: "https://res.cloudinary.com/dh0ado2ir/image/upload/v1677934825/Screenshot_36_efvmrv.png",
        img2: "https://res.cloudinary.com/dh0ado2ir/image/upload/v1675278769/Screenshot_2_xgqpc2.png",
        description:
            "This is an e-commerce project built using React, Redux, and Tailwind CSS. It is a modern, fast and responsive web application designed for an optimal shopping experience. The project makes use of Redux for state management and Tailwind CSS for styling to deliver an efficient and visually appealing user interface. ",
        tools: [
            "React",
            "Axios",
            "Tailwind CSS",
        ],
        liveLink: "https://tech-alpha-ecommerce.netlify.app/",
    },
    {
        id: 5,
        title: "Immemorial: 90's Memory",
        img1: "https://res.cloudinary.com/dh0ado2ir/image/upload/v1692878024/Screenshot_9_fpzwdb.png",
        img2: "https://res.cloudinary.com/dh0ado2ir/image/upload/v1699009698/Screenshot_11_swjnwj.png",
        description:
            "This repository contains a React application that allows users to reminisce about their memories from the 90s. The application utilizes React Router for navigation between pages, and GSAP (GreenSock Animation Platform) for animations to enhance the user experience. Users can create, edit, and view their own 90s memories in a fun and interactive way. ",
        tools: [
            "React.js",
            "React Router",
            "GSAP (GreenSock Animation Platform)",
        ],
        liveLink: "https://immemorial-project.netlify.app/",
        frontEndLink: "https://github.com/kajal-rekha/immemorial.git",
    },
];

const Projects = () => {
    return (
        <div className="projects container mx-auto mt-40" id="projects">
            <SectionTitle title={"Projects"} />
            <div className="projects-wrapper mt-40 flex flex-col gap-40">
                {data.map((project) => (
                    <Project key={project.id} project={project} />
                ))}
            </div>
        </div>
    );
};

export default Projects;
