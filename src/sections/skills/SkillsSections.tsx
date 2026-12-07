import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { type skill } from "../../data/skills";

interface SkillsSectionsProps {
  skills: skill[];
}

export const SkillsSections = ({ skills }: SkillsSectionsProps) => {
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
    },
    [
      AutoScroll({
        speed: 1,
        startDelay: 0,
        stopOnInteraction: false,
        stopOnMouseEnter: false,
      }),
    ],
  );

  return (
    <section className="stack border-border border border-b py-5">
      <h2 className="text-secondary-text px-3.75 pb-5 uppercase">
        Mi stack, mis herramientas
      </h2>
      <div className="overflow-hidden" ref={emblaRef}>
        <ul className="flex">
          {skills.map((skill) => (
            <li
              key={skill.id}
              className="flex min-w-0 flex-[0_0_33.333%] items-center gap-2 px-2 sm:flex-[0_0_25%] md:flex-[0_0_16.6667%]"
            >
              <img
                src={skill.image}
                alt={skill.name}
                className="size-10 shrink-0"
              />
              <p className="hover:text-lime">
                <strong>{skill.name}</strong>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
