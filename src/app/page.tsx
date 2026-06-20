import Header from "@/components/header";
import Hero from "@/components/hero";
import Story from "@/components/story";
import Menu from "@/components/menu";
import Gallery from "@/components/gallery";
import Location from "@/components/location";
import Reservation from "@/components/reservation";
import Footer from "@/components/footer";
import FloatingParticles from "@/components/floating-particles";
import ScrollProgress from "@/components/scroll-progress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <FloatingParticles count={20} />
      <Header />
      <main>
        <Hero />
        <Story />
        <Menu />
        <Gallery />
        <Location />
        <Reservation />
      </main>
      <Footer />
    </>
  );
}
