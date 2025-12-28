import { Globe } from "lucide-react";

export default function MealCard({ meal, onViewRecipe }) {
  return (
    <div className="
      group relative mt-24 text-center bg-white p-8 rounded-[35px]
      shadow-sm hover:shadow-2xl hover:-translate-y-2
      transition-all duration-500
    ">
      
      {/* Image */}
      <div className="
        absolute -top-20 left-1/2 -translate-x-1/2
        w-44 h-44 sm:w-48 sm:h-48 rounded-full overflow-hidden
        border-4 border-white shadow-2xl
        transition-transform duration-1000
        group-hover:rotate-[360deg]
      ">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="mt-20 mb-4 px-2">
        <h3 className="text-xl font-semibold font-display text-gray-900 line-clamp-1">
          {meal.strMeal}
        </h3>

        {meal.strArea && (
          <p className="mt-2 flex justify-center items-center gap-2 text-sm font-medium text-emerald-600">
            <Globe size={16} strokeWidth={2.5} />
            {meal.strArea}
          </p>
        )}
      </div>

      {/* Button */}
      <button
        onClick={() => onViewRecipe(meal.idMeal)}
        className="
          bg-emerald-500 text-white text-sm font-semibold
          px-8 py-2 rounded-full
          hover:bg-emerald-600 hover:shadow-lg hover:scale-105
          active:scale-95 transition
        "
      >
        View Recipe
      </button>
    </div>
  );
}
