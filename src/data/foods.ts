export interface FoodItem {
  id: string
  keywords: string[]
  label: string
  unit: string
  calories: number
  protein: number
  carbs: number
  fat: number
}

// Valores aproximados por porción estándar, orientados a la alimentación chilena.
export const FOOD_DATABASE: FoodItem[] = [
  { id: 'arroz', keywords: ['arroz'], label: 'Arroz (1 taza cocido)', unit: 'taza', calories: 205, protein: 4, carbs: 45, fat: 0.4 },
  { id: 'tallarines', keywords: ['tallarines', 'fideos', 'pasta', 'spaghetti', 'espagueti'], label: 'Tallarines (1 taza cocidos)', unit: 'taza', calories: 220, protein: 8, carbs: 43, fat: 1.3 },
  { id: 'papas', keywords: ['papas cocidas', 'papa cocida', 'puré', 'pure de papas'], label: 'Papas cocidas (1 taza)', unit: 'taza', calories: 134, protein: 3, carbs: 31, fat: 0.2 },
  { id: 'papas_fritas', keywords: ['papas fritas', 'papas fritas caseras'], label: 'Papas fritas (porción media)', unit: 'porción', calories: 365, protein: 4, carbs: 48, fat: 17 },
  { id: 'pan', keywords: ['pan amasado', 'pan marraqueta', 'marraqueta', 'hallulla', 'pan'], label: 'Pan (1 unidad, ~90g)', unit: 'unidad', calories: 250, protein: 7, carbs: 48, fat: 2 },
  { id: 'palta', keywords: ['palta', 'aguacate'], label: 'Palta (media unidad)', unit: 'unidad', calories: 120, protein: 1.5, carbs: 6, fat: 11 },
  { id: 'completo', keywords: ['completo', 'hot dog', 'vienesa'], label: 'Completo italiano', unit: 'unidad', calories: 480, protein: 15, carbs: 42, fat: 28 },
  { id: 'empanada', keywords: ['empanada de pino', 'empanada'], label: 'Empanada de pino al horno', unit: 'unidad', calories: 380, protein: 13, carbs: 40, fat: 18 },
  { id: 'empanada_frita', keywords: ['empanada frita', 'empanada de queso frita'], label: 'Empanada frita', unit: 'unidad', calories: 450, protein: 11, carbs: 38, fat: 27 },
  { id: 'cazuela', keywords: ['cazuela'], label: 'Cazuela de vacuno o pollo', unit: 'plato', calories: 420, protein: 28, carbs: 35, fat: 18 },
  { id: 'porotos', keywords: ['porotos granados', 'porotos con riendas', 'porotos', 'legumbres', 'frejoles'], label: 'Porotos (1 plato)', unit: 'plato', calories: 380, protein: 18, carbs: 55, fat: 9 },
  { id: 'lentejas', keywords: ['lentejas'], label: 'Lentejas guisadas (1 plato)', unit: 'plato', calories: 340, protein: 20, carbs: 50, fat: 6 },
  { id: 'garbanzos', keywords: ['garbanzos'], label: 'Garbanzos guisados (1 plato)', unit: 'plato', calories: 360, protein: 17, carbs: 48, fat: 10 },
  { id: 'pollo', keywords: ['pollo asado', 'pechuga de pollo', 'pollo a la plancha', 'pollo'], label: 'Pollo (pechuga, 150g)', unit: 'porción', calories: 250, protein: 45, carbs: 0, fat: 6 },
  { id: 'carne_vacuno', keywords: ['carne', 'posta', 'bistec', 'lomo', 'churrasco', 'vacuno'], label: 'Carne de vacuno (150g)', unit: 'porción', calories: 330, protein: 40, carbs: 0, fat: 18 },
  { id: 'pescado', keywords: ['pescado', 'reineta', 'merluza', 'salmón', 'salmon', 'jurel', 'atún', 'atun'], label: 'Pescado (150g)', unit: 'porción', calories: 230, protein: 38, carbs: 0, fat: 8 },
  { id: 'huevo', keywords: ['huevo', 'huevos'], label: 'Huevo (1 unidad)', unit: 'unidad', calories: 78, protein: 6.5, carbs: 0.5, fat: 5.5 },
  { id: 'ensalada', keywords: ['ensalada', 'lechuga', 'tomate', 'ensalada chilena'], label: 'Ensalada (1 plato)', unit: 'plato', calories: 90, protein: 2, carbs: 10, fat: 5 },
  { id: 'yogurt', keywords: ['yogurt', 'yoghurt'], label: 'Yogur (1 pote 125g)', unit: 'unidad', calories: 110, protein: 5, carbs: 15, fat: 3 },
  { id: 'leche', keywords: ['leche'], label: 'Leche (1 vaso 200ml)', unit: 'vaso', calories: 120, protein: 6.5, carbs: 9, fat: 6.5 },
  { id: 'platano', keywords: ['plátano', 'platano', 'banana'], label: 'Plátano (1 unidad)', unit: 'unidad', calories: 105, protein: 1.3, carbs: 27, fat: 0.3 },
  { id: 'manzana', keywords: ['manzana'], label: 'Manzana (1 unidad)', unit: 'unidad', calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
  { id: 'avena', keywords: ['avena'], label: 'Avena (1/2 taza cruda)', unit: 'porción', calories: 150, protein: 5, carbs: 27, fat: 3 },
  { id: 'quinoa', keywords: ['quinoa', 'quínoa'], label: 'Quinoa cocida (1 taza)', unit: 'taza', calories: 220, protein: 8, carbs: 39, fat: 3.5 },
  { id: 'palta_pan', keywords: ['marraqueta con palta', 'pan con palta'], label: 'Pan con palta', unit: 'unidad', calories: 300, protein: 7, carbs: 42, fat: 12 },
  { id: 'queso', keywords: ['queso'], label: 'Queso (1 rebanada, 30g)', unit: 'porción', calories: 110, protein: 7, carbs: 1, fat: 9 },
  { id: 'jamon', keywords: ['jamón', 'jamon'], label: 'Jamón (2 rebanadas)', unit: 'porción', calories: 60, protein: 8, carbs: 1, fat: 2.5 },
  { id: 'proteina_polvo', keywords: ['proteína en polvo', 'proteina en polvo', 'batido de proteína', 'whey'], label: 'Batido de proteína (1 scoop)', unit: 'scoop', calories: 120, protein: 24, carbs: 3, fat: 1.5 },
  { id: 'frutos_secos', keywords: ['nueces', 'almendras', 'maní', 'mani', 'frutos secos'], label: 'Frutos secos (puñado, 30g)', unit: 'porción', calories: 180, protein: 6, carbs: 6, fat: 15 },
  { id: 'bebida', keywords: ['bebida', 'coca cola', 'gaseosa', 'fanta', 'sprite'], label: 'Bebida gaseosa (1 vaso 350ml)', unit: 'vaso', calories: 150, protein: 0, carbs: 39, fat: 0 },
  { id: 'cerveza', keywords: ['cerveza'], label: 'Cerveza (1 lata 350ml)', unit: 'unidad', calories: 150, protein: 1.6, carbs: 13, fat: 0 },
  { id: 'sopaipilla', keywords: ['sopaipilla', 'sopaipillas'], label: 'Sopaipilla', unit: 'unidad', calories: 160, protein: 2, carbs: 18, fat: 9 },
  { id: 'chorrillana', keywords: ['chorrillana'], label: 'Chorrillana (porción individual)', unit: 'porción', calories: 850, protein: 35, carbs: 60, fat: 52 },
  { id: 'pizza', keywords: ['pizza'], label: 'Pizza (2 porciones)', unit: 'porción', calories: 500, protein: 20, carbs: 55, fat: 22 },
  { id: 'arroz_pollo', keywords: ['arroz con pollo'], label: 'Arroz con pollo (1 plato)', unit: 'plato', calories: 480, protein: 30, carbs: 55, fat: 14 },
  { id: 'ensalada_atun', keywords: ['ensalada de atún', 'ensalada de atun'], label: 'Ensalada de atún', unit: 'plato', calories: 280, protein: 28, carbs: 10, fat: 14 },
  { id: 'mote_con_huesillo', keywords: ['mote con huesillo'], label: 'Mote con huesillo', unit: 'vaso', calories: 200, protein: 2, carbs: 50, fat: 0.3 },
]

export const QUANTITY_WORDS: Record<string, number> = {
  un: 1,
  una: 1,
  uno: 1,
  dos: 2,
  tres: 3,
  cuatro: 4,
  cinco: 5,
  seis: 6,
  media: 0.5,
  medio: 0.5,
}
