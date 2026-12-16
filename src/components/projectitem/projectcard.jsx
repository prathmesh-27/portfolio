import React from "react";
import { FaGithub } from "react-icons/fa";
import { Badge, Button } from "../ui/Primitives";

export const ProjectCard = ({ item, idx = 0 }) => {
  const num = item.index || `0${idx + 3}`;

  return (
    <li className="editorial-frame editorial-frame-red group flex flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex items-center justify-between border-b-[2px] border-border pb-3">
          <span className="font-display text-2xl leading-none text-primary">
            {num}
          </span>

          {item?.glink && (
            <a
              href={item.glink}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${item.title} on GitHub`}
              className="flex min-h-[44px] min-w-[44px] items-center justify-center border-[2px] border-border bg-page text-text transition hover:bg-primary hover:border-primary hover:text-white"
            >
              <FaGithub size={17} />
            </a>
          )}
        </div>

        <h3 className="mt-4 font-display text-xl uppercase leading-snug text-text transition-colors group-hover:text-primary">
          {item?.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-text-muted">
          {item?.description}
        </p>
      </div>

      <div className="mt-5">
        {item?.tags?.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <li key={tag}>
                <Badge tone="neutral">{tag}</Badge>
              </li>
            ))}
          </ul>
        )}

        {item?.glink && (
          <Button
            variant="outline"
            href={item.glink}
            target="_blank"
            rel="noreferrer"
            className="mt-5 w-full"
          >
            Inspect Project ↗
          </Button>
        )}
      </div>
    </li>
  );
};
