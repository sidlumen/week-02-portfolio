import Link from "next/link";

export default function HomePage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <section className="border-b border-pink-100 pb-12">
        <span className="inline-block rounded-full bg-linear-to-r from-pink-100 to-sky-100 px-4 py-1 text-xs font-medium text-pink-700 ring-1 ring-pink-200/60">
          ✦ Hello, welcome
        </span>
        <h1 className="mt-4 bg-linear-to-r from-pink-500 via-fuchsia-500 to-sky-500 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl">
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
          className="rounded-full bg-linear-to-r from-pink-500 to-sky-500 px-5 py-2.5 text-white shadow-md shadow-pink-200/60 transition-transform hover:-translate-y-0.5 hover:shadow-lg"
        >
          View My Work
        </Link>
        <Link
          href="/about"
          className="rounded-full border border-sky-200 bg-white/70 px-5 py-2.5 text-sky-700 backdrop-blur transition-colors hover:border-sky-400 hover:text-sky-800"
        >
          About Me
        </Link>
      </div>
    </main>
  );
}
