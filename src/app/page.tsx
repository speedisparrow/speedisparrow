import Image from "next/image";

export default function Home() {
  return (
      <main>
        <h1 className="text-3xl font-bold text-center md:m-10">About Me</h1>
        <div className="flex flex-col md:flex-row justify-between m-4 md:mx-20 p-10 border-3 rounded-xl bg-white">
          <div className="self-center p-5">
            <Image
              width={200}
              height={200}
              src="/profilePic.webp"
              alt="me"
            />
          </div>
          <p className="self-center p-5 md:w-6/10">
              First year Computer Science student at Cal Poly. Currently
              learning to build full-stack web applications with React, Next.js,
              and MongoDB through Hack4Impact.
          </p>
        </div>
      </main>
  );
}

