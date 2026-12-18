# Min Maw Oo · Full-Stack Developer

I’m a Computer Science student at Rangsit University in Thailand. I started with Python, APIs and PostgreSQL. Now I’m building interfaces with React and TypeScript so I can work on both sides of a feature.

I’m looking for a **backend or full-stack internship**.

[View my live portfolio](https://minmawoo.vercel.app/) · [Email me](mailto:minmawoo1324@gmail.com) · [GitHub](https://github.com/Indy-c)

[![Visit my live portfolio — homepage with a floating stack of four blue glass layers](docs/portfolio.png)](https://minmawoo.vercel.app/)

## What happens when a student tries again?

That’s one of the questions I worked through while building **StudyPilot**. If a student gets a question wrong and answers correctly on a retry, overwriting the first score would hide what they learned. I kept both attempts and used the missed concept to guide the next question.

I built the portfolio’s **Backend Playground** so you can try that flow. Choose `INNER JOIN` on the first question to trigger a retry. On the next question, choose `LEFT JOIN submissions`. Open each attempt to compare the requests and responses.

The [simulation](lib/practice.ts) runs in your browser with sample data. You can also explore the [live StudyPilot app](https://studypilot-ai-8ax3.onrender.com/) and its [FastAPI docs](https://studypilot-mamn.onrender.com/docs).

## Selected projects

| Project | What I worked on |
| --- | --- |
| [StudyPilot](https://github.com/Indy-c/AI-POWERED-LEARNING-ANALYTICS-STUDY-ASSISTANT-BACKEND) | I connected PDF processing, page references and personalized practice in the FastAPI backend. |
| [Lost & Found](https://github.com/Indy-c/lost-and-found-backend) | I built the API for public item searches, private ownership checks and claim decisions. |
| [Cash Flow Copilot](https://github.com/Indy-c/cash-flow-copilot-frontend) | I built a React and TypeScript dashboard that turns CSV imports into transaction details and monthly cash flow trends. |

### Artist Platform · Private team project

As one of two backend developers on a five-person team, I worked on campaign management and coupon validation, and wrote API test cases for both features. One of the challenges we faced was inconsistent campaign scheduling across time zones. I identified and fixed the issue, gaining practical experience in handling dates and time zones in backend systems. I also tested payment flows using Stripe’s sandbox environment and fixed issues in the payment integration.

## How I built this site

I used Next.js, TypeScript and Tailwind CSS to build the portfolio. Each [project entry](content/projects.ts) generates a case study and updates the homepage, navigation and sitemap.

I wanted the glass sculpture to feel interactive without making everyone download a 3D engine on arrival. The opening view uses a lightweight image and animated light trails. I load the [Three.js scene](components/scene.tsx) with React Three Fiber when you open **Explore in 3D** or reach the closing scene. GSAP handles the scroll transitions, and the site respects reduced-motion preferences.

## Run locally

I used Node.js 24 and npm. The portfolio runs without API keys or a database.

```sh
git clone https://github.com/Indy-c/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the URL printed in the terminal.

[Playwright tests](tests/portfolio.spec.ts) · [Project template and release checks](docs/maintenance.md)
