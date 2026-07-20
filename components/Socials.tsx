import { Github, Linkedin, Facebook, Instagram, Mail } from "lucide-react";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Dlcasio",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/dhanloyd-casio-444636201",
    icon: Linkedin,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/dyolnhadcasio/",
    icon: Facebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/______loyddddddd/",
    icon: Instagram,
  },
  {
    label: "Email",
    href: "mailto:dlcasio98@gmail.com",
    icon: Mail,
  },
];

export default function Socials({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {socials.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel="noopener noreferrer"
          aria-label={label}
          className="text-muted hover:text-accent transition-colors"
        >
          <Icon size={20} strokeWidth={1.75} />
        </a>
      ))}
    </div>
  );
}