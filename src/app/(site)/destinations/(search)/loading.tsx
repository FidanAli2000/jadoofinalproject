export default function Loading() {
  return (
    <div className="container-design animate-pulse px-5 pt-14 sm:px-8 lg:px-10 xl:px-[150px]" aria-busy="true" aria-label="Loading">
      <div className="h-4 w-40 rounded bg-surface" />
      <div className="mt-4 h-10 w-80 rounded bg-surface" />
      <div className="mt-10 h-24 rounded-[20px] bg-surface" />
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-64 rounded-[24px] bg-surface" />
        ))}
      </div>
    </div>
  );
}
