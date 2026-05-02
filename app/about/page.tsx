import type { Metadata } from "next";
import { PageContainer } from "@/components/PageContainer";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <PageContainer>
      <article className="space-y-10">
        <header className="space-y-4">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            About
          </h1>
          <p className="max-w-prose text-lg leading-relaxed text-neutral-700">
            Nobbysitting is built around a simple idea: during intense
            experiences, a calm and trustworthy presence can make a meaningful
            difference.
          </p>
        </header>

        <section className="space-y-3" aria-labelledby="approach-heading">
          <h2
            id="approach-heading"
            className="text-xl font-medium text-neutral-900"
          >
            Approach
          </h2>
          <p className="max-w-prose leading-relaxed text-neutral-700">
            The approach is calm, respectful, and non-directive. The aim is not
            to control the experience, but to help create a safer container
            around it.
          </p>
        </section>

        <section className="space-y-3" aria-labelledby="safety-heading">
          <h2 id="safety-heading" className="text-xl font-medium text-neutral-900">
            Safety
          </h2>
          <p className="max-w-prose leading-relaxed text-neutral-700">
            Support begins with an initial conversation about context,
            intentions, risks, and practical details. Clear agreements are made
            before anything takes place.
          </p>
        </section>

        <section className="space-y-3" aria-labelledby="boundaries-heading">
          <h2
            id="boundaries-heading"
            className="text-xl font-medium text-neutral-900"
          >
            Boundaries
          </h2>
          <p className="max-w-prose leading-relaxed text-neutral-700">
            Nobbysitting does not provide, source, recommend, or administer
            substances. It does not diagnose, treat, or offer medical or
            psychological advice.
          </p>
        </section>
      </article>
    </PageContainer>
  );
}
