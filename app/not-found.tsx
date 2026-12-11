import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <Link
        href="/"
        className="mb-3 inline-block text-sm font-medium text-sky-700 underline-offset-2 hover:text-sky-900 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
      >
        Back to home
      </Link>
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
        Page not found
      </h1>
      <p className="text-sm text-slate-600 md:text-base">
        The category, topic, or lesson you are looking for does not exist.
      </p>
    </main>
  );
}
