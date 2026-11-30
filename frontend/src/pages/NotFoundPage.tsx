
import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-black">
      <p className="text-sm font-medium uppercase tracking-[0.3em] text-black/50">
        Error
      </p>

      <h1 className="mt-4 text-[120px] font-black leading-none tracking-tighter sm:text-[180px]">
        404
      </h1>

      <div className="mt-2 h-px w-24 bg-black" />

      <h2 className="mt-6 text-xl font-semibold sm:text-2xl">
        Page not found
      </h2>

      <p className="mt-3 max-w-sm text-center text-sm text-black/60">
        The page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        to="/"
        className="mt-10 rounded-full bg-black px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-black/80"
      >
        Back to home
      </Link>
    </div>
  );
}