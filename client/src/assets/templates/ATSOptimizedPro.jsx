import React from "react";
import { Mail, Phone, MapPin, Globe, Linkedin } from "lucide-react";

const ATSOptimizedPro = ({ data, accentColor = "#1f2937" }) => {
  const formatDate = (d) => {
    if (!d) return "";
    const [year, month] = d.split("-");
    const date = new Date(year, month - 1);
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short" });
  };

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white font-sans text-sm leading-relaxed">
      {/* ==================== HEADER ==================== */}
      <header className="mb-8 pb-6 border-b-2" style={{ borderColor: accentColor }}>
        <h1 className="text-3xl font-bold text-gray-900">
          {data.personal_info?.full_name || "Your Name"}
        </h1>
        <p className="text-lg font-medium text-gray-700 mt-1">
          {data.personal_info?.profession || "Profession"}
        </p>

        <div className="flex flex-wrap gap-x-6 gap-y-1 mt-3 text-sm text-gray-600">
          {data.personal_info?.email && (
            <p className="flex items-center gap-1">
              <Mail size={14} className="sr-only" /> {/* Hidden from ATS */}
              {data.personal_info.email}
            </p>
          )}
          {data.personal_info?.phone && (
            <p className="flex items-center gap-1">
              <Phone size={14} className="sr-only" />
              {data.personal_info.phone}
            </p>
          )}
          {data.personal_info?.location && (
            <p className="flex items-center gap-1">
              <MapPin size={14} className="sr-only" />
              {data.personal_info.location}
            </p>
          )}
          {data.personal_info?.linkedin && (
            <p>
              <Linkedin size={14} className="sr-only" />
              linkedin.com/in/{data.personal_info.linkedin.split("/").pop()}
            </p>
          )}
          {data.personal_info?.website && (
            <p>
              <Globe size={14} className="sr-only" />
              {new URL(data.personal_info.website).hostname}
            </p>
          )}
        </div>
      </header>

      {/* ==================== SUMMARY ==================== */}
      {data.professional_summary && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-2 uppercase tracking-wider" style={{ color: accentColor }}>
            Professional Summary
          </h2>
          <p className="text-gray-700">{data.professional_summary}</p>
        </section>
      )}

      {/* ==================== EXPERIENCE ==================== */}
      {data.experience?.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wider" style={{ color: accentColor }}>
            Experience
          </h2>
          {data.experience.map((exp, i) => (
            <div key={i} className="mb-5">
              <h3 className="font-semibold text-gray-900">
                {exp.position} | {exp.company}
              </h3>
              <p className="text-gray-600 text-sm">
                {formatDate(exp.start_date)} – {exp.is_current ? "Present" : formatDate(exp.end_date)}
                {exp.location ? ` | ${exp.location}` : ""}
              </p>
              <ul className="mt-2 text-gray-700 list-disc list-inside space-y-1">
                {exp.description
                  .split("\n")
                  .filter((line) => line.trim())
                  .map((bullet, bi) => (
                    <li key={bi}>{bullet.replace(/^[•-]\s*/, "").trim()}</li>
                  ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {/* ==================== EDUCATION ==================== */}
      {data.education?.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wider" style={{ color: accentColor }}>
            Education
          </h2>
          {data.education.map((edu, i) => (
            <div key={i} className="mb-4">
              <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
              <p className="text-gray-700">
                {edu.institution}
                {edu.location ? `, ${edu.location}` : ""}
              </p>
              <p className="text-sm text-gray-600">
                {formatDate(edu.graduation_date)}
                {edu.gpa ? ` | GPA: ${edu.gpa}` : ""}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* ==================== SKILLS ==================== */}
      {data.skills?.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wider" style={{ color: accentColor }}>
            Skills
          </h2>
          <p className="text-gray-700">
            {data.skills.join(" | ")}
          </p>
        </section>
      )}

      {/* ==================== CERTIFICATIONS ==================== */}
      {data.certifications?.length > 0 && (
        <section className="mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wider" style={{ color: accentColor }}>
            Certifications
          </h2>
          <ul className="text-gray-700 list-disc list-inside space-y-1">
            {data.certifications.map((cert, i) => (
              <li key={i}>{cert}</li>
            ))}
          </ul>
        </section>
      )}

      {/* ==================== PROJECTS (Optional) ==================== */}
      {data.projects?.length > 0 && (
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-3 uppercase tracking-wider" style={{ color: accentColor }}>
            Projects
          </h2>
          {data.projects.map((proj, i) => (
            <div key={i} className="mb-4">
              <h3 className="font-semibold text-gray-900">{proj.name}</h3>
              {proj.link ? (
                <p className="text-sm text-gray-600">({proj.link})</p>
              ) : null}
              <p className="text-gray-700 mt-1">{proj.description}</p>
              {proj.tech && (
                <p className="text-sm text-gray-600 mt-1">
                  <strong>Technologies:</strong> {proj.tech}
                </p>
              )}
            </div>
          ))}
        </section>
      )}
    </div>
  );
};

export default ATSOptimizedPro;