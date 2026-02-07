import React from 'react'

const Features = () => {
  return (
    <>
    <section id='features' className='w-full'>

    <div className="feature bg-[#f7f3f2] flex items-start flex-col justify-between md:w-[75%] md:mx-50 w-full md:py-15 py-8  rounded-xl shadow-md">

    <div className=' ml-10'><h2 className="text-2xl md:font-extrabold font-bold mb-4 text-[#333]"> Features</h2></div>

   <div className='flex items-center justify-start gap-6 flex-wrap mt-4 md:ml-8 ml-10 mr-10' >

 <div className='bg-white py-5 px-7 rounded-xl  md:w-[30%] md:h-[40%] border border-blue-50  hover:border-blue-800 hover:-translate-y-1.5 transition-transform duration-500 '>
    <h1>📈</h1>
    <h1 className='font-bold text-[18px] '>Skill Growth & Job Readiness</h1>
    <p className='md:text-[#4b5563] text-[#2a2b2f]'>Track your real development progress and see exactly how close you are to being job-ready.</p>
    </div>

    <div className='bg-white p-8 rounded-xl   md:w-[30%] md:h-[40%] border border-blue-50  hover:border-blue-800 hover:-translate-y-1.5 transition-transform duration-500 '>
       <h1>🔁</h1>
    <h1 className='font-bold text-[18px]'>Consistency & Motivation</h1>
    <p className='md:text-[#4b5563] text-[#2a2b2f]'>Build daily coding habits with streaks, reminders, and challenges.</p>
    </div>

    <div className='bg-white p-7 rounded-xl   md:w-[30%] md:h-[40%] border border-blue-50  hover:border-blue-800 hover:-translate-y-1.5 transition-transform duration-500 '>
       <h1>🌐</h1>
    <h1 className='font-bold text-[18px]'>Portfolio & Recruiters</h1>
    <p className='md:text-[#4b5563] text-[#2a2b2f]'>Showcase your work and connect with recruiters the right way.</p>
    </div>

    <div className='bg-white p-7 rounded-xl   md:w-[30%] md:h-[40%] border border-blue-50  hover:border-blue-800 hover:-translate-y-1.5 transition-transform duration-500 '>
       <h1>🤝</h1>
    <h1 className='font-bold text-[18px]'>Developer Community</h1>
    <p className='md:text-[#4b5563] text-[#2a2b2f]'>Join groups, get feedback, and grow together.</p>
    </div>

   </div>




    </div>


    </section>
    </>
  )
}

export default Features
