import React from 'react'

const Footer = () => {
  return (
    <div className="w-full h-[40px] bg-black/10 px-4 flex items-center justify-center">
      <h1 className="text-sm text-gray-500">
  © {new Date().getFullYear()}{" "}
  <span className="bg-gradient-to-r from-violet-500 via-pink-500 to-yellow-500 bg-clip-text text-transparent">
    Tasky
  </span>{" "}
  — All-in-one task management solution. All rights reserved.
</h1>

    </div>
  )
}

export default Footer
