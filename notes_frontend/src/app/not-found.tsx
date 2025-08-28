export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center text-center">
      <div>
        <h1 className="text-3xl font-semibold mb-2">Page not found</h1>
        <p className="text-[var(--muted-foreground)]">
          The page you are looking for does not exist.
        </p>
      </div>
    </div>
  );
}
