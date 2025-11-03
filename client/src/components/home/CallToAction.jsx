import React from 'react'

const CallToAction = () => {
  return (
    <>
      <div id='cta' className="flex mt-28 flex-col items-center justify-center mx-auto max-md:mx-2 max-md:px-2 max-w-5xl w-full text-center rounded-2xl py-20 md:py-24 bg-[url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat shadow-lg">
        
        <h1 className="text-2xl md:text-4xl font-semibold text-white max-w-2xl leading-snug">
          Build Your Professional Resume in Minutes with <span className="text-red-400">AI</span>
        </h1>

        <div className="h-[3px] w-32 my-3 bg-gradient-to-r from-red-500 to-red-700 rounded-full"></div>

        <p className="text-sm md:text-base text-gray-100 max-w-xl mt-2">
          Let Resumify’s AI create your personalized, job-winning resume — fast, smart, and professional.
        </p>

        <button className="px-8 py-2.5 mt-6 text-sm md:text-base bg-gradient-to-r from-red-600 to-red-500 hover:scale-105 transition-transform duration-300 text-white rounded-full shadow-md">
          Create My Resume
        </button>
      </div>

      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
          * {
            font-family: 'Poppins', sans-serif;
          }
        `}
      </style>
    </>
  )
}

export default CallToAction
