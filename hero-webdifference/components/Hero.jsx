import Image from "next/image";
import { FaArrowDown, FaCalendarAlt } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-[#121212] text-white px-4">
      <div className="text-center max-w-4xl space-y-8">
        <div className="inline-flex items-center gap-3 bg-white text-black px-6 py-3 rounded-full shadow-md">
          <span className="text-green-500 text-xl">
          <Image
            src="/assets/logo.png"
            alt="logo"
            width={40}
            height={40}
          />
          </span>
          <span className="font-semibold uppercase tracking-wide">
            CRÉER UN SITE WEB <span className="underline">VRAIMENT</span><span> UNIQUE</span>
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Votre <span className="text-green-400">site</span> doit{" "}
          <span className="text-green-400">donner envie</span> de{" "} <br />
          <span className="text-green-400">rester</span>, pas de{" "}
          <span className="line-through decoration-black text-green-400">revenir</span>{" "}
          <span className="line-through decoration-black">en{" "}</span> <br />
          <span className="line-through decoration-black text-green-400">arrière</span>.
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Design moderne, SEO solide, Suivi complet : <br />on construit un site qui
          retient vos visiteurs et vous apporte des résultats.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 relative">

          <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-black font-semibold px-6 py-3 rounded-xl transition">
            <FaCalendarAlt />
            Prendre RDV
          </button>

          <button className="flex items-center gap-2 border border-green-500 text-green-400 px-6 py-3 rounded-xl hover:bg-green-500 hover:text-black transition">
            Découvrir nos projets
            <FaArrowDown />
          </button>
          <Image
            src="/assets/click.png"
            alt=""
            width={120}
            height={120}
            className="absolute -bottom-10 left-42 hidden sm:block"
          />
        </div>

      </div>
    </section>
  );
}
