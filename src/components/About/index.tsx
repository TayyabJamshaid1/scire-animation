import Image from "next/image";
import Container from "../WidthAdjustmentContainer";

export default function About() {
  return (
    <section id="about" className="bg-white py-32">
      <Container>
        <div className="w-full flex flex-col gap-20 lg:gap-[7%] lg:flex-row items-center justify-center ">
          {/* Left Side */}

          <div className="w-full lg:basis-[58%] ">
            <div className=" flex items-center gap-3 pb-2">
              <div className="h-[1px] w-5 bg-[#284B8C]" />

              <p className="text-[15px] font-bolder uppercase tracking-[2px] text-[#061B2F]">
                About Me
              </p>
            </div>

            <p className=" text-[20px]  text-[#4b4b4b] font-normal">
              I’m Muneeb, a 3D animator and motion designer. I’ve grown through
              every phase of my creative journey—from motion design to cinematic
              character animation. With 100+ projects delivered globally, I
              bring ideas to life with precision, storytelling, and technical
              craft.
            </p>
          </div>

          {/* Right Side */}

          <div className="w-full lg:basis-[35%] flex justify-center lg:justify-end">
            <Image
              src="/Profile.jpeg"
              alt="Profile"
              width={367}
              height={423}
              className="rounded-[48px] object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
