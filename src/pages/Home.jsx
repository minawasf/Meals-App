import React, { useState, useEffect } from 'react';
import MainHeader from '../components/MainHeader';
import MealGrid from '../components/MealGrid';
import Footer from '../components/Footer';
import { getMealsByCategory } from '../services/api';

const Home = ({ activeCategory, setActiveCategory, onViewRecipe }) => {
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMeals = async () => {
      setLoading(true);
      try {
        const data = await getMealsByCategory(activeCategory);
        setMeals(data || []);
      } catch (error) {
        console.error("Error fetching meals:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMeals();
  }, [activeCategory]);

  return (
    <div className="flex-1 lg:ml-64 bg-[#f4f2ee] min-h-screen flex flex-col">
      <div className="flex-1">
        <MainHeader 
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory} 
        />
        
        {loading ? (
          <div className="flex justify-center items-center h-[400px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : (
          <MealGrid meals={meals} onViewRecipe={onViewRecipe} />
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Home;