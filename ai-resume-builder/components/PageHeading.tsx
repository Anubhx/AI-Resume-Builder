export default function PageHeading({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 max-w-2xl">
      <h1 className="text-4xl font-bold leading-[1.05] tracking-[-0.02em] text-balance sm:text-5xl">{title}</h1>
      {children && <p className="mt-4 text-lg leading-normal text-soft">{children}</p>}
    </div>
  );
}
