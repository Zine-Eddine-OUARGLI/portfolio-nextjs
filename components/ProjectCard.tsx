import Image from "next/image";
import Link from "next/link";

type Project = {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition">
      <Image
        src={project.image}
        alt={project.title}
        width={600}
        height={400}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="text-gray-600 text-sm mt-2">{project.description}</p>
        <Link
          href={project.link}
          target="_blank"
          className="text-blue-600 hover:underline mt-3 inline-block"
        >
          View Demo →
        </Link>
      </div>
    </div>
  );
}
