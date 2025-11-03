import { ZapIcon } from "lucide-react";
import React from "react";
import Title from "./Title";

const Features = () => {
  return (
    <div
      id="features"
      className="flex flex-col items-center my-10 scroll-mt-12"
    >
     <div className="flex items-center gap-2 text-sm text-red-800 bg-red-100 border border-red-200 rounded-full px-6 mb-12 py-1.5">
  <ZapIcon className="size-4 text-red-600" />
  <span>AI-assisted resumes created in seconds</span>
</div>
<Title title={"AI-assisted resumes created in seconds"}
 description={"Get your resume ready in no time with our AI-powered tool."} />


      <div className="relative mx-auto max-w-5xl px-4">
        {/* Background gradient blob */}
        <div className="absolute -z-50 size-[400px] -top-10 -left-20 aspect-square rounded-full bg-red-500/30 blur-3xl"></div>

        {/* Intro text */}
        {/* <p className="text-slate-800 text-lg text-left max-w-3xl">
          Resumify leverages AI to help you craft professional resumes
          effortlessly. Transform your experience and skills into polished,
          interview-winning resumes in minutes.
        </p> */}

        <div className="grid grid-cols-1 md:grid-cols-3 mt-8 gap-10">
          {/* Showcase image */}
          <div className="md:col-span-2">
            <img
              alt="AI Resume Builder Showcase"
              src="https://img.freepik.com/free-photo/startup-business-people-working-laptop_1150-12299.jpg"
              className="rounded-xl shadow-lg"
            />
          </div>

          {/* Features text */}
          <div className="md:col-span-1">
            <img
              alt="User interacting with AI Resume Builder"
              className="hover:-translate-y-0.5 transition duration-300 rounded-lg"
              src="https://img.freepik.com/free-photo/businesswoman-working-laptop-office_1150-12860.jpg"
            />
            <h3 className="text-[24px]/7.5 text-slate-800 font-medium mt-6">
              AI-Powered Resume Builder
            </h3>
            <p className="text-slate-600 mt-2">
              Get instant suggestions and optimized formatting to make your
              resume stand out to recruiters.
            </p>
            <a
              href="/learn-more"
              className="group flex items-center gap-2 mt-4 text-red-600 hover:text-red-700 transition"
            >
              Learn more about Resumify
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-arrow-up-right size-5 group-hover:translate-x-0.5 transition duration-300"
                aria-hidden="true"
              >
                <path d="M7 7h10v10"></path>
                <path d="M7 17 17 7"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');

        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>
    </div>
  );
};

export default Features;
