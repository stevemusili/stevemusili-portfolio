import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiMail } from "react-icons/hi";

const links = [
    { label: "Email", href: "musilisteve223@gmail", Icon: HiMail },
    { label: "GitHub", href: "https://github.com/stevemusili", Icon: FaGithub },
    { label: "LinkedIn", href: "http://www.linkedin.com/in/steve-musili-154408245", Icon: FaLinkedin},
];

function Contact() {
    return (
        <section id="contact" className="mx-auto max-w-5xl px-6 py-20">
            <h3 className="font-heading text-3xl font-bold md:text-5xl">Contact</h3>
            <p className="mt-4 max-w-xl text-lg">
                Have a project or an opportunity in mind? I'd love to hear from you.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
                {links.map(({ label, href, Icon }) => (
                    <a 
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 rounded-lg border-2 border-primary px-6 py-3 font-semibold text-primary"
                    >
                        <Icon /> {label}
                    </a>
                ))}
            </div>
        </section>
    );
}

export default Contact;