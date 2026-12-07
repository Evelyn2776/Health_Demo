# ChopWell — Portfolio

A portfolio microsite for **ChopWell**, a healthy meal-planning app built **purely around Nigerian dishes**.
Every meal, plan, and nutrition figure in the demo comes from Nigerian food — jollof rice, egusi, pounded yam,
moi moi, ofada rice, suya and more.

> Eat Nigerian. Eat Smart. Live Well.

## What's in the portfolio

| Section | What it shows |
| --- | --- |
| Hero | The pitch: healthy Nigerian eating, no foreign menus |
| About | The problem, the solution, the impact |
| Features | Six core product capabilities |
| **Meal Planner (live demo)** | Pick Lose / Maintain / Gain, get a real 7-day Nigerian plan with daily calories, protein, carbs, fat and fibre. Shuffle it, or download it as a text file. |
| **Dish Database** | 20 Nigerian dishes with serving size, calories, macros, vitamins, region and a health score. Search + filter by category. |
| How It Works | Choose a goal → get a plan → track & adjust |
| Tech Stack | React + Vite, React Native + Expo, Redux Toolkit, nutrition engine |
| Author | Evelyn — [@Evelyn2776](https://github.com/Evelyn2776) |

The planner is not a mock-up: `src/data/nigerianDishes.js` holds the dish nutrition database and the
`generateMealPlan()` engine that powers both the web demo and the mobile app.

## Run locally

```bash
cd nigerian-health-web
npm install
npm run dev      # http://localhost:3000
npm run build    # production build in dist/
```

## Deploy

`vite.config.js` uses `base: './'`, so the build works from any sub-path. A GitHub Actions workflow
(`.github/workflows/deploy-chopwell.yml`) publishes `nigerian-health-web/dist` to GitHub Pages on every
push to `main` (and on manual dispatch).

## Notes

Nutrition values are estimates per standard serving, for demo purposes — not medical advice.

---

Project repository: [github.com/Evelyn2776/Health_Demo](https://github.com/Evelyn2776/Health_Demo)
