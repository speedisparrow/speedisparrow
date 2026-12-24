import Image from "next/image";

export default function Home() {
  return (
    <main>
      <h1 className="text-center text-3xl font-bold md:m-10">About Me</h1>
      <div className="m-4 flex flex-col justify-between minh-3/5 rounded-xl border-3 bg-white p-10 md:mx-20 md:flex-row">
        <div className="self-center p-5">
          <Image width={200} height={200} src="/profilePic.webp" alt="me" />
        </div>
        <p className="self-center p-5 md:w-6/10">
          First year Computer Science student at Cal Poly. Currently learning to
          build full-stack web applications with React, Next.js, and MongoDB
          through Hack4Impact.
        </p>
      </div>
    </main>
  );
}
