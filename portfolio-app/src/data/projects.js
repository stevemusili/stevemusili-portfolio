import stocktrackImg from "../assets/images/stocktrack.png";
import suppliermanagementsystemImg from "../assets/images/sms.png";
import harambeeImg from "../assets/images/harambee.png";

const projects = [
    {
        title: "StockTrack",
        description: "The inventory management system is a web-based application that allows businesses to monitor available stock, add, update, and remove products, track inventory movement, and record stock-in and stock-out transactions. This platform provides a centralized way to track inventory and maintain accurate records.",
        image: stocktrackImg,
        tech: ["JavaScript", "CSS", "HTML"],
        code: "https://github.com/stevemusili/stock-track.git",
        demo: "https://stevemusili.github.io/stock-track/",
    },
    {
        title: "Supplier Management System",
        description: "The Supplier Management System is a web-based application that allows administrators to register, manage, and monitor suppliers in one centralized platform. The system enables administrators to track supplier status, view supplier records, add new suppliers, and update supplier details.",
        image: suppliermanagementsystemImg,
        tech: ["React", "JavaScript", "Vercel", "Firebase", "Tailwind CSS"],
        code: "https://github.com/stevemusili/supplier-management-system",
        demo: "https://supplier-management-system-navy.vercel.app/",
    },
    {
        title: "Harambee",
        description: "Pull together. Fund together. A crowdfunding web app for creative projects, community causes and business ideas in Kenya. Creators post a project with a goal and a deadline. Backers browse, comment and pledge with M-Pesa.",
        image: harambeeImg,
        tech: ["React", "JavaScript", "FastAPI", "Vercel", "Firebase", "Tailwind CSS"],
        code: "https://github.com/JosephNjuguna/harambee-frontend.git",
        demo: "https://harambee-frontend-sage.vercel.app/",
        team: "Group project with Joseph Njuguna, Brovince Mangwana, John Paul Okumu and Eugene Ogero",
        role: "My part: Built the home page with a responsive navbar, reusable UI components and project cards, and the search bar.",
    },
]

export default projects;