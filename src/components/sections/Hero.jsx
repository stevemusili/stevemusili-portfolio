import photo from "../../assets/images/steve4.jpg";

function Hero() {
    return (
        <section id="home" className="mx-auto flex max-w-5xl flex-col-reverse items-center gap-12 px-6 py-20 md:flex-row md:justify-between">
        <div>
            <h1 className="font-heading text-4xl font-bold md:text-5xl">
                Hi, I'm <span className="text-primary">Steve</span> Musili
            </h1>

            <h2 className="mt-4 text-2xl font-bold"> 
                A Software Developer.
            </h2>

            <p className="mt-4 max-w-xl text-lg">
                I enjoy creating websites that can solve real-world problems.
            </p>

            <div className="mt-8">
                <a
                    href="#projects"
                    className="rounded-lg border-2 border-primary bg-primary px-6 py-3 font-semibold text-text"
                >
                    View projects
                </a>
            </div>
        </div>
        <img 
            src={photo} 
            alt="Steve Musili" 
            className="size-56 rounded-full border-4 border-accent object-cover md:size-72"
        />
    </section>
    );
}

export default Hero;