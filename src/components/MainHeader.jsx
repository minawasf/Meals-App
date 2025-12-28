import React from 'react';

const categories = [
  "All", "Beef", "Breakfast", "Chicken", "Dessert", "Goat", "Lamb",
  "Miscellaneous", "Pasta", "Pork", "Seafood", "Side", "Starter", "Vegan", "Vegetarian"
];

const MainHeader = ({ activeCategory, setActiveCategory }) => {
  return (
    <div className="py-8 px-4 sm:px-8">
      <h1 className="text-[36px] font-bold bg-gradient-to-r from-[#f29724] via-[#ca1023c4] to-[#c90519] bg-clip-text text-transparent font-display leading-tight tracking-normal mb-8">
        Learn, Cook, Eat Your Food
      </h1>

      <div className="sm:hidden mt-8">
        <select
  className="bg-white border border-zinc-200 text-zinc-900 text-sm rounded-2xl focus:ring-primary focus:border-primary block w-full p-4 font-sans shadow-sm"  value={activeCategory}
          onChange={(e) => setActiveCategory(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

  <ul className="hidden sm:flex mt-8 flex-wrap gap-3 font-medium text-center"> {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <li key={category}>
              <button
                onClick={() => setActiveCategory(category)}
                className={`inline-block px-4 py-2 border transition-all duration-300 rounded-full text-[14px] font-medium shadow-sm hover:shadow-xl hover:bg-gray-50 
                  ${
                    isActive
                      ? "bg-black text-white border-black active shadow-lg"
                      : "border-gray-400 text-gray-600 bg-transparent"
                  }`}
              >
                {category}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default MainHeader;