type ProjectCardProps = {
  title: string;
  description: string;
  tags: string[];
};

const tagStyles = [
  "bg-pink-100 text-pink-700",
  "bg-sky-100 text-sky-700",
];

export default function ProjectCard({ title, description, tags }: ProjectCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-white/80 p-6 shadow-sm ring-1 ring-pink-100 backdrop-blur transition hover:-translate-y-1 hover:shadow-lg hover:ring-sky-200">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-linear-to-br from-pink-200/60 to-sky-200/60 blur-2xl transition-opacity group-hover:opacity-80"
      />
      <h2 className="relative mb-2 text-xl font-semibold text-gray-900">{title}</h2>
      <p className="relative mb-4 text-gray-700">{description}</p>
      <div className="relative flex flex-wrap gap-2">
        {tags.map((tag, i) => (
          <span
            key={tag}
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${tagStyles[i % tagStyles.length]}`}
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
