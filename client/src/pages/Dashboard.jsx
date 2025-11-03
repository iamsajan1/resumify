import {
  FilePenLineIcon,
  LoaderCircleIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  UploadCloudIcon,
  XIcon,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { dummyResumeData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../configs/api";
import toast from "react-hot-toast";
import pdfToText from "react-pdftotext";

const Dashboard = () => {
  const { user, token } = useSelector((state) => state.auth);
  const colors = [
    "#ef4444", // red
    "#3b82f6", // blue
    "#22c55e", // green
    "#a855f7", // purple
    "#ec4899", // pink
    "#eab308", // yellow
    "#6366f1", // indigo
    "#6b7280", // gray
  ];

  const [allResumes, setAllResumes] = useState([]);
  const [showCreateResume, setShowCreateResume] = useState(false);
  const [showUploadResume, setShowUploadResume] = useState(false);
  const [title, setTitle] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [editResumeId, setEditResumeId] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const loadAllResumes = async () => {
    try {
      const { data } = await api.get("/api/users/resumes", {
        headers: {
          Authorization: token,
        },
      });
      setAllResumes(data.resumes);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const createResume = async (e) => {
    try {
      e.preventDefault();
      const { data } = await api.post(
        "/api/resumes/create",
        { title },
        {
          headers: {
            Authorization: token,
          },
        }
      );
      setAllResumes([...allResumes, data.resume]);
      setTitle("");
      setShowCreateResume(false);
      navigate(`/app/builder/${data.resume._id}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const uploadResume = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    // 1️⃣ Extract text from PDF
    const resumeText = await pdfToText(resumeFile);

    // 2️⃣ Split into lines & try to extract name
    const lines = resumeText.split("\n").map((l) => l.trim()).filter((l) => l.length > 0);

    let extractedName = "";
    for (let line of lines.slice(0, 5)) {
      if (/^[A-Z][a-z]+(?:\s[A-Z][a-z]+){1,3}$/.test(line)) {
        extractedName = line;
        break;
      }
    }

    console.log("Extracted Name:", extractedName);

    // 3️⃣ Send data to backend
    const { data } = await api.post(
      "/api/ai/upload-resume",
      { title, resumeText, full_Name: extractedName },
      { headers: { Authorization: token } }
    );

    // 4️⃣ Reset state + navigate
    setTitle("");
    setResumeFile(null);
    setShowUploadResume(false);
    setIsLoading(false);
    navigate(`/app/builder/${data.resumeId}`);
  } catch (error) {
    toast.error(error?.response?.data?.message || error.message);
    setIsLoading(false);
  }
};

  const editTitle = async (e) => {
    try {
      e.preventDefault();
      const { data } = await api.put(
        "/api/resumes/update",
        { resumeId: editResumeId, resumeData: { title } },
        { headers: { Authorization: token } }
      );
      setAllResumes(
        allResumes.map((resume) =>
          resume._id === editResumeId ? { ...resume, title } : resume
        )
      );
      setTitle("");
      setEditResumeId("");
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
    setEditResumeId("");
    setTitle("");
  };

  const deleteResume = async (resumeId) => {
    try {
      const confirmDelete = window.confirm(
        "Are you sure you want to delete this resume?"
      );
      if (!confirmDelete) return;

      const { data } = await api.delete(`/api/resumes/delete/${resumeId}`, {
        headers: { Authorization: token },
      });

      setAllResumes((prev) =>
        prev.filter((resumeFile) => resumeFile._id !== resumeId)
      );

      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    loadAllResumes();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto py-10 px-4">
        <h2 className="text-3xl font-semibold mb-10 text-slate-800">
          Welcome,{" "}
          <span className="text-slate-600">{user?.full_Name || user?.name}</span>
        </h2>

        {/* --- Action Buttons --- */}
        <div className="flex flex-wrap gap-4 mb-10">
          {/* Create Resume */}
          <button
            onClick={() => setShowCreateResume(true)}
            className="flex-1 sm:flex-none sm:w-44 h-48 bg-white border border-dashed 
            border-slate-300 rounded-2xl flex flex-col items-center justify-center 
            gap-3 text-slate-600 transition-all duration-300 hover:border-red-400 
            hover:shadow-md hover:scale-[1.02]"
          >
            <PlusIcon className="size-11 p-2.5 rounded-full bg-gradient-to-br from-red-300 to-red-500 text-white shadow" />
            <p className="text-sm font-medium">Create Resume</p>
          </button>

          {/* Upload Resume */}
          <button
            onClick={() => setShowUploadResume(true)}
            className="flex-1 sm:flex-none sm:w-44 h-48 bg-white border border-dashed 
            border-slate-300 rounded-2xl flex flex-col items-center justify-center 
            gap-3 text-slate-600 transition-all duration-300 hover:border-purple-400 
            hover:shadow-md hover:scale-[1.02]"
          >
            <UploadCloudIcon className="size-11 p-2.5 rounded-full bg-gradient-to-br from-purple-300 to-purple-500 text-white shadow" />
            <p className="text-sm font-medium">Upload Resume</p>
          </button>
        </div>

        <hr className="my-8 border-slate-300" />

        {/* --- Resume Cards --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {allResumes.map((resume, index) => {
            const color = colors[index % colors.length];
            return (
              <div
                key={index}
                onClick={() => navigate(`/app/builder/${resume._id}`)}
                className="group relative w-full h-52 rounded-2xl p-5 bg-white border border-slate-200 
                shadow-sm flex flex-col items-center justify-center gap-3 transition-all 
                duration-300 hover:shadow-lg hover:scale-[1.02] cursor-pointer"
                style={{
                  background: `linear-gradient(135deg, ${color}10, ${color}05)`,
                }}
              >
                <FilePenLineIcon
                  className="size-9 hover:z-50 transition-transform duration-300 group-hover:scale-110"
                  style={{ color }}
                />

                <p
                  className="text-base font-medium text-center px-3 leading-snug"
                  style={{ color }}
                >
                  {resume.title}
                </p>

                <p className="text-sm text-slate-500">
                  Updated on{" "}
                  {new Date(resume.updatedAt).toLocaleDateString("en-GB")}
                </p>

                {/* --- Hover Icons --- */}
                <div
                  className="absolute top-3 right-3 flex gap-3 opacity-0 group-hover:opacity-100 
                  transition-opacity duration-300"
                >
                  <button
                    className="text-slate-500 hover:text-blue-600 transition-all"
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent card click
                      setTitle(resume.title); // Prefill title
                      setEditResumeId(resume._id); // Open edit modal
                    }}
                  >
                    <PencilIcon className="size-5" />
                  </button>

                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="text-slate-500 hover:text-red-600 transition-all"
                  >
                    <TrashIcon
                      onClick={() => deleteResume(resume._id)}
                      className="size-5"
                    />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* --- Create Resume Modal (only title input + button) --- */}
        {showCreateResume && (
          <form
            onSubmit={createResume}
            onClick={() => setShowCreateResume(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur z-10 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white border shadow-md rounded-lg w-full max-w-sm p-6"
            >
              <h2 className="text-xl font-bold mb-4">Create a Resume</h2>

              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
                placeholder="Enter Resume Title"
                required
                className="w-full px-4 py-2 mb-6 border border-slate-300 rounded focus:ring-2 focus:ring-red-500"
              />

              <button
                type="submit"
                className="w-full py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Create Resume
              </button>

              <XIcon
                onClick={() => {
                  setShowCreateResume(false);
                  setTitle("");
                }}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
              />
            </div>
          </form>
        )}

        {/* --- Upload Resume Modal (upload icon + text) --- */}
        {showUploadResume && (
          <form
            onSubmit={uploadResume}
            onClick={() => setShowUploadResume(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur z-10 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white border shadow-md rounded-lg w-full max-w-sm p-6 flex flex-col items-center"
            >
              <h2 className="text-xl font-bold mb-6">Upload Resume</h2>

              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
                placeholder="Enter Resume Title"
                required
                className="w-full px-4 py-2 mb-6 border border-slate-300 rounded focus:ring-2 focus:ring-red-500"
              />

              <label
                htmlFor="resumeFile"
                className="flex flex-col w-full items-center justify-center gap-2 border-2 border-dashed
                 border-slate-300 rounded-md p-6 cursor-pointer hover:bg-slate-100 transition"
              >
                <UploadCloudIcon className="size-12 text-red-500" />
                <p className="text-sm text-slate-600">
                  {resumeFile ? resumeFile.name : "Upload Resume"}
                </p>
                <input
                  id="resumeFile"
                  type="file"
                  className="hidden"
                  accept="application/pdf"
                  onChange={(e) => setResumeFile(e.target.files[0])}
                />
              </label>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition flex items-center justify-center gap-2"
              >
                {isLoading && (
                  <LoaderCircleIcon className="animate-spin size-4 text-white" />
                )}
                {isLoading ? "Uploading..." : "Upload Resume"}
              </button>

              <XIcon
                onClick={() => {
                  setShowUploadResume(false);
                  setResumeFile(null);
                }}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
              />
            </div>
          </form>
        )}

        {/* --- Edit Resume Modal --- */}
        {editResumeId && (
          <form
            onSubmit={editTitle}
            onClick={() => setEditResumeId("")}
            className="fixed inset-0 bg-black/70 backdrop-blur z-10 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative bg-white border shadow-md rounded-lg w-full max-w-sm p-6"
            >
              <h2 className="text-xl font-bold mb-4">Edit Resume Title</h2>

              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
                placeholder="Enter Resume Title"
                required
                className="w-full px-4 py-2 mb-6 border border-slate-300 rounded focus:ring-2 focus:ring-red-500"
              />

              <button
                type="submit"
                className="w-full py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Update
              </button>

              <XIcon
                onClick={() => {
                  setEditResumeId("");
                  setTitle("");
                }}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 cursor-pointer transition-colors"
              />
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
