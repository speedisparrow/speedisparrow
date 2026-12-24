import Image from "next/image";

export const metadata = { title: "Contact" };

type contactLinkProp = {
  label: string;
  href: string;
  imageSrc: string;
  background: string;
};

const contactLinks: contactLinkProp[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/speedisparrow/",
    imageSrc: "/instagram.svg",
    background: "bg-purple-100",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/steven-mossman510/",
    imageSrc: "/LinkedIn_icon.webp",
    background: "bg-blue-100",
  },
  {
    label: "Email",
    href: "mailto:srmossma@calpoly.edu",
    imageSrc: "/email.svg",
    background: "bg-red-100",
  },
];

function ContactLink({ label, href, imageSrc, background }: contactLinkProp) {
  // spread each object into this function to return this as jsx
  return (
    <a
      href={href}
      className={`flex items-center gap-1 ${background} border-2 rounded-xl p-0.5 justify-center`}
      target="_blank"
    >
      <Image
        src={imageSrc}
        width={20}
        height={20}
        alt=""
        className="scale-[0.8]"
      />
      <span>{label}</span>
    </a>
  );
}

export default function Contact() {
  return (
    <main>
      <h1 className="text-3xl font-bold text-center m-10">My Contacts!</h1>
      <div className="flex flex-col justify-self-center gap-4 mx-10 md:mx-20 mb-20 p-10 border-3 rounded-xl bg-white">
        <p>Check out what I&apos;m up to, or shoot me a message!</p>
        <div className="grid sm:grid-cols-3 gap-2">
          {contactLinks.map((link) => (
            <ContactLink key={link.label} {...link} />
          ))}
        </div>
      </div>
    </main>
  );
}
