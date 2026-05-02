export function InfoCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="rounded-xl border border-neutral-200 bg-white/60 p-6 shadow-sm">
      <h3 className="text-lg font-medium tracking-tight text-neutral-900">
        {title}
      </h3>
      <p className="mt-3 text-base leading-relaxed text-neutral-700">{children}</p>
    </article>
  );
}
