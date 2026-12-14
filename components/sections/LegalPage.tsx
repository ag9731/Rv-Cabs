import type { ReactNode } from "react";
import { Breadcrumbs } from "./shared";

export function LegalPage({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return (
    <>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-3xl px-4 pt-8 pb-14 sm:px-6 lg:pt-10">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: title, path }]} />
          <h1 className="mt-8 text-4xl font-extrabold sm:text-5xl">{title}</h1>
        </div>
      </section>
      <article className="prose-rv mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-ink">
        {children}
      </article>
    </>
  );
}
