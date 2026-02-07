import React, { useState } from 'react'

const Footer = () => {

  return (
    <footer className="bg-gradient-to-r w-full from-[#0b0d10] to-[#1c1f26] text-[#cbd5e1] py-12 mt-12">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">

        <div className="md:col-span-1">
          <h3 className="text-white font-extrabold md:text-2xl text-xl mb-3">Dev Tracker </h3>
          <p className="text-gray-300 mb-4">Track your skills, build consistent habits, and showcase measurable progress that helps you land interviews.</p>

          <ul className="text-sm text-gray-400 space-y-2 mb-4">
            <li>• Personalized skill paths & checkpoints</li>
            <li>• Daily streaks, reminders & streak history</li>
            <li>• Shareable portfolio snapshots for recruiters</li>
          </ul>

       
        </div>

        <div>
          <h4 className="text-white font-bold md:ml-20 md:mb-3 mb-5">Product</h4>
          <ul className="space-y-2 text-gray-300 md:ml-20 mb-5">
            <li><a href="#features" className="hover:text-[#6C63FF] transition-colors">Features</a></li>
            <li><a href="#community" className="hover:text-[#6C63FF] transition-colors">Community</a></li>
            <li><a href="#Dashboard" className="hover:text-[#6C63FF] transition-colors">Dashboard</a></li>
      
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-3">Connect</h4>
          <div className="flex gap-3 mb-4">
            <a href="https://github.com/yadavdheeraj133" aria-label="GitHub" className="p-3 bg-[#0b0d10] rounded-lg hover:bg-[#111217] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-300"><path d="M12 .5C5.4.5 0 5.9 0 12.5c0 5.2 3.4 9.6 8.2 11.2.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.7 1.7 2.6 1.2.1-.8.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.4.1-2.9 0 0 1-.3 3.4 1.2 1-.3 2-.4 3.1-.4s2.1.1 3.1.4c2.4-1.5 3.4-1.2 3.4-1.2.6 1.5.2 2.6.1 2.9.8.8 1.2 1.9 1.2 3.2 0 4.6-2.7 5.6-5.3 5.9.4.4.7 1 .7 2v3c0 .3.2.7.8.6C20.6 22.1 24 17.7 24 12.5 24 5.9 18.6.5 12 .5z"/></svg>
            </a>

            <a href="https://linkedin.com/in/dheeraj-yadav-90127036a" aria-label="LinkedIn" className="p-3 bg-[#0b0d10] rounded-lg hover:bg-[#111217] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-300"><path d="M4.98 3.5c0 1.38-1.12 2.5-2.5 2.5S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 24h4.96V7.98H.5V24zM8.5 7.98v16.02h4.95v-8.67c0-4.74 6.06-5.12 6.06 0V24H24V13.03c0-8.66-9.19-8.34-11.64-4.09V8H8.5z"/></svg>
            </a>

            <a href="#" aria-label="Twitter" className="p-3 bg-[#0b0d10] rounded-lg hover:bg-[#111217] transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-gray-300"><path d="M24 4.6c-.9.4-1.8.6-2.8.8 1-.6 1.7-1.5 2-2.6-.9.6-1.9 1.1-3 1.3C19.4 2 18 1.5 16.5 1.5c-2.6 0-4.6 2.1-4.6 4.6 0 .4 0 .8.1 1.2C7.7 7 4.1 5.1 1.7 2.2c-.5.9-.8 1.9-.8 3 0 1.6.8 3 2 3.9-.8 0-1.6-.2-2.3-.6v.1c0 2.9 2 5.3 4.7 5.9-.5.2-1 .3-1.6.3-.4 0-.8 0-1.2-.1.8 2.4 3.1 4.1 5.9 4.2-2.2 1.7-5 2.6-8 2.6-.5 0-1 0-1.5-.1C2.9 22.3 6.3 23 9 23c10.8 0 16.7-9 16.7-16.7v-.8c1.2-.9 2.2-2 3-3.3-.9.4-1.9.6-2.9.8z"/></svg>
            </a>
          </div>

        
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-8 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
        © 2026 Dev Tracker. Built by Dheeraj Yadav.
      </div>
    </footer>
  )
}

export default Footer