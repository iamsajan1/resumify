import React from "react";
import { Plus, Trash2, GraduationCap } from "lucide-react";

const EducationForm = ({ data = [], onChange }) => {
  // Ensure data is always an array
  if (!Array.isArray(data)) data = [];

  // ➕ Add Education
  const addEducation = () => {
    const newEducation = {
      institution: "",
      degree: "",
      field: "",
      graduation_date: "",
      gpa: "",
    };
    onChange([...data, newEducation]);
  };

  // ❌ Remove Education
  const removeEducation = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  // ✏️ Update a field
  const updateEducation = (index, field, value) => {
    const updated = data.map((edu, i) =>
      i === index ? { ...edu, [field]: value } : edu
    );
    onChange(updated);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-700">
            Education
          </h3>
          <p className="text-sm text-gray-500">
            Add your educational qualifications
          </p>
        </div>

        <button
          onClick={addEducation}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-red-100 text-red-700
          rounded-lg hover:bg-red-200 transition-colors"
        >
          <Plus className="size-4" />
          Add Education
        </button>
      </div>

      {/* Empty State */}
      {(!Array.isArray(data) || data.length === 0) ? (
        <div className="text-center py-8 text-gray-600 bg-gray-50 rounded-lg border border-gray-200">
          <GraduationCap className="mx-auto size-8 mb-2 text-gray-400" />
          <p className="font-medium">No education details added yet.</p>
          <p className="text-sm">Click “Add Education” to begin.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {data.map((education, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl shadow-sm p-5 relative bg-white hover:shadow-md transition-all"
            >
              {/* Header */}
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <h4 className="font-semibold text-gray-700">
                  Education #{index + 1}
                </h4>
                <button
                  onClick={() => removeEducation(index)}
                  className="text-gray-400 hover:text-red-600 transition-colors"
                  title="Remove this education"
                >
                  <Trash2 className="size-5" />
                </button>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                {/* Institution */}
                <div>
                  <label className="block text-sm text-gray-700 font-medium mb-1">
                    Institution
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Harvard University"
                    value={education?.institution || ""}
                    onChange={(e) =>
                      updateEducation(index, "institution", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
                  />
                </div>

                {/* Degree */}
                <div>
                  <label className="block text-sm text-gray-700 font-medium mb-1">
                    Degree
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Bachelor of Science"
                    value={education?.degree || ""}
                    onChange={(e) =>
                      updateEducation(index, "degree", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
                  />
                </div>

                {/* Field of Study */}
                <div>
                  <label className="block text-sm text-gray-700 font-medium mb-1">
                    Field of Study
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Computer Science"
                    value={education?.field || ""}
                    onChange={(e) =>
                      updateEducation(index, "field", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
                  />
                </div>

                {/* Graduation Date */}
                <div>
                  <label className="block text-sm text-gray-700 font-medium mb-1">
                    Graduation Date
                  </label>
                  <input
                    type="month"
                    value={education?.graduation_date || ""}
                    onChange={(e) =>
                      updateEducation(index, "graduation_date", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
                  />
                </div>

                {/* GPA */}
                <div>
                  <label className="block text-sm text-gray-700 font-medium mb-1">
                    GPA
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 3.8 / 4.0"
                    value={education?.gpa || ""}
                    onChange={(e) =>
                      updateEducation(index, "gpa", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EducationForm;
