import React, { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { useSelector } from "react-redux";
import api from "../configs/api";
import toast from "react-hot-toast";

const ProfessionalSummary = ({ data, onChange, setResumeData }) => {
  const { token } = useSelector((state) => state.auth);
  const [isGenerating, setIsGenerating] = useState(false);

 const generateSummary = async () => {
  try {
    setIsGenerating(true);
    const prompt = `Enhance my professional summary: "${data}"`;
    const response = await api.post(
      "/api/ai/enhance-pro-sum",
      { userContent: prompt },
      { headers: { Authorization: token } }
    );

    // ⬇️ Fixed this line
    setResumeData((prev) => ({
      ...prev,
      professional_summary: response.data.enhancedSummary,
    }));

    toast.success("Professional summary enhanced!");
  } catch (error) {
    toast.error(error.message || error?.response?.data?.message);
  } finally {
    setIsGenerating(false);
  }
};


  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-600">
            Professional Summary
          </h3>
          <p className="text-sm text-gray-500">
            {data || "Add your professional summary here."}
          </p>
        </div>
        <button
          disabled={isGenerating}
          onClick={generateSummary}
          className="flex items-center gap-2 px-3 py-1 text-sm bg-red-100 text-red-700
          rounded hover:bg-red-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {isGenerating ? "Enhancing" : "Enhance With AI"}
        </button>
      </div>
      <div className="mt-6">
        <textarea
          value={data || ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-lg px-4 mt-2 text-sm focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent"
          rows={7}
          placeholder="Write your professional summary..."
        />
        <p className="text-sm text-gray-500 max-w-4/5 mx-auto text-center">
          Tip: keep it concise and focus on your skills
        </p>
      </div>
    </div>
  );
};

export default ProfessionalSummary;
