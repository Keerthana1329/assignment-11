import React from 'react';


function Head() {
  return (
        <div
      className="w-full h-screen bg-cover bg-center relative flex items-center justify-center"
      style={{ backgroundImage: "url('https://t4.ftcdn.net/jpg/03/00/13/51/360_F_300135186_OLvr4cgD5uiiidmPKXh5dtn2we2oWDbl.jpg')" }}
    >
      {/* Glass outline container */}
      <div className="w-[90%] h-[50%] fixed bg-white/ p-10 rounded max-w-2xl border border-white/30 backdrop-blur-md">

        <h1 className="text-white text-6xl font-bold leading-tight">
          Building <span className="text-yellow-300">the Future</span>
        </h1>

        <p className="text-white-300 max-w-2xl mt-5">
          Gopi Development is a global full-service construction company with a commitment to excellence and quality.
        </p>

         </div>
    </div>
  )
}

export default Head
