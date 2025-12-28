import React, { useState, useEffect } from 'react';
import { getMealDetails } from '../services/api';

const MealDetails = ({ mealId, onBack }) => {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const data = await getMealDetails(mealId);
        setMeal(data);
      } catch (error) {
        console.error("Error fetching meal details:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [mealId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen lg:ml-64 bg-[#f4f2ee]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!meal) return null;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({ ingredient, measure });
    }
  }

  return (
    <div className="flex-1 lg:ml-64 bg-[#f4f2ee] min-h-screen p-4 sm:p-8">
      <button 
        onClick={onBack}
        className="mb-8 flex items-center gap-2 text-gray-600 hover:text-black transition-colors font-sans"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        Back to Meals
      </button>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 max-w-7xl mx-auto"> 

        <div>
          <h1 className="text-4xl font-bold font-display mb-6 text-gray-900 leading-tight">
            {meal.strMeal}
          </h1>
          <div className="rounded-[35px] overflow-hidden shadow-2xl mb-8 aspect-video sm:aspect-square lg:aspect-video xl:aspect-square">
            <img 
              src={meal.strMealThumb} 
              alt={meal.strMeal}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex flex-wrap gap-4 mb-8">
            <span className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full font-semibold text-sm font-sans">
              {meal.strCategory}
            </span>
            <span className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-semibold text-sm font-sans">
              {meal.strArea}
            </span>
          </div>

          <div className="flex flex-col gap-4">
            <a 
              href={meal.strYoutube} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#c90519] text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg font-sans"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 2-2 10 10 0 0 1 15 0 2 2 0 0 1 2 2 24.12 24.12 0 0 1 0 10 2 2 0 0 1-2 2 10 10 0 0 1-15 0 2 2 0 0 1-2-2Z"/><path d="m10 15 5-3-5-3z"/></svg>
              Watch on YouTube
            </a>
            {meal.strSource && (
              <a 
                href={meal.strSource} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg font-sans"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
                Source Article
              </a>
            )}
          </div>
        </div>


        <div className="bg-white p-8 rounded-[35px] shadow-sm">
          <div className="mb-10">
            <h2 className="text-2xl font-bold font-display mb-6 pb-2 border-b border-gray-100">
              Ingredients
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ingredients.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-3 border-b border-gray-50 last:border-0">
                  <span className="font-semibold text-gray-800 font-sans">{item.ingredient}</span>
                  <span className="text-gray-500 font-sans">{item.measure}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold font-display mb-6 pb-2 border-b border-gray-100">
              Instructions
            </h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line font-sans">
              {meal.strInstructions}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealDetails;