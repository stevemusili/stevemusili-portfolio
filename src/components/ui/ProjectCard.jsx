function ProjectCard({ project }) {
    return (
        <div className="flex flex-col rounded-xl bg-gray-100 p-4">
            <img 
                src={project.image}
                alt={`${project.title} screenshot`}
                className="h-40 w-full rounded-lg object-cover" 
            />
            <h4 className="mt-4 font-heading text-xl font-bold">
                {project.title}
            </h4>
            <p className="mt-2">
                {project.description}
            </p>
            {project.team && <p className="mt-2 text-sm">{project.team}</p>}
            {project.role && <p className="mt-2 text-sm font-semibold">{project.role}</p>}

            <div className="mt-auto pt-4">
                <ul className="flex flex-wrap gap-2">
                    {project.tech.map((item) => (
                        <li key={item} className="rounded-full border border-primary px-3 py-1 text-sm">
                            {item}
                        </li>
                    ))}
                </ul>

                <div className="mt-4 flex gap-4 pt-4 font-semibold text-primary">
                    {project.code && (
                        <a href={project.code} target="_blank" rel="noreferrer">Code</a>
                    )}
                    {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer">Live Demo</a>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProjectCard;