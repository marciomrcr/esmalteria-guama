import Image from "next/image";

export function Sobre() {
  return (
    <>
      <section className="flex flex-col md:flex-row items-center justify-center gap-10 max-md:px-4">
        <div className="relative shadow-2xl shadow-indigo-600/40 rounded-2xl overflow-hidden shrink-0">
          <Image
            className="max-w-md w-full object-cover rounded-2xl"
            src="/sobre.jpg"
            width={500}
            height={500}
            alt="Imagem da Joy"
          />
        </div>
        <div className="text-sm text-pink-100 max-w-lg">
          <h1 className="text-xl uppercase font-semibold text-pink-200">
            ESmalteria Guamá
          </h1>
          <div className="w-24 h-[3px] rounded-full bg-gradient-to-r from-indigo-600 to-[#DDD9FF]"></div>
          <p className="mt-8">
            PrebuiltUI helps you build faster by transforming your design vision
            into fully functional, production-ready UI components.{" "}
          </p>
          <p className="mt-4">
            Whether you&apos;re launching a SaaS app, landing page, or
            dashboard, our collection of Tailwind CSS components is crafted to
            boost your development speed and improve user experience.
          </p>
          <p className="mt-4">
            From UI design systems to automation-ready layouts, PrebuiltUI
            empowers you to build beautifully and scale effortlessly.
          </p>
        </div>
      </section>
    </>
  );
}
