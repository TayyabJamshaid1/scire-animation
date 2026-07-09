"use client";

import ReactPlayer from "react-player";
import Container from "../WidthAdjustmentContainer";

export default function ShowReel() {
  return (
    <section
      id="showreel"
      className="bg-[rgb(224,224,224)] pb-20 pt-10"
    >
      <Container>

        <div className="flex flex-col items-center">

          <h2 className="text-[48px] font-bold uppercase text-[rgb(66,66,66)]">
            SHOW REEL
          </h2>

          <p className="mt-2 max-w-[430px] text-center text-[16px] leading-6 text-[rgb(33,37,41)]">
            We help to elevate brands, launch products, and create immersive
            live experiences through design, motion graphics and 3d animation.
          </p>

          <div className="mt-8 w-full max-w-[900px] overflow-hidden rounded-sm">
            <ReactPlayer
              src="https://www.youtube.com/watch?v=7LkOk51-DO4"
              width="100%"
              height="500px"
              playing
              muted
              loop
              controls
              playsInline
            />
          </div>

        </div>

      </Container>
    </section>
  );
}