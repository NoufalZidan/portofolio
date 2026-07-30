const Projects = () => {
  const projects = [
    {
      title: "MERGE SHOP UMKM",
      desc: "A hyperlocal e-commerce platform empowering local businesses in Purwokerto with an integrated mapping system.",
      tech: ["NextJS", "NestJS", "MySQL"],
      repo: "https://github.com/NoufalZidan/mergeshop-documentation",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto"
    >
      {/* Header Section */}
      <div className="border-b-8 border-brutalDark mb-12 pb-4">
        <h2 className="text-5xl md:text-8xl font-black text-brutalLight uppercase tracking-tighter">
          Selected Works
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {projects.map((project, index) => (
          <div
            key={index}
            className="flex flex-col bg-brutalLight border-4 border-brutalDark shadow-[12px_12px_0px_0px_#141414] hover:shadow-[16px_16px_0px_0px_#141414] hover:-translate-y-2 transition-all duration-200"
          >
            <div className="bg-brutalDark text-brutalLight p-6 border-b-4 border-brutalDark">
              <h3 className="text-3xl font-black uppercase tracking-wide leading-none">
                {project.title}
              </h3>
            </div>

            <div className="p-6 flex-grow flex flex-col justify-between">
              <div>
                <p className="text-brutalDark font-bold text-lg mb-8 leading-relaxed">
                  {project.desc}
                </p>

                {/* Tech Stack Tags (Kotak-kotak kaku) */}
                <div className="flex flex-wrap gap-2 mb-10">
                  {project.tech.map((t, i) => (
                    <span
                      key={i}
                      className="border-2 border-brutalDark px-3 py-1 font-black text-sm text-brutalDark uppercase bg-brutalLight"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-center gap-3 bg-brutalDark text-brutalLight w-full py-4 border-4 border-transparent hover:bg-brutalLight hover:text-brutalDark hover:border-brutalDark transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                  className="group-hover:fill-brutalDark transition-colors"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                </svg>
                <span className="font-black text-xl md:text-2xl uppercase">
                  Repository
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
