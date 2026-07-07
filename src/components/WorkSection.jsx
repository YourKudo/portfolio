import { useMemo, useState } from "react";
import WorkCard from "./WorkCard";
import { categories, projects } from "../data/projects";

function WorkSection() {
  const [activeCategory, setActiveCategory] = useState("Product");

  const filteredProjects = useMemo(
    () => projects.filter((project) => project.type === activeCategory),
    [activeCategory]
  );

  return (
    <section id="work" className="bg-transparent px-6 py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-3xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-white/35">
            Selected Work
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
            projects i&apos;ve been building
          </h2>
          <p className="mt-5 text-base leading-8 text-white/65 sm:text-lg">
            A selection of products and systems I&apos;ve built, focusing on impact,
            execution, and product thinking.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((category) => {
            const isActive = category === activeCategory;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-white text-neutral-950 shadow-[0_14px_28px_rgba(255,255,255,0.12)]"
                    : "border border-white/10 bg-white/6 text-white/72 backdrop-blur-sm hover:bg-white/10 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-12 space-y-10 sm:space-y-12">
          {filteredProjects.map((project) => (
            <WorkCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WorkSection;
