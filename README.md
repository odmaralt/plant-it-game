# PlantIt

A pixel-art trivia game about sustainability. Answer questions to earn trees, plant them wherever you like, and keep them watered to grow your own forest.

## How to play

1. Press **PLANT** and answer a question about climate, energy, water, waste or food.
2. Get it right to earn a tree, then click anywhere on the grass to plant it. Easy, medium and hard questions each earn a different plant.
3. When a water droplet appears above a tree, click the tree to water it.

Right or wrong, every question comes with a short explanation. Correct answers in a row build a streak, and every tenth tree in your forest is a milestone.

### Keeping trees alive

| Time since last watered | Tree |
| --- | --- |
| Under 1 day | Healthy |
| 1 day | Thirsty: a water droplet appears |
| 2 days | Critical: it fades and wilts |
| 3 days | Dies |

Watering a tree before it dies makes it healthy again.

### Saved progress

There is no account to create. Your forest is saved in your browser, so it is still there when you come back. It does not carry over to other browsers or devices, and clearing your browser data erases it.

## Run it locally

You need [Node.js](https://nodejs.org/) and npm.

```bash
npm install
npm start
```

Then open http://localhost:3000.

To create a production build in the `build` folder, run `npm run build`.

## Customize it

**Questions** are in `src/data.json`. Each one looks like this:

```json
{
  "question": "Which light bulb type uses the least energy?",
  "options": ["Incandescent", "Halogen", "Fluorescent", "LED"],
  "answer": "LED",
  "difficulty": "easy",
  "explanation": "LED bulbs use up to 90% less energy than traditional incandescent bulbs."
}
```

`answer` must match one of the `options` exactly, and `difficulty` must be `easy`, `medium` or `hard`.

**Watering times** are in `src/components/HomePage/TreeHealth.js`.

## Built with

- [React](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [Create React App](https://create-react-app.dev/)
- [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) font
