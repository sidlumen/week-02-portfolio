const skills = ["JavaScript", "Python", "Problem Solving", "AI Applications Develop"];

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-6">About Me</h1>
      <p className="text-gray-700 leading-relaxed">
        Hi, I&apos;m Sidney Chiang — a CS student exploring full-stack development
        and AI applications. I enjoy turning ideas into working software and
        sharpening my problem-solving skills through hands-on projects.
      </p>
      <ul className="mt-6 space-y-2">
        {skills.map((skill) => (
          <li key={skill} className="bg-gray-100 px-4 py-2 rounded">
            {skill}
          </li>
        ))}
      </ul>
    </main>
  );
}
