import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Download, Loader2 } from "lucide-react";
import ResumePreview from "../components/ResumePreview";
import { dummyResumeData } from "../assets/assets";
import api from "../configs/api";

const Preview = () => {
  const { resumeId } = useParams();
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
  const loadResume = async () => {
    try {
      setLoading(true);
      const { data } = await api.get("/api/resumes/public/" + resumeId);
      setResumeData(data.resume);
    } catch (err) {
      setError("Failed to load resume");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  loadResume(); // ✅ CALL the function
}, [resumeId]);


  const handleDownload = () => {
    window.print();
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="size-12 text-red-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading resume...</p>
        </div>
      </div>
    );
  }

  // Error State
  if (error || !resumeData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="size-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-3xl">⚠️</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {error || "Resume Not Found"}
          </h2>
          <p className="text-gray-600 mb-6">
            The resume you're looking for doesn't exist or is not available for
            viewing.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <ArrowLeft className="size-4" />
            Go to Homepage
          </Link>
        </div>
      </div>
    );
  }

  // Success State - Show Resume
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                to="/"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="size-5" />
                <span className="font-medium">Back</span>
              </Link>
              <div className="h-6 w-px bg-gray-300" />
              <h1 className="text-xl font-semibold text-gray-900">
                {resumeData.title || "Resume Preview"}
              </h1>
            </div>

            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <Download className="size-4" />
              Download PDF
            </button>
          </div>
        </div>
      </header>

      {/* Resume Preview */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-4">
          <ResumePreview
            data={resumeData}
            template={resumeData.templates}
            accentColor={resumeData.accent_color}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-gray-600 text-sm">
          <p>
            Created with{" "}
            <span className="text-red-600 font-semibold">Resumify</span>
          </p>
        </div>
      </footer>

      {/* Print Styles */}
      <style>{`
        @media print {
          header,
          footer,
          button {
            display: none !important;
          }

          main {
            padding: 0 !important;
            margin: 0 !important;
          }

          .bg-gray-50,
          .bg-white {
            background: white !important;
          }

          .shadow-lg,
          .rounded-lg {
            box-shadow: none !important;
            border-radius: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Preview;
