import Image from "next/image";

const skills = ["JavaScript", "Python", "Problem Solving", "AI Applications Develop"];
const interests = ["Snowboard", "Swim", "Climb"];

const skillStyles = [
  "bg-pink-50 text-pink-700 ring-1 ring-pink-200",
  "bg-sky-50 text-sky-700 ring-1 ring-sky-200",
];

const interestStyles = [
  "bg-linear-to-r from-pink-100 to-pink-200 text-pink-800",
  "bg-linear-to-r from-sky-100 to-sky-200 text-sky-800",
  "bg-linear-to-r from-pink-100 to-sky-200 text-fuchsia-800",
];

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-8">
        <div className="rounded-full bg-linear-to-br from-pink-200 via-fuchsia-200 to-sky-200 p-1 shadow-md shadow-pink-200/50">
          <Image
            src="/avatar.svg"
            alt="Digital illustrated avatar of Sidney Chiang"
            width={160}
            height={160}
            priority
            className="h-40 w-40 shrink-0 rounded-full border-2 border-white bg-white"
          />
        </div>
        <div>
          <h1 className="bg-linear-to-r from-pink-500 to-sky-500 bg-clip-text text-3xl font-bold text-transparent">
            About Me
          </h1>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Hi, I&apos;m Sidney Chiang — a CS student exploring full-stack development
            and AI applications. I enjoy turning ideas into working software and
            sharpening my problem-solving skills through hands-on projects.
          </p>
        </div>
      </div>

      <h2 className="mt-10 text-xl font-semibold text-pink-600">Skills</h2>
      <ul className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill, i) => (
          <li
            key={skill}
            className={`rounded-full px-4 py-2 text-sm font-medium ${skillStyles[i % skillStyles.length]}`}
          >
            {skill}
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-xl font-semibold text-sky-600">Outside of Tech</h2>
      <p className="mt-2 text-gray-700 leading-relaxed">
        When I&apos;m away from the keyboard, you&apos;ll find me on a mountain,
        in the water, or up a wall.
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {interests.map((interest, i) => (
          <li
            key={interest}
            className={`rounded-full px-4 py-2 text-sm font-semibold shadow-sm ${interestStyles[i % interestStyles.length]}`}
          >
            {interest}
          </li>
        ))}
      </ul>
    </main>
  );
}
