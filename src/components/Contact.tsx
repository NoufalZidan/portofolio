const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-6 md:px-12 max-w-[1440px] mx-auto mb-20"
    >
      <div className="bg-brutalLight p-8 md:p-16 border-4 border-brutalDark shadow-[12px_12px_0px_0px_#141414] rounded-3xl text-center">
        <h2 className="text-5xl md:text-7xl font-black text-brutalDark mb-6 uppercase">
          Let's Talk
        </h2>
        <p className="text-brutalDark font-bold text-xl md:text-2xl mb-10 max-w-2xl mx-auto">
          Got a project in mind, need a developer, or just want to chat about
          tech? My inbox is always open.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          <a
            href="mailto:zidannoufal0@gmail.com"
            className="bg-brutalDark text-brutalLight font-black text-xl md:text-3xl uppercase px-10 py-5 border-4 border-brutalDark shadow-[8px_8px_0px_0px_#141414] hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all"
          >
            Send Email
          </a>
          <a
            href="https://github.com/NoufalZidan"
            target="_blank"
            rel="noreferrer"
            className="bg-brutalLight text-brutalDark font-black text-xl md:text-3xl uppercase px-10 py-5 border-4 border-brutalDark shadow-[8px_8px_0px_0px_#141414] hover:bg-brutalDark hover:text-brutalLight hover:shadow-none hover:translate-x-2 hover:translate-y-2 transition-all"
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
