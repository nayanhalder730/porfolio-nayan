import { Mail, MapPin } from "lucide-react";
import type { Profile } from "@/types";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SocialLinks } from "@/components/ui/social-links";

interface ContactProps {
  readonly profile: Profile;
}

export function Contact({ profile }: ContactProps) {
  const phoneNumber = profile.phone ?? null;
  const whatsappNumber = profile.whatsapp ?? null;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-white/5 pb-20 pt-20 sm:pb-24 sm:pt-24 lg:pb-28 lg:pt-28"
    >
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/[0.14] via-[#0c0c15]/80 to-sky-500/[0.10] px-6 py-12 sm:px-10 sm:py-16 lg:px-16">
          <div
            className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-violet-500/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 size-64 rounded-full bg-sky-500/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <SectionHeading
                id="contact-heading"
                eyebrow="Contact"
                title="Let's build something together."
                description="Have a question, an idea, or an opportunity? Email is the most reliable way to reach me."
              />

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:flex-wrap">
                <ButtonLink
                  href={`mailto:${profile.email}`}
                  size="lg"
                  ariaLabel={`Email ${profile.name} at ${profile.email}`}
                >
                  <Mail className="size-5" aria-hidden="true" />
                  {profile.email}
                </ButtonLink>

                {phoneNumber ? (
                  <ButtonLink
                    href={`tel:${phoneNumber}`}
                    variant="secondary"
                    size="lg"
                    ariaLabel={`Call ${profile.name} at ${phoneNumber}`}
                  >
                    <span className="size-5" aria-hidden="true">📞</span>
                    {phoneNumber}
                  </ButtonLink>
                ) : null}

                {whatsappNumber ? (
                  <ButtonLink
                    href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`}
                    external
                    variant="secondary"
                    size="lg"
                    ariaLabel={`WhatsApp ${profile.name}`}
                  >
                    <span className="size-5" aria-hidden="true">💬</span>
                    WhatsApp
                  </ButtonLink>
                ) : null}

                <span className="inline-flex items-center gap-2 px-1 text-sm text-zinc-400">
                  <MapPin
                    className="size-4 text-violet-300"
                    aria-hidden="true"
                  />
                  {profile.location}
                </span>
              </div>

              {!phoneNumber && !whatsappNumber && (
                <p className="mt-4 text-sm text-zinc-500">
                  Phone and WhatsApp contact details are not yet provided. Add
                  them to <code className="font-mono">public/data/portfolio.json</code>
                  to display them here.
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#08080c]/40 p-5 backdrop-blur">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                Find me online
              </p>
              <div className="mt-4">
                {profile.socials.length > 0 ? (
                  <SocialLinks socials={profile.socials} variant="rows" />
                ) : (
                  <p className="text-sm leading-6 text-zinc-400">
                    Social links are being updated.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
