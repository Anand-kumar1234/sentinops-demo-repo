export function getTotalCalories(meals) {
  if (!Array.isArray(meals)) {
    return 0;
  }
  return meals.map((meal) => meal.calories).reduce((sum, cal) => sum + cal, 0);
}

export function getAverageProtein(meals) {
  if (!Array.isArray(meals) || meals.length === 0) {
    return 0;
  }
  const total = meals.reduce((sum, meal) => sum + meal.protein, 0);
  return total / meals.length;
}