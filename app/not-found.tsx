import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
      <span className="font-display text-7xl font-bold text-gradient">404</span>
      <h1 className="mt-4 font-display text-2xl font-semibold text-white">Page not found</h1>
      <p className="mt-2 max-w-md text-white/55">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Link
        href="/"
        className="mt-7 rounded-full bg-gradient-to-r from-royal to-accent px-6 py-3 text-sm font-semibold text-white shadow-glow-sm"
      >
        Back to Home
      </Link>
    </div>
  );
}
