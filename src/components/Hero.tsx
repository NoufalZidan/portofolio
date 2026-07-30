const Hero = () => {
  return (
    <div className="py-12 px-8 max-w-[1440px] w-full mx-auto">
      <h1 className="text-[7.2vw] md:text-[7.2vw] lg:text-[6.2vw] font-bebas leading-none text-center font-black uppercase text-brutalLight whitespace-nowrap tracking-tighter">
        SOFTWARE ENGINEER
      </h1>
      <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-12 mt-4 text-left">
        <p className="text-brutalLight font-medium text-sm max-w-sm">
          Full-stack Developer & Informatics student at Unsoed. Crafting robust web apps with React & NestJS.
        </p>
        <p className="text-brutalLight font-medium text-sm max-w-sm">
          Building web applications. Specialized in React, NextJS, NestJS, and MySQL.
        </p>
        <div className="flex-shrink-0">
          <a href="#contact" className="text-brutalLight font-bold text-sm underline uppercase hover:text-softLight transition-colors">
            get in touch &rarr;
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
