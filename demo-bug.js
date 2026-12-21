// demo-bug.js

export function getAverageProtein(userProfile) {
  // Bug: meals array undefined hone par reduce() crash karta hai
  const meals = userProfile.meals || [];
  const totalProtein = meals.reduce((sum, meal) => {
    return sum + meal.protein;
  }, 0);

  return meals.length === 0 ? 0 : totalProtein / meals.length;
}

// Example call jo crash karta hai:
// getAverageProtein({});