import { CTAButton } from "@/components/CTAButton";
import { InfoCard } from "@/components/InfoCard";
import { PageContainer } from "@/components/PageContainer";

export default function Home() {
  return (
    <PageContainer>
      <div className="space-y-12">
        <header className="space-y-5">
          <h1 className="text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
            Nobbysitting
          </h1>
          <p className="text-xl leading-relaxed text-neutral-700 sm:text-2xl">
            Calm, grounded support for psychedelic experiences.
          </p>
          <p className="max-w-prose text-lg leading-relaxed text-neutral-700">
            Nobbysitting offers non-medical trip sitting support for people
            seeking a safe, steady presence before, during, or after a
            psychedelic experience.
          </p>
        </header>

        <section aria-labelledby="services-heading" className="space-y-6">
          <h2
            id="services-heading"
            className="text-sm font-medium uppercase tracking-wider text-neutral-500"
          >
            How it works
          </h2>
          <div className="grid gap-5 sm:gap-6">
            <InfoCard title="Preparation">
              A conversation beforehand to understand your intentions, setting,
              needs, and boundaries.
            </InfoCard>
            <InfoCard title="Presence">
              A calm, sober, grounded presence during the experience.
            </InfoCard>
            <InfoCard title="Integration">
              Space afterwards to reflect, talk, and make sense of what came
              up.
            </InfoCard>
          </div>
        </section>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <CTAButton />
        </div>

        <aside
          className="rounded-xl border border-neutral-200 bg-white/80 p-6 text-sm leading-relaxed text-neutral-600"
          role="note"
        >
          <p>
            Nobbysitting does not provide medical advice, therapy, substances, or
            emergency care. This service is not a substitute for professional
            mental health or medical support.
          </p>
        </aside>
      </div>
    </PageContainer>
  );
}
