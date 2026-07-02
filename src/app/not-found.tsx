import Link from "next/link";
import { MoveLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center justify-center bg-gradient-to-br from-forest-deep via-forest to-teal-deep px-6 text-center">
      <div className="noise absolute inset-0" aria-hidden />
      <div className="relative z-10 max-w-lg">
        <p className="eyebrow justify-center text-cream/60">
          <span className="h-px w-6 bg-cream/40" /> 404
        </p>
        <h1 className="mt-5 font-serif text-5xl text-cream-light sm:text-6xl">Lost in the mountains</h1>
        <p className="mx-auto mt-5 max-w-md text-cream/75">
          The trail you were looking for doesn&rsquo;t exist. Let&rsquo;s get you back to base.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-cream-light px-7 py-4 text-sm font-medium text-forest shadow-soft transition-all duration-500 hover:bg-white"
        >
          <MoveLeft className="h-4 w-4" /> Back to home
        </Link>
      </div>
    </section>
  );
}
