import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import About from "@/src/components/About";
import ShowReel from "@/src/components/ShowReel";
import Services from "@/src/components/Services";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About/>
      <ShowReel />
      <Services />
      <div style={{ height: "2000px" }}>
        ssdsddsd
      </div>
    </>
  );
}