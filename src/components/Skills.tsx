const Skills = () => {
  const skillsData = [
    {
      title: "REACT & NEXTJS",
      category: "Frontend Development",
      description:
        "Building dynamic, high-contrast user interfaces and optimizing web performance. Applied in crafting interactive travel websites and robust hyper-local e-commerce frontends.",
    },
    {
      title: "NESTJS & MYSQL",
      category: "Backend & Database",
      description:
        "Architecting scalable server-side applications and relational databases. Experience in structuring data flow and building the backbone for e-commerce platforms.",
    },
    {
      title: "C++",
      category: "Core Programming",
      description:
        "Deep diving into foundational computer science concepts. Hands-on experience implementing custom, low-level data structures like Linked Lists and core algorithmic logic.",
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto"
    >
      <div className="border-b-8 border-brutalDark mb-12 pb-4">
        <h2 className="text-5xl md:text-8xl text-brutalLight font-black uppercase tracking-tighter">
          Tech Stacks
        </h2>
      </div>

      {/* Grid Layout ala Poster / Arsip */}
      <div className="flex flex-col gap-8">
        {skillsData.map((skill, index) => (
          <div
            key={index}
            className="group flex flex-col md:flex-row border-4 border-brutalDark shadow-[8px_8px_0px_0px_#141414] bg-brutalLight hover:shadow-[12px_12px_0px_0px_#141414] hover:-translate-y-1 transition-all duration-200"
          >
            {/* Bagian Kiri: Judul Skill (Sangat dominan) */}
            <div className="md:w-5/12 border-b-4 md:border-b-0 md:border-r-4 border-brutalDark p-6 md:p-8 flex flex-col justify-center bg-brutalDark text-brutalLight group-hover:bg-brutalLight group-hover:text-brutalDark transition-colors">
              <span className="text-sm md:text-base font-bold uppercase tracking-widest mb-2 block">
                // {skill.category}
              </span>
              <h3 className="text-4xl md:text-5xl font-black uppercase leading-none">
                {skill.title}
              </h3>
            </div>

            {/* Bagian Kanan: Penjelasan / Konsep */}
            <div className="md:w-7/12 p-6 md:p-8 flex items-center bg-brutalLight text-brutalDark">
              <p className="font-bold text-lg md:text-xl leading-relaxed">
                {skill.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
