import { ReactNode } from "react";
import Image from "next/image";

type Projects = {
  image: ReactNode;
  link: string | null;
  title: string;
  desc: ReactNode;
};
const projects: Projects[] = [
  {
    image: (
      <Image
        src="/portfolioMyWeb.png"
        width={1686}
        height={1186}
        alt="github-preview"
        className="w-full h-full object-contain p-4"
      />
    ),
    link: "https://github.com/speedisparrow/speedisparrow",
    title: "This Website",
    desc: (
      <p>
        Made with Next.js, React, and Typescript, with Tailwind CSS styling.
        Used reusable components and deployed with Vercel.
      </p>
    ),
  },
  {
    image: (
      <Image
        src="/portfolioPTLAvSF.png"
        width={1520}
        height={920}
        alt="VegaLite Chart Preview"
        className="w-full h-full object-contain p-4"
      />
    ),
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
    image: (
      <Image
        src="/portfolioWCT.svg"
        width={200}
        height={200}
        alt="WCT Logo"
        className="w-full h-full object-contain p-4"
      />
    ),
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
    image: (
      <Image
        src="/LinkedIn_icon.webp"
        width={200}
        height={200}
        alt="githu-icon"
        className="w-full h-full object-contain p-4"
      />
    ),
    link: null,
    title: "And More...",
    desc: "sixteen",
  },
];
export default function Portfolio() {
  return (
    <>
      <h1 className="font-bold text-3xl col-start-2 self-center m-3">
        Projects
      </h1>
      <hr className="flex self-center w-3/5 border-t-3 border-black"/>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 m-5">
        {projects.map((proj) => (
          <div
            key={proj.title}
            className="flex flex-col items-center bg-white border-2 rounded-xl"
          >
            <a href={proj.link} className="flex justify-center items-center w-full h-48" target="_blank">
              {proj.image}
            </a>
            <p className="font-bold text-center mx-5">{proj.title}</p>
            <div className="m-5">{proj.desc}</div>
          </div>
        ))}
      </div>
    </>
  );
}
