import React from 'react'

const Dashboard = () => {
  return (
    <>
    <section id='Dashboard' className='w-full'>
    
    <div className="  flex justify-center md:gap-15 gap-10 items-center md:flex-row flex-col  bg-[rgba(28,31,38,1)] my-10  py-10  md:ml-50 ml-0 md:mr-44 mr-0 rounded-xl shadow-md">
          <div className="left py-2 w-full md:px-0 px-7 md:w-[50%] ">
            <h1 className="md:text-[40px] text-[26px] font-bold text-white md:mb-4 mb-2 leading-tight">
              See your full growth journey in one dashboard.
            </h1>
            <p className="md:text-[#595c5f] text-white/90 tracking-tight  text-[17px] md:mb-3 mb-5">
            Track skills, streaks, and projects in a clean, real-time interface designed for developers.
            </p>
            <button className="text-white/90 transition-transform duration-400   hover:-translate-y-0.5   cursor-pointer bg-[#6C63FF]  hover:text-blue-500 hover:bg-transparent border-2 border-[rgba(28,31,38,1)] hover:border-blue-800 py-2.5 font-bold px-4 rounded-[7px]">
              Try Live Demo
            </button>
           
          </div>

          <div className="right w-[82%] md:w-[30%]   ">
            <div className="bg-[#22252b] rounded-xl p-4   w-full ">
              <h2 className="text-white/90 font-medium md:text-xl text-[18px] mb-1">
               Live Preview
              </h2>

              <h3 className="text-white/90 font-medium md:text-[16px] text-[15px]">HTML</h3>
              <div className="bar bg-[#2a2f3a] rounded-full w-full h-2.5 mb-3 overflow-hidden">
                <div className="fill bg-[#6C63FF]  h-full w-0 transition-all duration-1000 rounded-full" data-width='70%'></div>
              </div>

              <h3 className="text-white/90 font-medium md:text-[16px] text-[15px]">CSS</h3>
              <div className="bar bg-[#2a2f3a] rounded-full w-full h-2.5 mb-3 overflow-hidden">
                  <div className="fill bg-[#6C63FF]  h-full w-0 transition-all duration-1000 rounded-full" data-width="55%"></div>
              </div>
 
              <h3 className="text-white/90 font-medium md:text-[16px] text-[15px]">React</h3>
              <div className="bar bg-[#2a2f3a] rounded-full w-full h-2.5 mb-3 overflow-hidden">
                  <div className="fill bg-[#6C63FF]  h-full w-0 transition-all duration-1000 rounded-full" data-width="48%"></div>
              </div>

              <div className="bg-[#111827] text-[#F59E0B]  flex justify-center items-center font-bold  rounded-xl w-full h-15 ">
                🔥 Weekly Streak: 5 Days
              </div>
            </div>
          </div>
        </div>



        
    </section>
    </>
  )
}

export default Dashboard
