import React from "react";
import ModernTemplate from "../assets/templates/ModernTemplate";
import MinimalTemplate from "../assets/templates/MinimalTemplate";
import MinimalImageTemplate from "../assets/templates/MinimalImageTemplate";
import ClassicTemplate from "../assets/templates/ClassicTemplate";
import ModernLineTemplate from "../assets/templates/ModernLineTemplate";
import CenteredElegance from "../assets/templates/CenteredEleganceTemplate";
import ATSOptimizedPro from "../assets/templates/ATSOptimizedPro";
import CleanChronological from "../assets/templates/CleanChronological";
  
const ResumePreview = ({ data, template, accentColor, classes = "" }) => {
  const renderTemplate = () => {
    switch (template) {
      case "modern":
        return <ModernTemplate data={data} accentColor={accentColor} />;
      case "minimal":
        return <ModernLineTemplate data={data} accentColor={accentColor} />;
      case "minimal-line":
        return <MinimalTemplate data={data} accentColor={accentColor} />;
      case "Centered-Elegance":
        return <CenteredElegance data={data} accentColor={accentColor} />;
      case "minimal-image":
        return <MinimalImageTemplate data={data} accentColor={accentColor} />;
      case "CleanChrono-logical":
        return <CleanChronological data={data} accentColor={accentColor} />;
      case "ATS-OptimizedPro":
        return <ATSOptimizedPro data={data} accentColor={accentColor} />;
      default:
        return <ClassicTemplate data={data} accentColor={accentColor} />;
    }
  };

  return (
    <div className="w-full bg-gray-100 flex justify-center p-4">
      <div
        id="resume-preview"
        className={`relative bg-white shadow-lg border border-gray-300 overflow-y-auto 
          max-h-[90vh] w-full md:w-[850px] mx-auto rounded-lg p-6 print:shadow-none 
          print:border-none print:overflow-visible print:p-0 ${classes}`}
      >
        {renderTemplate()}
      </div>

      {/* Prevent long descriptions or overflowing text */}
   <style jsx>{`
  @page {
    size: letter; /* US Letter size */
    margin: 0;    /* No margin */
}

  @media print {
    html, body {
      width: 8.5in;
      height: 11in;
      overflow: hidden;
    }

    body * {
      visibility: visible;
    }

    #resume-preview {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
      height: auto;
      margin: 0;
      padding: 0;
      box-shadow: none !important;
      border: none !important;
    }
  }
`}</style>

    </div>
  );
};

export default ResumePreview;
