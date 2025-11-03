import {
  BriefcaseBusiness,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  User,
  User2,
} from "lucide-react";
import React from "react";

const PersonalInfo = ({
  data = {},  // ✅ safe default
  onChange,
  removeBackground,
  setRemoveBackground,
}) => {
  const handleChange = (field, value) => {
    onChange?.({ ...data, [field]: value }); // ✅ safe call
  };

  const fields = [
    {
      key: "full_name",
      label: "Full Name",
      type: "text",
      icon: User2,
      placeholder: "Enter your full name",
      required: true,
    },
    {
      key: "email",
      label: "Email Address",
      type: "email",
      icon: Mail,
      placeholder: "Enter your email",
      required: true,
    },
    {
      key: "phone",
      label: "Phone Number",
      type: "tel",
      icon: Phone,
      placeholder: "Enter your phone number",
    },
    {
      key: "location",
      label: "Location",
      type: "text",
      icon: MapPin,
      placeholder: "Enter your address",
    },
    {
      key: "profession",
      label: "Profession",
      type: "text",
      icon: BriefcaseBusiness,
      placeholder: "Enter your profession",
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      type: "url",
      icon: Linkedin,
      placeholder: "Enter your LinkedIn profile URL",
    },
    {
      key: "website",
      label: "Website",
      type: "url",
      icon: Globe,
      placeholder: "Enter your personal website URL",
    },
  ];

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
      <p className="text-sm text-gray-600">
        Get started by filling out your personal information below.
      </p>

      {/* ✅ Image Upload */}
      <div className="flex items-center gap-4 mt-4">
        <label className="cursor-pointer">
          {data?.image ? (
            <img
              src={
                typeof data.image === "string"
                  ? data.image
                  : URL.createObjectURL(data.image)
              }
              alt="User"
              className="w-16 h-16 rounded-full object-cover ring-1 ring-slate-300 hover:opacity-80"
            />
          ) : (
            <div className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-700">
              <User className="size-10 p-2.5 border rounded-full" />
              <span>Upload Image</span>
            </div>
          )}

          <input
            type="file"
            accept="image/jpeg,image/png"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                handleChange("image", e.target.files[0]);
              }
            }}
          />
        </label>

        {/* ✅ Remove background toggle */}
        {typeof data?.image==='object' && (
          <div className="flex flex-col gap-1 text-sm">
            <p className="font-medium text-gray-700">Remove Background</p>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                className="sr-only peer"
                checked={removeBackground}
                onChange={() => setRemoveBackground?.((prev) => !prev)}
               />
              <div className="w-9 h-5 bg-slate-300 rounded-full peer peer-checked:bg-red-600 transition-colors duration-200 relative">
                <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-4"></span>
              </div>
            </label>
          </div>
        )}
      </div>

      {/* ✅ Input fields */}
      {fields.map((field) => {
        const Icon = field.icon;
        return (
          <div key={field.key} className="mt-5">
            <label className="flex items-center gap-2 text-sm font-medium text-gray-600">
              <Icon className="size-4" />
              {field.label}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <input
              type={field.type}
              value={data[field.key] || ""}
              onChange={(e) => handleChange(field.key, e.target.value)}
              placeholder={field.placeholder}
              required={field.required || false}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
            />
          </div>
        );
      })}
    </div>
  );
};

export default PersonalInfo;
