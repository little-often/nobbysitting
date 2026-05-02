import type { Metadata } from "next";
import { CTAButton } from "@/components/CTAButton";
import { PageContainer } from "@/components/PageContainer";
import { contactEmail } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  const mailto = `mailto:${contactEmail}`;

  return (
    <PageContainer>
      <div className="space-y-8">
        <header className="space-y-4">
          <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
            Contact
          </h1>
          <p className="max-w-prose text-lg leading-relaxed text-neutral-700">
            To ask a question or arrange an initial conversation, get in touch
            below.
          </p>
        </header>

        <p className="text-base">
          <a
            href={mailto}
            className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-600 focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-800"
          >
            {contactEmail}
          </a>
        </p>

        <CTAButton />
      </div>
    </PageContainer>
  );
}
