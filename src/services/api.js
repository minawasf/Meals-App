import axios from 'axios';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';
export const getCategories = async () => {
  const response = await axios.get(`${BASE_URL}/categories.php`);
  return response.data.categories;
};

export const getMealsByCategory = async (category) => {
  const endpoint = category === 'All' 
     ? `${BASE_URL}/search.php?s=` 
    : `${BASE_URL}/filter.php?c=${category}`;
  const response = await axios.get(endpoint);
  return response.data.meals;
};

export const getMealDetails = async (id) => {
  const response = await axios.get(`${BASE_URL}/lookup.php?i=${id}`);
  return response.data.meals[0];
};

export const searchMeals = async (query) => {
  const response = await axios.get(`${BASE_URL}/search.php?s=${query}`);
  return response.data.meals;
};