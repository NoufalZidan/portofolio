const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="bg-brutalLight p-8 md:p-16 border-4 border-brutalDark shadow-[12px_12px_0px_0px_#141414] rounded-3xl transform rotate-[-1deg]">
        <h2 className="text-4xl md:text-6xl font-black text-brutalDark mb-8 uppercase border-b-4 border-brutalDark inline-block pb-2">
          Who Am I?
        </h2>
        <div className="flex flex-col md:flex-row gap-8 text-brutalDark font-bold text-lg md:text-2xl leading-relaxed">
          <p className="flex-1">
            Full-stack Developer & Informatics student at Unsoed. Crafting robust web apps with React & NestJS.
          </p>
          <p className="flex-1">
            Turning ideas into digital products. Currently building a hyperlocal e-commerce platform.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;