import { siteName } from "@/lib/siteConfig";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-neutral-200/80 py-8 text-center text-sm text-neutral-500">
      <p>
        © {year} {siteName}
      </p>
    </footer>
  );
}
