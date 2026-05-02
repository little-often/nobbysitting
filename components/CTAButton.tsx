import { bookingUrl } from "@/lib/siteConfig";

type CTAButtonProps = {
  children?: React.ReactNode;
  className?: string;
};

export function CTAButton({
  children = "Book a meeting to discuss",
  className = "",
}: CTAButtonProps) {
  return (
    <a
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={
        "inline-flex items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 px-5 py-3 text-base font-medium text-stone-50 transition-colors hover:bg-neutral-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 " +
        className
      }
    >
      {children}
    </a>
  );
}
