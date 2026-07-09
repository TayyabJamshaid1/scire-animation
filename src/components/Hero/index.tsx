import Image from "next/image";
import Container from "../WidthAdjustmentContainer";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      {/* Background */}

      <Image
        src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/A85eWo3LbOcBv1Qw/unseen39-AQExl44ErQFqoexX.jpg"
        alt="Hero"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-black/45" />

      {/* Content */}

<Container className="absolute inset-0 flex  items-end pb-13">
  <div className="flex flex-col items-start ">
  
        <p className="text-white uppercase tracking-wide text-[18px] font-light">
          WELCOME TO
        </p>

        <h1 className="mt-2 text-white text-[60px] font-bold uppercase leading-none">
          SCIRE ANIMATIONS
        </h1>

        <button
          className="
          bg-[#6868C8]
hover:bg-[#5b5bb5]
          mt-7
          rounded-full
          px-7
          py-3
          text-white
          text-lg
          font-medium
          transition
        "
        >
          Get Started
        </button>
        </div>
      </Container>
    </section>
  );
}
