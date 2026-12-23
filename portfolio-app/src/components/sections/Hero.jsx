function Hero() {
    return (
        <section id="home" className="mx-auto max-w-5xl px-6 py-20">
        <div>
            <h1 className="font-heading text-4xl font-bold md:text-5xl">
                Hi, I'm <span className="text-primary">Steve</span> Musili
            </h1>

            <h2 className="mt-4 text-2xl font-bold"> 
                A <span>Software</span> Developer.
            </h2>

            <p>
                I enjoy creating websites that can solve real-world problems.
            </p>

            <div>
                <a
                    href="#projects"
                >
                    View projects
                </a>
            </div>
        </div>
    </section>
    );
}

export default Hero;