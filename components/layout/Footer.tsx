import Image from "next/image";
import Link from "next/link";
import { IconLinkedin, IconGithub, IconYoutube, IconInstagram } from "@/components/ui/SocialIcons";
import { Container } from "@/components/ui/Container";
import { SITE, CONTACT, SOCIAL, FOOTER_LINKS } from "@/lib/constants";

const socialLinks = [
  { href: SOCIAL.linkedin, label: "LinkedIn", icon: IconLinkedin },
  { href: SOCIAL.github, label: "GitHub", icon: IconGithub },
  { href: SOCIAL.youtube, label: "YouTube", icon: IconYoutube },
  { href: SOCIAL.instagram, label: "Instagram", icon: IconInstagram },
];

export function Footer() {
  return (
    <footer className="border-t border-border-soft bg-bg-deep">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/logo/nexora-logo-horizontal-white.png"
              alt="Nexora Systems"
              width={168}
              height={48}
              className="h-9 w-auto"
            />
            <p className="mt-5 max-w-xs text-sm text-paper-muted">{SITE.claim}</p>
            <p className="mt-4 max-w-xs text-sm text-paper-muted">{SITE.description}</p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-border-soft text-paper-muted transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Icon aria-hidden className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper-muted">Leistungen</h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.leistungen.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-paper-muted hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper-muted">Unternehmen</h3>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.unternehmen.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-paper-muted hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper-muted">Kontakt</h3>
            <ul className="mt-4 space-y-3 text-sm text-paper-muted">
              <li>{CONTACT.address.line2}</li>
              <li>{CONTACT.address.line3}</li>
              <li>
                <a href={CONTACT.phoneHref} className="hover:text-paper">{CONTACT.phone}</a>
              </li>
              <li>
                <a href={CONTACT.emailHref} className="hover:text-paper">{CONTACT.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border-soft pt-8 text-sm text-paper-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6">
            {FOOTER_LINKS.rechtliches.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-paper">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
