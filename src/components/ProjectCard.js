import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <Link to={`/project/${project.id}`}>
      <div className="border rounded-lg shadow hover:shadow-lg transition p-4">
        <img src={project.image} alt={project.title} className="rounded" />
        <h3 className="mt-2 text-lg font-semibold">{project.title}</h3>
      </div>
    </Link>
  );
}

export default ProjectCard;
