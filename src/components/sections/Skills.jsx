import skills from "../../data/skills";

function Skills() {
    return (
        <section id="skills" className=" mx-auto max-w-5xl px-6 py-20">
            <h3 className="font-heading text-3xl font-bold md:text-5xl">
                Skills
            </h3>
            <p className="mt-4 max-w-xl text-lg">
                These are the technologies and tools I use to build, test and deploy web applications.
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-3"> 
                {skills.map((group) => (
                    <div key={group.title} className="rounded-xl bg-card p-6">
                        <h4 className="font-heading text-xl font-bold text-primary">
                            {group.title}
                        </h4>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {group.items.map((item) => (
                                <li key={item} className="rounded-full border border-primary px-3 py-1">
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;