import React, { useState } from "react";
import { X, Plus } from "lucide-react";

const SkillsForm = ({ data = [], onChange }) => {
  const [newSkill, setNewSkill] = useState("");

  // ➕ Add Skill
  const addSkill = () => {
    const trimmed = newSkill.trim();
    if (trimmed && !data.includes(trimmed)) {
      onChange([...data, trimmed]);
      setNewSkill("");
    }
  };

  // ❌ Remove Skill
  const removeSkill = (indexToRemove) => {
    onChange(data.filter((_, index) => index !== indexToRemove));
  };

  // ⌨️ Handle Enter Key
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">Skills</h3>
          <p className="text-sm text-gray-500">
            Add your professional skills and press Enter to add.
          </p>
        </div>
      </div>

      {/* Input Field */}
      <div className="flex items-center gap-2 mb-4">
        <input
          type="text"
          placeholder="e.g. React, Node.js, Figma"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-grow border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 outline-none"
        />
        <button
          onClick={addSkill}
          className="flex items-center gap-1 px-3 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>

      {/* Skill List */}
      {data.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {data.map((skill, index) => (
            <span
              key={index}
              className="flex items-center gap-1 bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm"
            >
              {skill}
              <button
                onClick={() => removeSkill(index)}
                className="hover:text-red-900"
                title="Remove"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500 italic">
          No skills added yet. Start typing above!
        </p>
      )}
    </div>
  );
};

export default SkillsForm;
