import React from "react";
import { Mail, Phone, MapPin, Globe, Linkedin, Calendar, Briefcase, GraduationCap, Code, Star } from "lucide-react";

const CenteredElegance = ({ data, accentColor = "#1e40af" }) => {
  const formatDate = (d) => {
    if (!d) return "";
    const [year, month] = d.split("-");
    const date = new Date(year, month - 1);
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short" });
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-white shadow-xl overflow-hidden font-sans">
      {/* Header with Accent Bar */}
      <header className="relative bg-gradient-to-br from-gray-50 to-gray-100 border-b-4" style={{ borderColor: accentColor }}>
        <div className="absolute left-0 top-0 bottom-0 w-2" style={{ backgroundColor: accentColor }}></div>
        
        <div className="pl-8 pr-6 py-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
            {/* Initials Circle */}
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold text-white shadow-lg"
              style={{ backgroundColor: accentColor }}
            >
              {getInitials(data.personal_info?.full_name || "")}
            </div>

            {/* Name & Title */}
            <div>
              <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                {data.personal_info?.full_name}
              </h1>
              <p className="text-lg font-medium text-gray-700 mt-1">
                {data.personal_info?.profession}
              </p>
            </div>
          </div>

          {/* Contact Icons */}
          <div className="flex gap-4 text-gray-600">
            {data.personal_info?.email && (
              <a href={`mailto:${data.personal_info.email}`} className="hover:text-gray-900 transition-colors">
                <Mail size={20} />
              </a>
            )}
            {data.personal_info?.phone && (
              <a href={`tel:${data.personal_info.phone}`} className="hover:text-gray-900 transition-colors">
                <Phone size={20} />
              </a>
            )}
            {data.personal_info?.location && (
              <div className="flex items-center gap-1 text-sm">
                <MapPin size={18} />
                <span>{data.personal_info.location}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
        {/* Left Column - Sidebar */}
        <aside className="space-y-8">
          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-700 mb-3" style={{ color: accentColor }}>
              Contact
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              {data.personal_info?.linkedin && (
                <p className="flex items-center gap-2">
                  <Linkedin size={16} className="text-gray-500" />
                  <a href={data.personal_info.linkedin} className="hover:underline" target="_blank" rel="noopener noreferrer">
                    LinkedIn Profile
                  </a>
                </p>
              )}
              {data.personal_info?.website && (
                <p className="flex items-center gap-2">
                  <Globe size={16} className="text-gray-500" />
                  <a href={data.personal_info.website} className="hover:underline" target="_blank" rel="noopener noreferrer">
                    Portfolio
                  </a>
                </p>
              )}
            </div>
          </div>

          {/* Skills */}
          {data.skills?.length > 0 && (
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-700 mb-3" style={{ color: accentColor }}>
                Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs font-medium rounded-full text-white shadow-sm"
                    style={{ backgroundColor: accentColor }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Certifications / Awards */}
          {data.certifications?.length > 0 && (
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-700 mb-3" style={{ color: accentColor }}>
                Certifications
              </h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {data.certifications.map((cert, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Star size={14} className="mt-0.5 text-yellow-500" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>

        {/* Right Column - Main Content */}
        <main className="md:col-span-2 space-y-8">
          {/* Professional Summary */}
          {data.professional_summary && (
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 border-b pb-1" style={{ borderColor: accentColor }}>
                Professional Summary
              </h2>
              <p className="text-sm leading-relaxed text-gray-700">{data.professional_summary}</p>
            </section>
          )}

          {/* Experience */}
          {data.experience?.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-1" style={{ borderColor: accentColor }}>
                Experience
              </h2>
              <div className="space-y-5">
                {data.experience.map((exp, i) => (
                  <div key={i} className="group relative pl-8 border-l-2 border-gray-200 hover:border-gray-400 transition-colors">
                    <div className="absolute -left-2 top-1 w-4 h-4 rounded-full border-2 border-white shadow" style={{ backgroundColor: accentColor }}></div>
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                          <p className="text-sm text-gray-600 flex items-center gap-1 mt-0.5">
                            <Briefcase size={14} />
                            {exp.company}
                          </p>
                        </div>
                        <span className="text-xs font-medium text-gray-500 flex items-center gap-1">
                          <Calendar size={14} />
                          {formatDate(exp.start_date)} – {exp.is_current ? "Present" : formatDate(exp.end_date)}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-gray-700 whitespace-pre-line">{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {data.education?.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-1" style={{ borderColor: accentColor }}>
                Education
              </h2>
              <div className="space-y-4">
                {data.education.map((edu, i) => (
                  <div key={i} className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                      <p className="text-sm text-gray-600 flex items-center gap-1 mt-0.5">
                        <GraduationCap size={14} />
                        {edu.institution}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-gray-500">
                      {formatDate(edu.graduation_date)}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects (Optional Bonus) */}
          {data.projects?.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-4 border-b pb-1" style={{ borderColor: accentColor }}>
                Key Projects
              </h2>
              <div className="grid gap-3">
                {data.projects.map((proj, i) => (
                  <div key={i} className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                        <Code size={16} />
                        {proj.name}
                      </h4>
                      {proj.link && (
                        <a href={proj.link} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">
                          View →
                        </a>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{proj.description}</p>
                    {proj.tech && (
                      <p className="text-xs text-gray-500 mt-2">
                        <span className="font-medium">Tech:</span> {proj.tech}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default CenteredElegance;