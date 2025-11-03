import { Layout, ChevronDown, Check } from "lucide-react";
import React from "react";

const TemplateSelector = ({ selectedTemplate, onChange }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const templates = [
    {
      id: "classic",
      name: "Classic",
      preview: "A clean and simple resume template.",
    },
    {
      id: "modern",
      name: "Modern",
      preview: "A modern resume template with a sleek design.",
    },
    {
      id: "minimal",
      name: "Minimal",
      preview: "A minimalistic resume template focusing on content.",
    },
    {
      id: "minimal-image",
      name: "Minimal with Image",
      preview: "A minimalistic resume template with an image section.",
    },
    {
      id: "minimal-line",
      name: "minimal line",
      preview: "A minimalistic resume template Modern Line.",
    },
    {
      id: "Centered-Elegance",
      name: "Centered Elegance",
      preview: "Beautiful prebuild template",
    },
    {
      id: "ATS-OptimizedPro",
      name: "ATS Optimized Pro",
      preview: "ATS Optimized Pro template",
    },
    {
      id: "CleanChrono-logical",
      name: "Clean Chrono logical",
      preview: "Clean Chrono logical Optimized Pro template",
    },
    {
      id: "NeoVortex-Resume",
      name: "Neo Vortex Resume",
      preview: "Neo Vortex Resume Pro template",
    },
  ];

  return (
    <div className="relative inline-block text-left">
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1 text-sm text-red-600 bg-gradient-to-r from-red-50 to-red-100
        ring-red-300 hover:ring transition-all px-3  py-2 rounded-lg"
      >
        <Layout size={16} />
        <span className="max-sm:hidden">Template</span>

        <ChevronDown
          size={16}
          className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute  top-full w-xs p-3 mt-2 space-y-3  rounded-md bg-white shadow-sm border border-gray-200 z-10">
          <div className="py-1">
            {templates.map((template) => (
              <div
                key={template.id}
                className={`relative cursor-pointer px-4 py-3 border rounded-md hover:bg-gray-100 transition-all ${
                  selectedTemplate === template.id ? "border-red-400 bg-red-100" : "border-gray-300 hover:border-gray-400 hover:bg-gray-100"
                }`}
                onClick={() => {
                  onChange(template.id);
                  setIsOpen(false);
                }}
              >
                {
                    selectedTemplate === template.id && (
                       <div className="absolute top-2 right-2">
                        <div className="size-5 bg-red-400 rounded-full flex 
                        items-center justify-center">
                            <Check size={16} className="text-red-600"/>
                        </div>
                       </div>
                    )
                }
                <div className="space-y-1">
                    <h4 className=" font-medium text-gray-400">{template.name}</h4>
                    <div className="mt-2 p-2 bg-blue-50 rounded text-xs text-gray-500 italic">{template.preview}</div>
                </div>
             
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplateSelector;
