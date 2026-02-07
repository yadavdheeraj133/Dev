import {React, useEffect } from "react";

const Hero = () => {


 useEffect( ()=>{
   let fill = document.querySelectorAll(".fill")

  fill.forEach((bars)=>{
   setTimeout(() => {
    bars.style.width = bars.dataset.width
   }, 300);
  })
 }, [])




  return (
    <div>
      <section id="Hero" className="w-full mt-10">
        <div className="w-full flex flex-col  md:flex-row justify-center gap-10 items-center py-10 px-4  ">
         
          <div className="left py-2 md:py-10  w-full md:w-[30%] px-5 ">
            <h1 className="text-[40px]  font-bold text-[rgba(28,31,38,1)] mb-4 leading-tight">
              Track your skills. Build consistency. Get hired.
            </h1>
            <p className="md:text-[#4b5563] text-[#1e1f21] tracking-tight  text-[17px] mb-5 md:mb-3">
              Dev Tracker helps frontend developers visualize growth, stay
              consistent, and showcase real progress to recruiters.
            </p>
            <button className="text-white/90 transition-transform duration-400   hover:-translate-y-0.5   cursor-pointer bg-[#6C63FF]  hover:text-blue-500 hover:bg-[rgba(28,31,38,1)] py-2.5 font-bold px-4 rounded-[7px]">
              Get Started
            </button>
            <button className="text-[#6C63FF] mx-5 transition-transform duration-400   hover:-translate-y-0.5   cursor-pointer bg-transparent  border-2 border-[#6C63FF]  hover:text-blue-500 hover:bg-[rgba(28,31,38,1)] py-2.5 font-bold px-4 rounded-[7px]">
              View Demo
            </button>
          </div>

          <div className="right  w-full md:w-[35%] md:px-0 px-3 ">
            <div className="bg-[rgba(28,31,38,1)] rounded-xl p-6  w-full ">
              <h2 className="text-white/90 font-medium md:text-xl text-[18px] mb-1">
                Skill Progress
              </h2>

              <h3 className="text-white/90 font-medium md:text-[16px] text-[15px]">HTML</h3>
              <div className="bar bg-[#2a2f3a] rounded-full w-full h-2.5 mb-3 overflow-hidden">
                <div className="fill bg-amber-400 h-full w-0 transition-all duration-1000 rounded-full" data-width='85%'></div>
              </div>

              <h3 className="text-white/90 font-medium md:text-[16px] text-[15px]">CSS</h3>
              <div className="bar bg-[#2a2f3a] rounded-full w-full h-2.5 mb-3 overflow-hidden">
                  <div className="fill bg-amber-400 h-full w-0 transition-all duration-1000 rounded-full" data-width="75%"></div>
              </div>

              <h3 className="text-white/90 font-medium md:text-[16px] text-[15px]">React</h3>
              <div className="bar bg-[#2a2f3a] rounded-full w-full h-2.5 mb-3 overflow-hidden">
                  <div className="fill bg-amber-400 h-full w-0 transition-all duration-1000 rounded-full" data-width="65%"></div>
              </div>

              <div className="bg-[#111827] text-[#F59E0B]  flex justify-center items-center font-bold  rounded-xl w-full h-15 ">
                🔥 Weekly Streak: 5 Days
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;


