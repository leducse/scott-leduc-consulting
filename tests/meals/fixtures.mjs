export const recipe = (overrides = {}) => ({
  id: 'chicken-fajitas', revision: 1, title: 'Chicken fajitas', protein: 'chicken',
  cuisine: 'Tex-Mex', activeMinutes: 20, dinnerMinutes: 35, servings: 2,
  ingredients: [{ id: 'chicken', name: 'Chicken breast', quantity: 400, unit: 'g', form: 'raw', protein: 'chicken' }],
  steps: ['Cook chicken to 165°F and serve.'], prep: [], ...overrides,
});
