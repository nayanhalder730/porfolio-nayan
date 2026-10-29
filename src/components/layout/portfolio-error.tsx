import { AlertTriangle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export function PortfolioError() {
  return (
    <main
      id="main"
      className="flex flex-1 items-center justify-center px-5 py-24 sm:px-8"
    >
      <Container className="max-w-xl text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl border border-red-400/20 bg-red-500/10 text-red-300">
          <AlertTriangle className="size-6" aria-hidden="true" />
        </span>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Portfolio data is unavailable
        </h1>
        <p className="mt-3 text-base leading-7 text-zinc-400">
          The content could not be loaded right now. Please reload the page or
          try again in a moment.
        </p>
        <div className="mt-8 flex justify-center">
          <ButtonLink href="/">Reload page</ButtonLink>
        </div>
      </Container>
    </main>
  );
}
