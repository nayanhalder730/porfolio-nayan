export function PortfolioLoading() {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/5 bg-[#08080c]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:h-18 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="size-9 animate-pulse rounded-xl bg-white/[0.07]" />
            <div className="space-y-2">
              <div className="h-3 w-28 animate-pulse rounded-full bg-white/[0.07]" />
              <div className="h-2 w-20 animate-pulse rounded-full bg-white/[0.05]" />
            </div>
          </div>
          <div className="hidden items-center gap-2 md:flex">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-8 w-16 animate-pulse rounded-full bg-white/[0.05]"
              />
            ))}
          </div>
          <div className="size-10 animate-pulse rounded-xl bg-white/[0.06] md:hidden" />
        </div>
      </header>

      <main
        id="main"
        className="flex-1"
        aria-busy="true"
        aria-label="Loading portfolio"
      >
        <span className="sr-only">Loading portfolio content…</span>
        <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
            <div className="space-y-5">
              <div className="h-7 w-44 animate-pulse rounded-full bg-white/[0.06]" />
              <div className="h-16 w-full animate-pulse rounded-2xl bg-white/[0.07]" />
              <div className="h-16 w-4/5 animate-pulse rounded-2xl bg-white/[0.06]" />
              <div className="h-5 w-full max-w-md animate-pulse rounded-full bg-white/[0.05]" />
              <div className="h-5 w-3/4 max-w-sm animate-pulse rounded-full bg-white/[0.05]" />
              <div className="flex gap-3 pt-2">
                <div className="h-11 w-36 animate-pulse rounded-full bg-white/[0.07]" />
                <div className="h-11 w-32 animate-pulse rounded-full bg-white/[0.05]" />
              </div>
            </div>
            <div className="h-80 w-full animate-pulse rounded-2xl border border-white/5 bg-white/[0.04]" />
          </div>

          <div className="mt-24 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-36 animate-pulse rounded-2xl border border-white/5 bg-white/[0.03]"
              />
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-white/8">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
          <div className="h-24 animate-pulse rounded-2xl bg-white/[0.03]" />
        </div>
      </footer>
    </>
  );
}
