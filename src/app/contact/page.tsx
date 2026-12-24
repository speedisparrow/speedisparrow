import Image from "next/image";

export const metadata = { title: "Contact" };

type ContactLinkProp = {
  label: string;
  href: string;
  imageSrc: string;
  background: string;
};

const contactLinks: ContactLinkProp[] = [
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

function ContactLink({ label, href, imageSrc, background }: ContactLinkProp) {
  // spread each object into this function to return this as jsx
  return (
    <a
      href={href}
      className={`flex items-center gap-1 ${background} justify-center rounded-xl border-2 p-0.5`}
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
      <h1 className="m-10 text-center text-3xl font-bold">My Contacts!</h1>
      <div className="mx-10 mb-20 flex flex-col gap-4 justify-self-center rounded-xl border-3 bg-white p-10 md:mx-20">
        <p>Check out what I&apos;m up to, or shoot me a message!</p>
        <div className="grid gap-2 sm:grid-cols-3">
          {contactLinks.map((link) => (
            <ContactLink key={link.label} {...link} />
          ))}
        </div>
      </div>
    </main>
  );
}
