import { useState } from 'react';

export default function Community() {
  const [joinedGroups, setJoinedGroups] = useState({});

  const communities = [
    { id: 1, name: "Frontend Beginners", members: 120, online: 12 },
    { id: 2, name: "React Developers", members: 85, online: 8 },
    { id: 3, name: "UI/UX Feedback", members: 61, online: 4 }
  ]; 

  const handleJoin = (id) => {
    setJoinedGroups(prev => ({ ...prev, [id]: true }));
  };

  return (
    <section id="Community" className=' w-full text-center md:px-25 px-10 md:py-10 pb-13'>
      <h2 className="text-2xl md:text-4xl font-bold md:mb-4 mb-2 md:text-center text-start">Learn together. Grow faster.</h2>
      <p className="md:text-gray-600 text-gray-900  md:text-lg text-[16px] md:mb-12 mb-8 md:text-center text-start">
        Join focused frontend groups, get real project feedback, and take weekly challenges designed to make you job-ready.
      </p>

      <div className="flex items-center justify-center gap-5 md:flex-row flex-col px-0 md:px-10">
        {communities.map((community) => (
          <div 
            key={community.id}
            className="bg-white md:px-18 md:py-4 py-5 md:w-auto w-full rounded-xl border border-gray-200 text-center hover:border-[#6C63FF] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <h3 className="text-xl font-bold md:mb-3 mb-1">{community.name}</h3>
            <p className="text-gray-600 mb-6">
              {community.members} Members · 🟢 {community.online} Online
            </p>
            <button
              onClick={() => handleJoin(community.id)}
              disabled={joinedGroups[community.id]}
              className={`md:py-1.5 md:px-4 py-2 px-5 rounded-lg font-bold transition-all ${
                joinedGroups[community.id]
                  ? "bg-[#22C55E] text-white cursor-not-allowed"
                  : "bg-[#6C63FF] text-white hover:bg-[#5A54E8] cursor-pointer"
              }`}
            >
              {joinedGroups[community.id] ? "Joined ✅" : "Join Group"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
