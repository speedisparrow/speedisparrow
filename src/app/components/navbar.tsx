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
        className="p-1 flex items-center transition w-20 justify-center 
        hover:scale-110 hover:text-black hover:bg-white
        active:scale-110 active:text-black active:bg-white
        focus-visible:scale-110 focus-visible:text-black focus-visible:bg-white"
      >
        {navItem.name}
      </Link>
    </li>
  ));
  return (
    <nav className="flex bg-black text-white w-screen justify-between h-15">
      <Link
        href="/"
        className="self-center justify-start px-5 font-bold text-xl"
      >
        Steven
      </Link>
      <ul className="flex">{listDirectory}</ul>
    </nav>
  );
}
