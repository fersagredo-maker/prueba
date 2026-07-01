# FitCL — Entrenamiento y Nutrición

App web (mobile-first) para generar un plan semanal de entrenamiento y alimentación personalizado, y verificar el cumplimiento nutricional a partir de texto libre.

## Funcionalidad

- **Registro breve de usuario**: datos personales, nivel de actividad, objetivo (ganar masa muscular, perder peso, definir o mantener), lugar de entrenamiento (gimnasio o casa), días y horas disponibles por sesión, y zonas del cuerpo a priorizar.
- **Plan semanal automático**: calcula TMB/TDEE (Mifflin-St Jeor) y macros diarios (calorías, proteínas, carbohidratos, grasas) por objetivo, distribuye días de entrenamiento/descanso según el split más adecuado a la cantidad de días elegida, y arma rutinas con ejercicios de gimnasio o de casa. Incluye pauta de alimentación con platos típicos chilenos por comida.
- **Verificador nutricional inteligente**: el usuario describe libremente lo que comió; un parser local con base de alimentos chilenos estima calorías y macros, y entrega retroalimentación comparando contra la meta del día.

## Stack

React + TypeScript + Vite + Tailwind CSS v4. Todo el estado se persiste en `localStorage` (sin backend).

## Desarrollo

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
