import { Link } from "react-router-dom";

function ProjectCard({ project }) {
  return (
    <Link to={`/project/${project.id}`}>
      <div className="border rounded shadow hover:shadow-lg transition bg-white">
        <img src={project.image} alt={project.title} className="rounded-t" />
        <div className="p-4">
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <p className="text-sm text-gray-600">{project.short}</p>
        </div>
      </div>
    </Link>
  );
}

export default ProjectCard;
