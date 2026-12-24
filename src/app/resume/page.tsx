import { ReactNode } from "react";

export const metadata = { title: "Resume" };

type ResumeSectionProps = {
  sectionTitle: string;
  resumeEntries: ResumeEntry[];
};

type ResumeEntry = {
  id: number;
  organization?: string;
  position?: string;
  timeFrame?: string;
  desc: ReactNode;
};

const entries: ResumeSectionProps[] = [
  {
    sectionTitle: "Education",
    resumeEntries: [
      {
        id: 1,
        organization: "Cal Poly",
        position: "BS in Computer Science",
        timeFrame: "Expected Graduation 2030",
        desc: (
          <p>
            GPA: 4.0 <br /> Relevant Coursework: CSC 1024
          </p>
        ),
      },
    ],
  },
  {
    sectionTitle: "Experience",
    resumeEntries: [
      {
        id: 2,
        organization: "Hack4Impact",
        position: "Software Developer",
        timeFrame: "September 2026 - Present",
        desc: `Working for a nonprofit organization to create meaningful software for clients in the San Luis Obispo area. 
        Working on full stack development with Next.js, MongoDB, and React in small, student-led teams.`,
      },
      {
        id: 3,
        organization: "OUSD Computer Repair",
        position: "Tech Repair Intern",
        timeFrame: "June 2024 - July 2024",
        desc: `Repaired 3000+ computers for students of the Oakland Unified School District over six weeks. 
        Collaborated with fellow interns for efficient task distribution. 
        Tracked and logged parts and computers in spreadsheets to monitor progress goals.`,
      },
    ],
  },
  {
    sectionTitle: "Projects",
    resumeEntries: [
      {
        id: 4,
        organization: "This Website!",
        desc: (
          <p>
            Made a website from scratch using Next.js, React, and TypeScript,
            with Tailwind CSS styling. Used reusable components and deployed
            with Vercel. Come check out the{" "}
            <a
              className="text-blue-600"
              href="https://github.com/speedisparrow/speedisparrow"
              target="_blank"
            >
              GitHub
            </a>
            !
          </p>
        ),
      },
      {
        id: 6,
        organization: "Public Transportation: LA vs SF",
        desc: (
          <p>
            A data analysis and visualization project about public transport.
            Built in Observable Notebook with TypeScript, using VegaLite for
            data visualization. Raw CSV is cleaned up, then mapped to the
            appropriate visual channels to help readers draw their own
            conclusions.{" "}
            <a
              className="text-blue-600"
              href="https://observablehq.com/@kazerouni-calpoly/public-transportation-la-vs-sf"
              target="_blank"
            >
              Linked here!
            </a>
          </p>
        ),
      },
    ],
  },
  {
    sectionTitle: "Skills",
    resumeEntries: [
      {
        id: 5,
        desc: (
          <ul className="list-disc pl-5">
            <li>Languages: C++, TypeScript, Python, HTML, CSS</li>
            <li>
              Frameworks &amp; Tools: React, Node.js, MongoDB, Git, Observable,
              Tailwind
            </li>
            <li>Multimedia production (familiar with Adobe Suite)</li>
          </ul>
        ),
      },
    ],
  },
];

function ResumeSection({ sectionTitle, resumeEntries }: ResumeSectionProps) {
  return (
    <section>
      <h2 className="text-2xl underline">{sectionTitle}</h2>
      {resumeEntries.map((subSection) => (
        <div key={subSection.id}>
          <h3 className="mt-2 mb-0.5 text-xl font-bold">
            {subSection.organization}
          </h3>
          <p className="italic">{subSection.position}</p>
          <div>
            <p className="font-bold text-gray-500">{subSection.timeFrame}</p>
            {subSection.desc}
          </div>
        </div>
      ))}
    </section>
  );
}

export default function Resume() {
  return (
    <div>
      <main className="m-4 flex flex-col gap-6 rounded-xl border-3 bg-white p-10 md:m-20">
        <div className="grid md:grid-cols-3">
          <h1 className="m-1 justify-self-center text-3xl font-bold md:col-start-2">
            Resume
          </h1>
          <a
            href="https://drive.google.com/file/d/1z9qZt2Ro2UuqS9HSeJ-PJqtrZ_BDXSmc/preview"
            target="_blank"
            className="m-1 justify-self-center rounded-xl border bg-gray-100 p-2 transition hover:scale-110 hover:bg-gray-200 md:justify-self-end"
          >
            Download Resume
          </a>
        </div>
        {entries.map((section) => (
          <ResumeSection key={section.sectionTitle} {...section} />
        ))}
      </main>
    </div>
  );
}
