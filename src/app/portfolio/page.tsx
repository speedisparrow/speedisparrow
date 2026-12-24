import { ReactNode } from "react";
import Image from "next/image";

export const metadata = { title: "Portfolio" };

type Project = {
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  link?: string;
  title: string;
  desc: ReactNode;
};

const projects: Project[] = [
  {
    imageSrc: "/portfolioMyWeb.png",
    width: 1686,
    height: 1186,
    imageAlt: "github-preview",
    link: "https://github.com/speedisparrow/speedisparrow",
    title: "This Website",
    desc: (
      <p>
        Made with Next.js, React, and TypeScript, with Tailwind CSS styling.
        Used reusable components and deployed with Vercel.
      </p>
    ),
  },
  {
    imageSrc: "/portfolioPTLAvSF.png",
    width: 1520,
    height: 920,
    imageAlt: "VegaLite Chart Preview",
    link: "https://observablehq.com/@kazerouni-calpoly/public-transportation-la-vs-sf",
    title: "Public Transportation: LA vs SF",
    desc: (
      <p>
        A data analysis and visualization project about public transport. Built
        in Observable Notebook with TypeScript, using VegaLite for data
        visualization, to help readers draw their own conclusions.
      </p>
    ),
  },
  {
    imageSrc: "/portfolioWCT.svg",
    width: 200,
    height: 200,
    imageAlt: "WCT Logo",
    link: "https://archive.newwct.workers.dev/",
    title: "Witch Cult Translations Archive",
    desc: (
      <p>
        An archive of the now defunct WCT website, which provided fan
        translations of the Re:Zero webnovel. Mirrored with wget and cleaned up
        by me.
      </p>
    ),
  },
  {
    imageSrc: "/LinkedIn_icon.webp",
    width: 200,
    height: 200,
    imageAlt: "githu-icon",
    title: "And More...",
    desc: "",
  },
];
export default function Portfolio() {
  return (
    <main className="flex flex-col">
      <h1 className="m-3 self-center text-3xl font-bold">Projects</h1>
      <hr className="w-3/5 self-center border-t-3 border-black" />
      <div className="m-5 grid gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {projects.map((proj) => (
          <article
            key={proj.title}
            className="flex flex-col items-center rounded-xl border-2 bg-white"
          >
            <a href={proj.link} className="h-48 w-full" target="_blank">
              <Image
                src={proj.imageSrc}
                width={proj.width}
                height={proj.height}
                alt={proj.imageAlt}
                className="h-full w-full object-contain p-4"
              />
            </a>
            <h2 className="mx-5 text-center font-bold">{proj.title}</h2>
            <div className="m-5">{proj.desc}</div>
          </article>
        ))}
      </div>
    </main>
  );
}
