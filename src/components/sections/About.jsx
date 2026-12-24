function About() {
    return (
        <section id="about" className=" mx-auto max-w-5xl px-6 py-20">
        <div>
            <h3 className="font-heading text-3xl font-bold md:text-5xl">
                About Me
            </h3>
            <p className="mt-4 max-w-xl text-lg">
                I am currently learning Full Stack Software Engineering which will enable me to build websites and
                applications that are simple, user-friendly and useful to individuals and businesses.
            </p>
            <p className="mt-4 max-w-xl text-lg">
                My goal is to become a Full Stack Software Engineer who can design, develop, test, and deploy web
                applications.
            </p>
            <a 
                href="#contact"
                className="mt-8 inline-block rounded-lg border-2 border-primary bg-primary px-6 py-3 font-semibold text-text"
            >
                Get in touch
            </a>
        </div>
    </section>
    );
}

export default About;