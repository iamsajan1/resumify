import React from "react";
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

const CleanChronological = ({ data, accentColor = "#0ea5e9" }) => {
  const formatDate = (d) => {
    if (!d) return "";
    const [y, m] = d.split("-");
    return new Date(y, m - 1).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  };

  return (
    <>
      {/* Print-friendly reset */}
      <style jsx>{`
        @media print {
          .no-print { display: none; }
          body, .dark-mode { background: white !important; color: black !important; }
          .dark-mode * { color: black !important; }
          .accent { color: #000 !important; border-color: #000 !important; }
        }
      `}</style>

      <div className="dark-mode max-w-4xl mx-auto p-10 bg-gray-900 text-gray-100 font-sans text-sm leading-relaxed">
        {/* Header */}
        <header className="text-center pb-6 border-b-4 mb-8 accent" style={{ borderColor: accentColor }}>
          <h1 className="text-4xl font-bold">{data.personal_info?.full_name}</h1>
          <p className="text-lg font-medium text-gray-300 mt-2">{data.personal_info?.profession}</p>
          <div className="flex justify-center gap-6 mt-4 text-sm text-gray-400 flex-wrap">
            {data.personal_info?.email && <span><Mail size={14} className="sr-only" /> {data.personal_info.email}</span>}
            {data.personal_info?.phone && <span><Phone size={14} className="sr-only" /> {data.personal_info.phone}</span>}
            {data.personal_info?.location && <span><MapPin size={14} className="sr-only" /> {data.personal_info.location}</span>}
            {data.personal_info?.linkedin && <span>linkedin.com/in/{data.personal_info.linkedin.split("/").pop()}</span>}
            {data.personal_info?.website && <span>{new URL(data.personal_info.website).hostname}</span>}
          </div>
        </header>

        {/* Summary */}
        {data.professional_summary && (
          <section className="mb-8">
            <h2 className="text-lg font-bold uppercase tracking-widest mb-3 accent" style={{ color: accentColor }}>
              Summary
            </h2>
            <p className="text-gray-300">{data.professional_summary}</p>
          </section>
        )}

        {/* Experience */}
        {data.experience?.length > 0 && (
          <section className="mb-8">
            <h2 className="text-lg font-bold uppercase tracking-widest mb-4 accent" style={{ color: accentColor }}>
              Experience
            </h2>
            {data.experience.map((job, i) => (
              <div key={i} className="mb-6 bg-gray-800 p-5 rounded-lg border-l-4" style={{ borderLeftColor: accentColor }}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{job.position}</h3>
                    <p className="text-gray-400">{job.company}{job.location ? ` • ${job.location}` : ""}</p>
                  </div>
                  <p className="text-sm text-gray-500">
                    {formatDate(job.start_date)} – {job.is_current ? "Present" : formatDate(job.end_date)}
                  </p>
                </div>
                <ul className="mt-3 text-gray-300 list-disc list-inside space-y-1">
                  {job.description.split("\n").filter(l => l.trim()).map((line, bi) => (
                    <li key={bi}>{line.replace(/^[•-]\s*/, "").trim()}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {data.education?.length > 0 && (
          <section className="mb-8">
            <h2 className="text-lg font-bold uppercase tracking-widest mb-3 accent" style={{ color: accentColor }}>
              Education
            </h2>
            {data.education.map((edu, i) => (
              <div key={i} className="mb-4 bg-gray-800 p-4 rounded">
                <h3 className="font-semibold">{edu.degree}</h3>
                <p className="text-gray-400">{edu.institution}</p>
                <p className="text-sm text-gray-500">{formatDate(edu.graduation_date)}</p>
              </div>
            ))}
          </section>
        )}

        {/* Skills */}
        {data.skills?.length > 0 && (
          <section>
            <h2 className="text-lg font-bold uppercase tracking-widest mb-3 accent" style={{ color: accentColor }}>
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs font-medium rounded-full text-gray-900"
                  style={{ backgroundColor: accentColor }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
};

export default CleanChronological;