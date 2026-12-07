export default function Footer() {
  const year = 2026;
  return (
    <footer className="mt-auto border-t border-pioneer-border bg-pioneer-surface">
      <div className="mx-auto max-w-275 px-4 py-6">
        <p className="m-0 mb-1 font-bold text-pioneer-heading">Pioneer International</p>
        <p className="m-0 mb-2 text-pioneer-text">Discovering Tomorrow</p>
        <p className="m-0 text-sm text-pioneer-muted">© {year} Pioneer International. All rights reserved.</p>
      </div>
    </footer>
  );
}
