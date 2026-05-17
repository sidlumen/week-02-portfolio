import Link from "next/link";

export default function HomePage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <section className="border-b border-gray-200 pb-12">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Sidney Chiang
        </h1>
        <p className="mt-4 text-xl text-gray-600">
          CS Student &amp; Developer
        </p>
      </section>
      <p className="mt-10 text-base leading-7 text-gray-700">
        I&apos;m a computer science student passionate about building software
        that&apos;s thoughtful, performant, and a little bit fun. I spend most
        of my time exploring full-stack development with Next.js, TypeScript,
        and the modern web — and I&apos;m always picking up something new along
        the way.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-4 text-sm font-medium">
        <Link
          href="/projects"
          className="rounded-full bg-gray-900 px-5 py-2.5 text-white transition-colors hover:bg-gray-700"
        >
          View My Work
        </Link>
        <Link
          href="/about"
          className="rounded-full border border-gray-300 px-5 py-2.5 text-gray-900 transition-colors hover:border-gray-900"
        >
          About Me
        </Link>
      </div>
    </main>
  );
}
