import { useParams, Link } from "react-router-dom";
import projects from "../data/projects";

function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id.toString() === id);

  if (!project) return <p className="p-8">Project not found</p>;

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <Link to="/" className="text-blue-500 underline">
        ← Back to Home
      </Link>
      <h1 className="text-3xl font-bold mt-4">{project.title}</h1>
      <img
        src={project.image}
        alt={project.title}
        className="w-full max-w-xl mt-4 rounded shadow"
      />
      <p className="mt-4 text-lg">{project.description}</p>
    </div>
  );
}

export default ProjectDetail;
