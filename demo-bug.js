export function getAverageProtein(userProfile) {
  const meals = userProfile.meals || [];
  const totalProtein = meals.reduce((sum, meal) => {
    return sum + meal.protein;
  }, 0);

  return meals.length === 0 ? 0 : totalProtein / meals.length;
}