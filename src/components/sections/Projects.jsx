import projects from "../../data/projects";
import ProjectCard from "../ui/ProjectCard";

function Projects() {
    return (
        <section id="projects" className="mx-auto max-w-5xl px-6 py-20">
        <h3 className="font-heading text-3xl font-bold md:text-5xl">
            Projects
        </h3>
        <p className="mt-4 max-w-xl text-lg">
            Here are some of the projects I've worked on.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
            ))}
        </div>
    </section>
    );
}

export default Projects;