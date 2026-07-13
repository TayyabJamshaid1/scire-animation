import Image from "next/image";

interface ServiceCardProps {
  image: string;
  title: string;
  description: string;
}

export default function ServiceCard({
  image,
  title,
  description,
}: ServiceCardProps) {
  return (
    <div className="w-[185px]">

      {/* IMAGE */}

      <div className="relative h-[140px] overflow-hidden rounded-t-[4px]">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      {/* CONTENT */}

      <div className="relative bg-[#071626] px-3 pb-4 pt-2">

        {/* HEXAGON */}

        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <svg
            width="42"
            height="48"
            viewBox="0 0 78 90"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#33D8EA"
              d="M39 0L77.9711 22.5V67.5L39 90L0.0288582 67.5V22.5L39 0Z"
            />
          </svg>
        </div>

        <div className="pt-8 text-center">

          <h3
            className="
              text-white
              text-[13px]
              font-semibold
              leading-5
            "
          >
            {title}
          </h3>

          <p
            className="
              mt-3
              text-[9px]
              leading-[16px]
              text-[#E4E4E4]
              px-2
            "
          >
            {description}
          </p>

        </div>

      </div>

      {/* BOTTOM */}

      <svg
        width="185"
        height="18"
        viewBox="0 0 185 18"
        preserveAspectRatio="none"
        className="block w-full"
      >
        <path
          d="M0 0H185L92.5 18L0 0Z"
          fill="#071626"
        />
      </svg>
    </div>
  );
}