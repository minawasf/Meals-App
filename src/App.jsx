import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import MealDetails from './pages/MealDetails';

function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedMealId, setSelectedMealId] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('meals'); 

  const handleViewRecipe = (id) => {
    setSelectedMealId(id);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setSelectedMealId(null);
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSelectedMealId(null);
    setIsSidebarOpen(false);
    setCurrentView('meals');
    window.scrollTo(0, 0);
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
    setSelectedMealId(null);
    setIsSidebarOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex font-sans selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden">
      <Sidebar 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        currentView={currentView}
        onViewChange={handleViewChange}
      />

      {/* Main Content */}
      <main className={`flex-1 w-full transition-all duration-300 ${isSidebarOpen ? 'pl-64' : 'pl-16'}`}>
        {selectedMealId ? (
          <MealDetails 
            mealId={selectedMealId} 
            onBack={handleBack} 
          />
        ) : (
          <Home 
            activeCategory={activeCategory} 
            setActiveCategory={handleCategoryChange} 
            onViewRecipe={handleViewRecipe}
            currentView={currentView}
          />
        )}
      </main>
    </div>
  );
}

export default App;