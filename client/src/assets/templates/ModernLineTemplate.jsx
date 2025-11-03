import React from "react";
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

const ModernLineTemplate = ({ data, accentColor }) => {
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month] = dateStr.split("-");
    return new Date(year, month - 1).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
    });
  };

  return (
    <div className="max-w-5xl mx-auto bg-white text-zinc-800 border border-zinc-300">
      <div className="flex">
        {/* Left Bar */}
        <aside
          className="w-1/3 p-6 text-sm text-zinc-700"
          style={{ background: accentColor + "10", borderRight: `3px solid ${accentColor}` }}
        >
          <h1 className="text-xl font-bold text-zinc-900 mb-1">
            {data.personal_info?.full_name || "Your Name"}
          </h1>
          <p className="text-zinc-600 mb-6">
            {data.personal_info?.profession || "Your Profession"}
          </p>

          <section className="space-y-2 mb-6">
            {data.personal_info?.email && (
              <div className="flex items-start gap-2 break-all">
                <Mail size={14} style={{ color: accentColor }} />
                <span>{data.personal_info.email}</span>
              </div>
            )}
            {data.personal_info?.phone && (
              <div className="flex items-start gap-2">
                <Phone size={14} style={{ color: accentColor }} />
                <span>{data.personal_info.phone}</span>
              </div>
            )}
            {data.personal_info?.location && (
              <div className="flex items-start gap-2">
                <MapPin size={14} style={{ color: accentColor }} />
                <span>{data.personal_info.location}</span>
              </div>
            )}
            {data.personal_info?.linkedin && (
              <div className="flex items-start gap-2 break-all">
                <Linkedin size={14} style={{ color: accentColor }} />
                <span>{data.personal_info.linkedin}</span>
              </div>
            )}
            {data.personal_info?.website && (
              <div className="flex items-start gap-2 break-all">
                <Globe size={14} style={{ color: accentColor }} />
                <span>{data.personal_info.website}</span>
              </div>
            )}
          </section>

          {data.skills?.length > 0 && (
            <section>
              <h2 className="text-xs font-semibold text-zinc-500 tracking-widest mb-2">SKILLS</h2>
              <ul className="space-y-1">
                {data.skills.map((s, i) => (
                  <li key={i}>• {s}</li>
                ))}
              </ul>
            </section>
          )}
        </aside>

        {/* Main Section */}
        <main className="w-2/3 p-8">
          {data.professional_summary && (
            <section className="mb-6">
              <h2
                className="text-xs font-semibold tracking-widest mb-2"
                style={{ color: accentColor }}
              >
                SUMMARY
              </h2>
              <p className="text-sm leading-relaxed">{data.professional_summary}</p>
            </section>
          )}

          {data.experience?.length > 0 && (
            <section className="mb-6">
              <h2
                className="text-xs font-semibold tracking-widest mb-2"
                style={{ color: accentColor }}
              >
                EXPERIENCE
              </h2>
              <div className="space-y-4">
                {data.experience.map((exp, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm font-semibold text-zinc-900">
                      <span>{exp.position}</span>
                      <span className="text-zinc-500 text-xs">
                        {formatDate(exp.start_date)} -{" "}
                        {exp.is_current ? "Present" : formatDate(exp.end_date)}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-600 mb-1">{exp.company}</p>
                    <p className="text-sm text-zinc-700 whitespace-pre-line">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.education?.length > 0 && (
            <section>
              <h2
                className="text-xs font-semibold tracking-widest mb-2"
                style={{ color: accentColor }}
              >
                EDUCATION
              </h2>
              {data.education.map((edu, i) => (
                <div key={i} className="mb-2">
                  <p className="font-semibold">{edu.degree}</p>
                  <p className="text-sm text-zinc-700">{edu.institution}</p>
                  <p className="text-xs text-zinc-500">{formatDate(edu.graduation_date)}</p>
                </div>
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default ModernLineTemplate;
