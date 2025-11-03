import { Briefcase, Loader2, Plus, Sparkles, Trash2 } from "lucide-react";
import { useState } from "react";
import { useSelector } from "react-redux";
import api from "../configs/api";

const ExperienceForm = ({ data, onChange }) => {
    const { token } = useSelector((state) => state.auth);
    const [generatingIndex, setGeneratingIndex]=useState(-1)
  const addExperience = () => {
    const newExperience = {
      company: "",
      position: "",
      start_date: "",
      end_date: "",
      description: "",
      is_current: false,
    };
    onChange([...data, newExperience]);
  };

  const removeExperience = (index) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
  };

  const updateExperience = (index, field, value) => {
    const updated = data.map((exp, i) =>
      i === index ? { ...exp, [field]: value } : exp
    );
    onChange(updated);
  };
const generateDec=async(index)=>{
  setGeneratingIndex(index)
  const experience=data[index]
  const prompt=`enhance this job description${experience.description} for the position of ${experience.position} at${experience.company}`
  try {
const {data} = await api.post(
      "/api/ai/enhance-job-desc",
      { userContent: prompt },
      { headers: { Authorization: token } }
    )
    updateExperience(index, "description", data.enhancedJobDescription)
  } catch (error) {
 toast.error(error.message || error?.response?.data?.message);
  }
   finally {
    setGeneratingIndex(-1);
  }
}
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-700">
            Professional Experience
          </h3>
          <p className="text-sm text-gray-500">
            Add your previous roles, responsibilities, and achievements.
          </p>
        </div>

        <button
          onClick={addExperience}
          className="flex items-center gap-2 px-3 py-2 text-sm bg-red-100 text-red-700
          rounded-lg hover:bg-red-200 transition-colors"
        >
          <Plus className="size-4" />
          Add Experience
        </button>
      </div>

      {/* If No Experience */}
      {data.length === 0 ? (
        <div className="text-center py-8 text-gray-600 bg-gray-50 rounded-lg border border-gray-200">
                      <Briefcase className=' text-center py-8 text-gray-500'/>

          <p className="font-medium">No professional experience added yet.</p>
          <p className="text-sm">Click the button above to add your first experience.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {data.map((experience, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl shadow-sm p-5 relative bg-white hover:shadow-md transition-all"
            >
              {/* Header with Delete */}
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <h4 className="font-semibold text-gray-700">
                  Experience #{index + 1}
                </h4>
                <button
                  onClick={() => removeExperience(index)}
                  className="text-gray-400 hover:text-red-600 transition-colors"
                  title="Remove this experience"
                >
                  <Trash2 className="size-5" />
                </button>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-sm text-gray-700 font-medium mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Google"
                    value={experience.company}
                    onChange={(e) =>
                      updateExperience(index, "company", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 font-medium mb-1">
                    Position / Title
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Software Engineer"
                    value={experience.position}
                    onChange={(e) =>
                      updateExperience(index, "position", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 font-medium mb-1">
                    Start Date
                  </label>
                  <input
                    type="month"
                    value={experience.start_date}
                    onChange={(e) =>
                      updateExperience(index, "start_date", e.target.value)
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 font-medium mb-1">
                    End Date
                  </label>
                  <input
                    type="month"
                    value={experience.end_date}
                    onChange={(e) =>
                      updateExperience(index, "end_date", e.target.value)
                    }
                    disabled={experience.is_current}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none disabled:bg-gray-100"
                  />
                </div>
              </div>

              {/* Currently Employed */}
              <div className="mt-3 flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={experience.is_current}
                  onChange={(e) =>
                    updateExperience(index, "is_current", e.target.checked)
                  }
                  className="accent-red-500 size-4"
                />
                <label className="text-sm text-gray-700">
                  Currently Employed
                </label>
              </div>

              {/* Job Description */}
              <div className="mt-5 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">
                    Job Description
                  </label>
                  <button
                  onClick={()=>generateDec(index)}
                  disabled={generatingIndex===index || !experience.position ||!experience.company}
                    className="flex items-center gap-1 px-2 py-1 text-xs bg-red-100 text-red-700 
                    rounded hover:bg-red-200 transition-colors disabled:opacity-50"
                  >
                    {generatingIndex===index?( <Loader2 className="size-4 animate-spin" />):(<Sparkles className="size-4" />)}
                     Enhance with AI
                  </button>
                </div>

                <textarea
                  rows={4}
                  value={experience.description}
                  onChange={(e) =>
                    updateExperience(index, "description", e.target.value)
                  }
                  className="w-full border border-gray-300 text-sm px-3 py-2 rounded-lg focus:ring-2 focus:ring-red-400 outline-none resize-none"
                  placeholder="Describe your key responsibilities and achievements..."
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExperienceForm;
