import Image from "next/image";
import Link from "next/link";
import { IconLinkedin, IconGithub, IconYoutube, IconInstagram } from "@/components/ui/SocialIcons";
import { Container } from "@/components/ui/Container";
import { SITE, CONTACT, SOCIAL } from "@/lib/constants";
import { localizeHref, type Locale } from "@/lib/i18n";
import { getServices } from "@/data/services";
import type { Dictionary } from "@/types/dictionary";

const socialLinks = [
  { href: SOCIAL.linkedin, label: "LinkedIn", icon: IconLinkedin },
  { href: SOCIAL.github, label: "GitHub", icon: IconGithub },
  { href: SOCIAL.youtube, label: "YouTube", icon: IconYoutube },
  { href: SOCIAL.instagram, label: "Instagram", icon: IconInstagram },
];

export function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const services = getServices(lang);

  return (
    <footer className="border-t border-border-soft bg-bg-deep">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/logo/nexora-logo-horizontal-white.png"
              alt={dict.meta.titleSuffix}
              width={168}
              height={48}
              className="h-9 w-auto"
            />
            <p className="mt-5 max-w-xs text-sm text-paper-muted">{SITE.claim}</p>
            <p className="mt-4 max-w-xs text-sm text-paper-muted">{dict.meta.defaultDescription}</p>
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
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper-muted">
              {dict.footer.servicesHeading}
            </h3>
            <ul className="mt-4 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={localizeHref(lang, `/leistungen#${service.slug}`)}
                    className="text-sm text-paper-muted hover:text-paper"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper-muted">
              {dict.footer.companyHeading}
            </h3>
            <ul className="mt-4 space-y-3">
              {dict.footer.companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={localizeHref(lang, link.href)} className="text-sm text-paper-muted hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-paper-muted">
              {dict.footer.contactHeading}
            </h3>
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
          <p>&copy; {new Date().getFullYear()} {SITE.name}. {dict.footer.copyright}</p>
          <div className="flex gap-6">
            {dict.footer.legalLinks.map((link) => (
              <Link key={link.href} href={localizeHref(lang, link.href)} className="hover:text-paper">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
