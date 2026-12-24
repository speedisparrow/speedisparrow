import Link from "next/link";

const directory = [
  {
    name: "Home",
    link: "/",
  },
  {
    name: "Portfolio",
    link: "/portfolio",
  },
  {
    name: "Resume",
    link: "/resume",
  },
  {
    name: "Contact",
    link: "/contact",
  },
];

export default function Navbar() {
  const listDirectory = directory.map((navItem) => (
    <li key={navItem.link} className="flex">
      <Link
        href={navItem.link}
        className="flex w-20 items-center justify-center p-1 transition hover:scale-110 hover:bg-white hover:text-black focus-visible:scale-110 focus-visible:bg-white focus-visible:text-black active:scale-110 active:bg-white active:text-black"
      >
        {navItem.name}
      </Link>
    </li>
  ));
  return (
    <nav className="flex w-screen flex-col justify-between bg-black text-white sm:h-15 sm:flex-row">
      <Link
        href="/"
        className="justify-start self-center px-5 text-xl font-bold"
      >
        Steven
      </Link>
      <ul className="flex justify-center">{listDirectory}</ul>
    </nav>
  );
}
