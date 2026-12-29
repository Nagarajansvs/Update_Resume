import { useMemo, useState } from "react";
import SectionHeading from "./SectionHeading.jsx";
import { projects, asset } from "../data.js";

const filters = ["All", "React", "HTML", "WordPress"];
const PAGE = 9;

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [limit, setLimit] = useState(PAGE);

  const list = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter],
  );
  const shown = list.slice(0, limit);

  const choose = (f) => {
    setFilter(f);
    setLimit(PAGE);
  };

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <SectionHeading
          title="Selected projects"
          text="Live websites I’ve built and shipped. Hover a card to scroll the page preview."
        />
        <div className="filter-tabs reveal" role="tablist">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              className={filter === f ? "active" : ""}
              onClick={() => choose(f)}
            >
              {f}
              <span className="count">
                {f === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === f).length}
              </span>
            </button>
          ))}
        </div>

        <div className="project-bento">
          {shown.map((p, i) => (
            <div
              className={`reveal ${i % PAGE === 0 ? "is-featured" : ""}`}
              key={p.title}
              style={{ "--d": `${(i % 3) * 0.1}s` }}
            >
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="project-card fx-card"
              >
                <div className="project-shot">
                  <img
                    src={asset(`projects/${p.img}.webp`)}
                    alt={`${p.title} website screenshot`}
                    loading="lazy"
                  />
                </div>
                <div className="project-body">
                  <div>
                    <h3>{p.title}</h3>
                    <span>
                      {p.type === p.title
                        ? p.category
                        : `${p.type} · ${p.category}`}
                    </span>
                  </div>
                  <i className="bi bi-arrow-up-right" aria-hidden="true" />
                </div>
              </a>
            </div>
          ))}
        </div>

        {limit < list.length && (
          <div className="text-center mt-5">
            <button
              className="btn btn-line"
              onClick={() => setLimit((l) => l + PAGE)}
            >
              Load more projects <i className="bi bi-chevron-down ms-2" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
