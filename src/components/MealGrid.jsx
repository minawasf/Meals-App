import MealCard from './MealCard';

const MealGrid = ({ meals, onViewRecipe }) => {
  if (!meals || meals.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <p className="text-gray-500 font-sans">No meals found.</p>
      </div>
    );
  }

  return (
    <div className="meals mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-20 px-4 sm:px-8 pb-20">
      {meals.map((meal) => (
        <MealCard 
          key={meal.idMeal} 
          meal={meal} 
          onViewRecipe={onViewRecipe} 
        />
      ))}
    </div>
  );
};

export default MealGrid;