import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const links = ["About", "Skills", "Projects", "Contact"];

function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-10 bg-bg">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between px-6 py-4">
                <h1 className="font-heading text-2xl font-bold">
                    Steve <span className="text-primary">Musili</span>
                </h1>

                <button
                    type="button"
                    className="text-2xl md:hidden"
                    onClick={() => setOpen(!open)}
                    aria-label="Toggle menu"
                    aria-expanded={open}
                >
                    {open ? <HiX /> : <HiMenu />}
                </button>

                <nav className={`${open ? "block" : "hidden"} w-full md:block md:w-auto`}>
                    <ul className="flex flex-col gap-4 pt-4 md:flex-row md:gap-8 md:pt-0">
                        {links.map((link) => (
                            <li key={link}>
                                <a
                                    href={`#${link.toLowerCase()}`}
                                    className="font-semibold hover:text-primary"
                                    onClick={() => setOpen(false)}
                                >
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Navbar;