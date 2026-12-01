"use client";
import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { PROJECTS, WORK_TRACKS, type WorkTrack } from "@/lib/portfolio";

export default function WorkExplorer({
  compact = false,
  defaultTrack = "leadership",
}: {
  compact?: boolean;
  defaultTrack?: WorkTrack;
}) {
  const [active, setActive] = useState<WorkTrack>(defaultTrack);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const readTrack = () => {
      const track = new URLSearchParams(window.location.search).get("track");
      setActive(
        WORK_TRACKS.some((item) => item.id === track)
          ? (track as WorkTrack)
          : defaultTrack,
      );
    };
    readTrack();
    window.addEventListener("popstate", readTrack);
    return () => window.removeEventListener("popstate", readTrack);
  }, [defaultTrack]);
  const select = (track: WorkTrack) => {
    setActive(track);
    if (!compact) {
      const url = new URL(window.location.href);
      url.searchParams.set("track", track);
      window.history.pushState(null, "", url);
    }
  };
  const track = WORK_TRACKS.find((item) => item.id === active)!;
  const matches = PROJECTS.filter(
    (project) => active === "all" || project.tracks.includes(active),
  );
  const shown = compact ? matches.slice(0, 4) : matches;
  return (
    <div className="work-explorer">
      <div
        className="work-tabs"
        role="tablist"
        aria-label="Explore work by focus"
      >
        {WORK_TRACKS.map((item, index) => (
          <button
            key={item.id}
            ref={(el) => {
              buttons.current[index] = el;
            }}
            id={`${id}-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={active === item.id}
            aria-controls={`${id}-panel`}
            tabIndex={active === item.id ? 0 : -1}
            onClick={() => select(item.id)}
            onKeyDown={(event) => {
              let next = index;
              if (event.key === "ArrowRight")
                next = (index + 1) % WORK_TRACKS.length;
              else if (event.key === "ArrowLeft")
                next = (index - 1 + WORK_TRACKS.length) % WORK_TRACKS.length;
              else if (event.key === "Home") next = 0;
              else if (event.key === "End") next = WORK_TRACKS.length - 1;
              else return;
              event.preventDefault();
              select(WORK_TRACKS[next].id);
              buttons.current[next]?.focus();
            }}
          >
            {item.label}
            <span>
              {item.id === "all"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.tracks.includes(item.id)).length}
            </span>
          </button>
        ))}
      </div>
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        tabIndex={0}
      >
        <div className="track-intro">
          <h3>{track.title}</h3>
          <p>{track.description}</p>
        </div>
        <div className="project-grid">
          {shown.map((project) => (
            <article
              key={project.id}
              className={`project-card ${project.id === "virtual-data-scientist" ? "project-featured" : ""}`}
            >
              <p className="project-context">{project.context}</p>
              <h4>
                <Link href={project.href}>{project.title}</Link>
              </h4>
              <p>{project.description}</p>
              <ul
                className="project-skills"
                aria-label="Methods and technologies"
              >
                {project.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <Link className="text-link project-link" href={project.href}>
                Explore the work
                <span className="sr-only">: {project.title}</span>
              </Link>
            </article>
          ))}
        </div>
        {compact && (
          <Link
            className="text-link browse-work"
            href={`/portfolio?track=${active}`}
          >
            View all {matches.length} projects in this focus
          </Link>
        )}
      </div>
    </div>
  );
}
