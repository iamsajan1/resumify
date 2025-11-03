import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { dummyResumeData } from "../assets/assets";
import {
  ArrowLeftIcon,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  DownloadIcon,
  EyeIcon,
  EyeOff,
  FileText,
  FolderIcon,
  GraduationCap,
  Share,
  Share2,
  Share2Icon,
  Sparkle,
  User,
} from "lucide-react";
import PersonalInfo from "../components/PersonalInfo";
import ResumePreview from "../components/ResumePreview";
import TemplateSelector from "../components/TemplateSelector";
import ColorPicker from "../components/ColorPicker";
import ProfessionalSummary from "../components/ProfessionalSummary";
import ExperienceForm from "../components/ExperienceForm";
 import ProjectForm from "../components/ProjectForm";
import SkillsForm from "../components/SkillsForm";
import { useSelector } from "react-redux";
import api from "../configs/api";
import toast from "react-hot-toast";
import EducationForm from "../components/Educationform";
const ResumeBuilder = () => {
  const { resumeId } = useParams();
  const { user, token } = useSelector((state) => state.auth);

  const [resumeData, setResumeData] = React.useState({
    _id: "",
    title: "",
    personal_info: {},
    professional_summary: "",
    experience: [],
    education: [],
    project: [],
    skills: [],
    templates: "classic",
    accent_color: "#2563eb",
    public: false,
  });

  const [activeSectionIndex, setActiveSectionIndex] = React.useState(0);
  const [removeBackground, setRemoveBackground] = React.useState(false);

  const loadExistingResume = async () => {
    try {
      const {data}=await api.get('/api/resumes/get/' + resumeId , {headers:{
        Authorization:token
      }})
      if(data.resume){
        setResumeData(data.resume)
        document.title=data.resume.title
      }
    } catch (error) {
      console.log(message.error);
      
    }
  };

  useEffect(() => {
    if (resumeId) loadExistingResume();
  }, [resumeId]);

  const sections = [
    { id: "personal", title: "Personal Info", icon: User },
    { id: "summary", title: "Summary", icon: FileText },
    { id: "experience", title: "Experience", icon: Briefcase },
    { id: "education", title: "Education", icon: GraduationCap },
    { id: "projects", title: "Projects", icon: FolderIcon },
    { id: "skills", title: "Skills", icon: Sparkle },
  ];

  const activeSection = sections[activeSectionIndex];

  const changeResumeVisibility = async () => {
    try {
      const formData= new FormData()
      formData.append("resumeId", resumeId)
      formData.append("resumedata",JSON.stringify({ public:!resumeData.public}))
 const {data}=await api.put('/api/resumes/update',formData , {headers:{
        Authorization:token
      }})

setResumeData({...resumeData, public:!resumeData.public})
 toast.success(data.message);
    } catch (error) {
      console.log(message.error);
    }
   };

  const handleShare = () => {
    const frontendUrl = window.location.href.split("/app/")[0];
    const resumeUrl = frontendUrl + "/view/" + resumeId;
    if (navigator.share) {
      navigator.share({ url: resumeUrl, text: "My Resume" });
    } else {
      alert("share function not supported in this browser");
    }
  };

const downloadResume = () => {
  window.print();
};


  const saveResume = async () => {
    try {
     let UpdatedResumeData=structuredClone(resumeData)

     if(typeof resumeData.personal_info.image ==='object'){
      delete UpdatedResumeData.personal_info.image
     }
     const formData= new FormData();
     formData.append('resumeId', resumeId)
     formData.append('resumeData',JSON.stringify(UpdatedResumeData))
     removeBackground && formData.append("removeBackground", "yes")
     typeof resumeData.personal_info.image ==='object' && formData.append("image",resumeData.personal_info.image)
 const {data}=await api.put('/api/resumes/update',formData , {headers:{
        Authorization:token
      }})
      setResumeData(data.resume)
    toast.success("saved")
      }
     catch (error) {
      console.log(message.error);
      
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Link
          to="/app"
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 transition-all"
        >
          <ArrowLeftIcon className="size-4" /> Back to Dashboard
        </Link>
      </div>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 pb-8">
        <div className="grid lg:grid-cols-12 gap-8">
          {/* LEFT PANEL */}
          <div className="relative lg:col-span-5 rounded-lg overflow-hidden">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 pt-1 relative">
              {/* Progress Bar */}
              <hr className="absolute top-0 left-0 right-0 border border-gray-200" />
              <hr
                className="absolute top-0 left-0 h-1 bg-gradient-to-r from-red-500 to-red-600 border-none transition-all duration-700"
                style={{
                  width: `${
                    (activeSectionIndex * 100) / (sections.length - 1)
                  }%`,
                }}
              />

              {/* Section Navigation */}
              <div className="flex justify-between items-center mb-6 border-b border-gray-300 py-1">
                {/* Template Selector */}

                <div className="flex flex-row gap-3">
                  <TemplateSelector
                    selectedTemplate={resumeData.templates}
                    onChange={(newTemplate) =>
                      setResumeData((prev) => ({
                        ...prev,
                        templates: newTemplate,
                      }))
                    }
                  />
                </div>
                <div className="flex flex-row gap-3">
                  {/* Accent Color Picker */}
                  <ColorPicker
                    selectedColor={resumeData.accent_color}
                    onChange={(newColor) =>
                      setResumeData((prev) => ({
                        ...prev,
                        accent_color: newColor,
                      }))
                    }
                  />
                </div>

                {/* Previous / Next Buttons */}
                <div className="flex items-center gap-2">
                  {activeSectionIndex !== 0 && (
                    <button
                      onClick={() =>
                        setActiveSectionIndex((prev) => Math.max(prev - 1, 0))
                      }
                      className="flex items-center gap-1 p-3 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
                    >
                      <ChevronLeft className="size-4" />
                      Previous
                    </button>
                  )}

                  <button
                    onClick={() =>
                      setActiveSectionIndex((prev) =>
                        Math.min(prev + 1, sections.length - 1)
                      )
                    }
                    className={`flex items-center justify-center gap-1 p-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 ${
                      activeSectionIndex === sections.length - 1 &&
                      "opacity-50 cursor-not-allowed"
                    }`}
                    disabled={activeSectionIndex === sections.length - 1}
                  >
                    Next
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              </div>

              {/* Active Section Form */}
              <div className="space-y-6">
                {activeSection.id === "personal" && (
                  <PersonalInfo
                    data={resumeData.personal_info}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        personal_info: data,
                      }))
                    }
                    removeBackground={removeBackground}
                    setRemoveBackground={setRemoveBackground}
                  />
                )}
                {activeSection.id === "summary" && (
                  <ProfessionalSummary
                    data={resumeData.professional_summary}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        professional_summary: data,
                      }))
                    }
                    setResumeData={setResumeData}
                  />
                )}
                {activeSection.id === "experience" && (
                  <ExperienceForm
                    data={resumeData.experience}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        experience: data,
                      }))
                    }
                  />
                )}
                {activeSection.id === "education" && (
                  <EducationForm
                    data={resumeData.education}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        education: data,
                      }))
                    }
                  />
                )}
                {activeSection.id === "projects" && (
                  <ProjectForm
                    data={resumeData.project}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        project: data,
                      }))
                    }
                  />
                )}
                {activeSection.id === "skills" && (
                  <SkillsForm
                    data={resumeData.skills}
                    onChange={(data) =>
                      setResumeData((prev) => ({
                        ...prev,
                        skills: data,
                      }))
                    }
                  />
                )}
              </div>
               <button
    onClick={saveResume}
    className="flex items-center p-2 px-6 gap-2 font-medium 
    bg-gradient-to-br from-red-100 to-red-200 text-red-700 rounded-lg 
    ring-red-300 hover:ring transition-all hover:scale-[1.03]  py-2 mt-6 text-sm"
  >
    <FileText className="size-4" />
    Save Changes
  </button>
            </div>
          </div>

          {/* RIGHT PANEL (Preview) */}
          <div className="lg:col-span-7 max-lg:mt-6">
            <div className="relative w-full">
              <div
                className=" absolute bottom-3 left-0 right-0 flex items-center
                justify-end gap-2"
              >
                {resumeData.public && (
                  <button
                    onClick={handleShare}
                    className=" flex items-center p-2 px-4 gap-2 text-xs
                    bg-gradient-to-br from-red-100 to-red-200 text-red-600
                    rounded-lg ring-red-300 hover:ring transition-colors"
                  >
                    <Share2Icon className="size-4" /> Share
                  </button>
                )}
                <button
                  onClick={changeResumeVisibility}
                  className="flex items-center p-2 px-4 gap-2 text-xs
                    bg-gradient-to-br from-red-100 to-red-200 text-red-600
                    rounded-lg ring-red-300 hover:ring transition-colors"
                >
                  {resumeData.public ? (
                    <EyeIcon className="size-4" />
                  ) : (
                    <EyeOff className="size-4" />
                  )}
                  {resumeData.public ? "Public" : "Private"}
                </button>
                <button
                  onClick={downloadResume}
                  className="flex items-center p-2 px-4 gap-2 text-xs
                    bg-gradient-to-br from-red-100 to-red-200 text-red-600
                    rounded-lg ring-red-300 hover:ring transition-colors"
                >
                  <DownloadIcon className="size-4" />
                  Download
                </button>
              </div>
            </div>
             
              <ResumePreview
                data={resumeData}
                template={resumeData.templates}
                accentColor={resumeData.accent_color}
                classes="print:p-6"
              />
         
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
