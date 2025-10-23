import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";

const projects = [
  {
    id: 1,
    title: "Sneakers E-Commerce Website",
    description: "A React + API-based Sneakers website with detailed views.",
    image: "/projects/project1.png",
    link: "https://sneakersreactproject.netlify.app/",
  },
  {
    id: 2,
    title: "ToDo Redux",
    description:
      "A simple productivity app using Redux Toolkit, with modern CSS.",
    image: "/projects/project2.png",
    link: "https://todoeactredux.netlify.app/",
  },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <SectionTitle title="Projects" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
