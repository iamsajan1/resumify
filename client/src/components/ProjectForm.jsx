import React from "react";
import { Trash2, Plus } from "lucide-react";

const ProjectForm = ({ data, onChange }) => {
  // ➕ Add new project
  const addProject = () => {
    const newProject = {
      name: "",
      type: "",
      description: "",
    };
    onChange([...data, newProject]);
  };

  // ❌ Remove a project
  const removeProject = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  // ✏️ Update a field
  const updateProject = (index, field, value) => {
    const updated = data.map((proj, i) =>
      i === index ? { ...proj, [field]: value } : proj
    );
    onChange(updated);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-700">
            Projects
          </h3>
          <p className="text-sm text-gray-500">Add your projects</p>
        </div>

        <button
          onClick={addProject}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-red-100 text-red-700
          rounded-lg hover:bg-red-200 transition-colors"
        >
          <Plus className="size-4" />
          Add Project
        </button>
      </div>

      {/* Projects List */}
      <div className="space-y-4 mt-6">
        {data.map((project, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-xl shadow-sm p-5 bg-white hover:shadow-md transition-all"
          >
            {/* Header */}
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <h4 className="font-semibold text-gray-700">
                Project #{index + 1}
              </h4>
              <button
                onClick={() => removeProject(index)}
                className="text-gray-400 hover:text-red-600 transition-colors"
                title="Remove this project"
              >
                <Trash2 className="size-5" />
              </button>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {/* Project Name */}
              <div>
                <label className="block text-sm text-gray-700 font-medium mb-1">
                  Project Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Portfolio Website"
                  value={project.name}
                  onChange={(e) =>
                    updateProject(index, "name", e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
                />
              </div>

              {/* Project Type */}
              <div>
                <label className="block text-sm text-gray-700 font-medium mb-1">
                  Type
                </label>
                <input
                  type="text"
                  placeholder="e.g. Web App, Mobile App"
                  value={project.type}
                  onChange={(e) =>
                    updateProject(index, "type", e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
                />
              </div>

              {/* Description */}
              <div className="md:col-span-2">
                <label className="block text-sm text-gray-700 font-medium mb-1">
                  Description
                </label>
                <textarea
                  rows="3"
                  placeholder="Describe what you built..."
                  value={project.description}
                  onChange={(e) =>
                    updateProject(index, "description", e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectForm;
