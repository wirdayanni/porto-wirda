import { useParams, Link } from "react-router-dom";
import projects from "../data/projects";

function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id.toString() === id);

  if (!project) return <p className="p-8">Project not found</p>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold">{project.title}</h1>
      <img src={project.image} alt={project.title} className="mt-4 rounded" />
      <p className="mt-4 text-gray-700">{project.description}</p>
      <Link to="/" className="mt-6 inline-block text-blue-600 hover:underline">
        ← Back to Home
      </Link>
    </div>
  );
}

export default ProjectDetail;
