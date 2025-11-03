import React from 'react'

const Title = ({ title, description }) => {
  return (
    <div className="text-center mt-6 text-slate-700 flex flex-col items- my-6">
      <h1 className="text-3xl sm:text-4xl md:text-4xl font-medium mb-3">{title}</h1>
      <p className="text-center text-slate-500 max-w-2xl mt-4">
        {description}
      </p>
    </div>
  )
}

export default Title
