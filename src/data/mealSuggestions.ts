export interface MealTemplate {
  name: string
  description: string
  shareOfCalories: number
}

export const CHILEAN_MEAL_TEMPLATES: MealTemplate[] = [
  {
    name: 'Desayuno',
    description: 'Avena con leche y plátano, 2 huevos revueltos y un café sin azúcar',
    shareOfCalories: 0.22,
  },
  {
    name: 'Colación mañana',
    description: 'Yogur natural con frutos secos o una fruta',
    shareOfCalories: 0.08,
  },
  {
    name: 'Almuerzo',
    description: 'Presa de pollo o carne a la plancha, arroz o quinoa, ensalada variada y palta',
    shareOfCalories: 0.35,
  },
  {
    name: 'Colación tarde',
    description: 'Batido de proteína o pan con huevo/palta',
    shareOfCalories: 0.1,
  },
  {
    name: 'Cena',
    description: 'Pescado o legumbres (porotos, lentejas) con ensalada o verduras salteadas',
    shareOfCalories: 0.25,
  },
]

export const REST_DAY_MEAL_TEMPLATES: MealTemplate[] = [
  {
    name: 'Desayuno',
    description: 'Pan integral con palta y huevo, más una fruta',
    shareOfCalories: 0.22,
  },
  {
    name: 'Colación mañana',
    description: 'Fruta o yogur natural',
    shareOfCalories: 0.08,
  },
  {
    name: 'Almuerzo',
    description: 'Legumbres (lentejas o porotos) o pescado con ensalada abundante',
    shareOfCalories: 0.35,
  },
  {
    name: 'Colación tarde',
    description: 'Frutos secos o fruta',
    shareOfCalories: 0.1,
  },
  {
    name: 'Cena',
    description: 'Cazuela liviana o ensalada de pollo/atún',
    shareOfCalories: 0.25,
  },
]
