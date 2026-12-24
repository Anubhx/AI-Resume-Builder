export default function ErrorNote({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className="border-l-4 border-alert bg-alert-wash px-4 py-3 text-alert">
      {children}
    </p>
  );
}
