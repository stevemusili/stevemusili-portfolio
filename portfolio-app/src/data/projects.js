import stocktrackImg from "../assets/images/stocktrack.png";
import suppliermanagementsystemImg from "../assets/images/sms.png";
import harambeeImg from "../assets/images/harambee.png";

const projects = [
    {
        title: "StockTrack",
        description: "A web app for tracking stock levels, products and stock-in and stock-out transactions.",
        image: stocktrackImg,
        tech: ["JavaScript", "CSS", "HTML"],
        code: "https://github.com/stevemusili/stock-track.git",
        demo: "https://stevemusili.github.io/stock-track/",
    },
    {
        title: "Supplier Management System",
        description: "A web app where administrators add, update and track suppliers in one place.",
        image: suppliermanagementsystemImg,
        tech: ["React", "JavaScript", "Vercel", "Firebase", "Tailwind CSS"],
        code: "https://github.com/stevemusili/supplier-management-system",
        demo: "https://supplier-management-system-navy.vercel.app/",
    },
    {
        title: "Harambee",
        description: "A crowdfunding app for Kenyan projects, where backers pledge with M-Pesa.",
        image: harambeeImg,
        tech: ["React", "JavaScript", "FastAPI", "Vercel", "Firebase", "Tailwind CSS"],
        code: "https://github.com/JosephNjuguna/harambee-frontend.git",
        demo: "https://harambee-frontend-sage.vercel.app/",
        team: "Group project with Joseph Njuguna, Brovince Mangwana, John Paul Okumu and Eugene Ogero",
        role: "My part: Built the home page with a responsive navbar, reusable UI components and project cards, and the search bar.",
    },
]

export default projects;