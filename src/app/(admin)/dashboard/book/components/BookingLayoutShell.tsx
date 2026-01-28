export default function BookingLayoutShell({
  filters,
  results,
}: {
  filters: React.ReactNode;
  results: React.ReactNode;
}) {
  return (
    <div className="mt-6 flex w-full gap-6">
      <aside className="w-[260px] shrink-0">
        {filters}
      </aside>

      <section className="flex-1">
        {results}
      </section>
    </div>
  );
}
