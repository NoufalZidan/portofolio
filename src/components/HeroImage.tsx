import gridBg from "../assets/grid-bg.png";
import fotoProfil from "../assets/foto-zidan.png";
import logoReact from "../assets/React.png";
import logoNext from "../assets/Next.js.png";
import logoNest from "../assets/Nest.js.png";
import logoMySQL from "../assets/MySQL.png";
import logoCpp from "../assets/C++ (CPlusPlus).png";
import logoTS from "../assets/TypeScript.png";

const HeroImage = () => {
  return (
    <>
      <div className="w-full pb-24 mt-12 overflow-hidden">
        <div
          className="relative w-[95%] lg:w-[85%] h-[600px] lg:h-[700px] bg-brutalLight rounded-r-[100px] lg:rounded-r-[250px]"
          style={{
            backgroundImage: `url(${gridBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-3/4 md:w-1/2 h-full flex items-end justify-center">
            <img
              src={fotoProfil}
              alt="Zidan"
              className="
      w-full h-auto max-h-[90%] object-contain object-bottom
      grayscale contrast-125 
      drop-shadow-[10px_10px_0px_#141414]
    "
            />
          </div>

          {/* 1. React - Kiri Atas */}
          <div className="absolute top-4 left-2 md:top-16 md:left-20 bg-white p-3 md:p-5 rounded-full border-4 border-brutalDark shadow-[6px_6px_0px_0px_#141414] rotate-[-10deg] flex items-center justify-center hover:-translate-y-2 transition-transform z-10">
            <img
              src={logoReact}
              alt="React"
              className="w-12 h-12 md:w-20 md:h-20 object-contain"
            />
          </div>

          {/* 2. C++ - Kiri Tengah */}
          <div className="absolute top-[22%] left-1 md:top-1/2 md:-translate-y-1/2 md:left-12 bg-[#c4b5fd] p-3 md:p-5 rounded-2xl border-4 border-brutalDark shadow-[6px_6px_0px_0px_#141414] rotate-[5deg] flex items-center justify-center hover:-translate-y-2 transition-transform z-10">
            <img
              src={logoCpp}
              alt="C++"
              className="w-12 h-12 md:w-20 md:h-20 object-contain"
            />
          </div>

          {/* 3. MySQL - Kiri Bawah */}
          <div className="absolute bottom-8 left-2 md:bottom-24 md:left-24 bg-[#fde047] p-3 md:p-5 rounded-full border-4 border-brutalDark shadow-[6px_6px_0px_0px_#141414] rotate-[-15deg] flex items-center justify-center hover:-translate-y-2 transition-transform z-10">
            <img
              src={logoMySQL}
              alt="MySQL"
              className="w-12 h-12 md:w-20 md:h-20 object-contain"
            />
          </div>

          {/* 4. NextJS - Kanan Atas */}
          <div className="absolute top-8 right-2 md:top-24 md:right-32 bg-white p-3 md:p-5 rounded-2xl border-4 border-brutalDark shadow-[6px_6px_0px_0px_#141414] rotate-[12deg] flex items-center justify-center hover:-translate-y-2 transition-transform z-10">
            <img
              src={logoNext}
              alt="NextJS"
              className="w-12 h-12 md:w-20 md:h-20 object-contain"
            />
          </div>

          {/* 5. TypeScript - Kanan Tengah */}
          <div className="absolute top-[35%] right-1 md:top-1/2 md:-translate-y-1/2 md:right-16 bg-[#fbcfe8] p-3 md:p-5 rounded-full border-4 border-brutalDark shadow-[6px_6px_0px_0px_#141414] rotate-[-8deg] flex items-center justify-center hover:-translate-y-2 transition-transform z-10">
            <img
              src={logoTS}
              alt="TypeScript"
              className="w-12 h-12 md:w-20 md:h-20 object-contain"
            />
          </div>

          {/* 6. NestJS - Kanan Bawah */}
          <div className="absolute bottom-10 right-2 md:bottom-20 md:right-24 bg-white p-3 md:p-5 rounded-2xl border-4 border-brutalDark shadow-[6px_6px_0px_0px_#141414] rotate-[10deg] flex items-center justify-center hover:-translate-y-2 transition-transform z-10">
            <img
              src={logoNest}
              alt="NestJS"
              className="w-12 h-12 md:w-20 md:h-20 object-contain"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroImage;
