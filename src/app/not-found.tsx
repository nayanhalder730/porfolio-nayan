import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <main
      id="main"
      className="flex flex-1 items-center justify-center px-5 py-24 sm:px-8"
    >
      <Container className="max-w-xl text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-text">
          404 — Page not found
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-heading sm:text-5xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-base leading-7 text-muted">
          The page you&apos;re looking for may have moved. Head back to the
          portfolio to explore projects, skills and contact details.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
