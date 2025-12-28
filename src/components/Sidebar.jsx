import React from 'react';
import { Utensils, Wheat, Globe } from 'lucide-react';

const Sidebar = ({ activeCategory, setActiveCategory }) => {
  const navItems = [
    {
      name: 'Meals',
      icon: <Utensils size={18} />,
      id: 'meals',
    },
    {
      name: 'Ingredients',
      icon: <Wheat size={18} />,
      id: 'ingredients',
    },
    {
      name: 'Area',
      icon: <Globe size={18} />,
      id: 'area',
    },
  ];

  return (
    <>
      <aside
        id="default-sidebar"
        className="fixed top-0 left-0 z-50 w-64 h-screen transition-transform -translate-x-full lg:translate-x-0"
        aria-label="Sidebar"
      >
        <div className="h-full px-3 py-4 overflow-y-auto bg-[#f9fafb] border-r border-[#e5e7eb]">
          <div className="mb-6 flex justify-center">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/3a818085-288f-4d40-9f22-725cd81bc34a-assignment-sass-vercel-app/assets/images/logo-BfNap0Pe-1.png"
              alt="Recipe Logo"
              className="w-full h-auto object-contain px-4"
            />
          </div>

          <ul className="space-y-4 mt-6">
            {navItems.map((item) => (
              <li
                key={item.id}
                className={`
                  mb-6 rounded-xl text-lg font-semibold transition-all duration-300
                  hover:scale-105 hover:shadow-xl hover:shadow-orange-50/50 cursor-pointer
                  ${
                    item.id === 'meals'
                      ? 'bg-[#f29724] text-white shadow-[0_10px_15px_-3px_rgba(253,186,116,1),0_4px_6px_-4px_rgba(253,186,116,1)]'
                      : 'border border-[#d1d5db] text-[#404040] bg-transparent'
                  }
                `}
              >
                <div className="flex items-center p-2 px-4 rounded-lg">
                  <span className="inline-flex items-center justify-center">
                    {item.icon}
                  </span>
                  <span className="flex-1 ms-3 whitespace-nowrap font-sans text-[18px]">
                    {item.name}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;