"use client";

import Container from "../WidthAdjustmentContainer";
import ServiceCard from "./ServiceCard";

const services = [
  {
    title: "3D Modeling & Rigging",
    description:
      "Creating detailed, production-ready characters and assets.",
    image:
      "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=399,h=424,fit=crop,trim=0;132.98701298701297;168.45021645021646;150.71861471861473/A85eWo3LbOcBv1Qw/wire_frame-AE0Pl1bGxqUX5QqX.jpg",
  },
  {
    title: "Character Animation",
    description:
      "Bringing characters to life with expressive, cinematic movement.",
    image:
      "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=400,h=424,fit=crop,trim=0;379.8311218335344;97.33905579399142;613.751507840772/A85eWo3LbOcBv1Qw/chase_animation_sequence.0132-A0xl5BBWB8hyja0k.png",
  },
  {
    title: "Motion Design",
    description:
      "Designing sleek, animated visuals for branding and storytelling.",
    image:
      "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=400,h=424,fit=crop,trim=25.324675324675322;440.64935064935065;38.83116883116883;54.02597402597402/A85eWo3LbOcBv1Qw/unseen42-Yg2jNaP3nOHBOobg.jpg",
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <h2 className="text-center text-[48px] font-bold text-[#424242]">
          OUR SERVICES
        </h2>

        <p className="mt-2 text-center text-[18px] text-black">
          From concept to final frame, we animate with purpose
        </p>

        <div className="mt-12 flex justify-center gap-6">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </Container>
    </section>
  );
}