import React from "react";

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string;
  link?: string;
  image?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, tech, link, image }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transform transition-all duration-500 hover:scale-105 cursor-pointer group">
      {/* Project Image */}
      {image && (
        <div className="overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      )}

      {/* Project Info */}
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-2 group-hover:text-purple-600 transition-colors duration-300">{title}</h2>

        {/* Description expands slightly on hover */}
        <p className="text-gray-700 text-sm mb-3 max-h-20 overflow-hidden group-hover:max-h-40 transition-all duration-500">
          {description}
        </p>

        <p className="text-gray-500 text-xs mb-4">Tech: {tech}</p>

        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-300"
          >
            View Project
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
