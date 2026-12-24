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
      <h1 className="font-bold text-3xl self-center m-3">Projects</h1>
      <hr className="self-center w-3/5 border-t-3 border-black" />
      <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 m-5">
        {projects.map((proj) => (
          <article
            key={proj.title}
            className="flex flex-col items-center bg-white border-2 rounded-xl"
          >
            <a href={proj.link} className="w-full h-48" target="_blank">
              <Image
                src={proj.imageSrc}
                width={proj.width}
                height={proj.height}
                alt={proj.imageAlt}
                className="w-full h-full object-contain p-4"
              />
            </a>
            <h2 className="font-bold text-center mx-5">{proj.title}</h2>
            <div className="m-5">{proj.desc}</div>
          </article>
        ))}
      </div>
    </main>
  );
}
