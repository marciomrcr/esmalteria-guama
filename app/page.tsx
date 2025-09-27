import Footer from "@/components/footer";
import HeroCarousel from "@/components/hero-carousel";
import Navigation from "@/components/navigation";
import PageLoader from "@/components/page-loader";
import { Produtos } from "@/components/produtos";
import { Sobre } from "@/components/Sobre";
import contentData from "@/data/content.json";

export default function Home() {
  return (
    <>
      <PageLoader />
      <main className="min-h-screen bg-pink-700">
        <Navigation />
        <section id="hero">
          <HeroCarousel slides={contentData.hero.slides} />
        </section>

        <section id="locacoes">
          <Produtos produtos={contentData.produtos} />
        </section>

        <section id="sobre">
          <Sobre />
        </section>

        <Footer />
      </main>
    </>
  );
}
