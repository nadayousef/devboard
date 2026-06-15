# DevBoard — Personal Developer Dashboard

A vanilla JavaScript dashboard that demonstrates core JS concepts through real features.

🌐 **Live Demo:** http://devboard-nadayoussef.s3-website.eu-central-1.amazonaws.com/

## Features

- 📊 **Skills tracker** — filter and sort by category and level
- 🐙 **GitHub repos** — live fetch from GitHub API with search
- ✅ **Task manager** — add, complete, delete with localStorage persistence
- 📈 **Stats dashboard** — real-time completion metrics

## JavaScript Concepts Practiced

| Concept                                         | Where Used                               |
| ----------------------------------------------- | ---------------------------------------- |
| ES Modules                                      | Every file uses import/export            |
| Array methods (map, filter, reduce, find, sort) | Skills, tasks, stats                     |
| Async/await + fetch                             | GitHub API                               |
| OOP (classes, inheritance)                      | Task, TaskManager                        |
| Closures                                        | Debounce, filter buttons, event handlers |
| Callbacks                                       | processTask, event listeners             |
| localStorage                                    | Task persistence across sessions         |
| Event loop (microtask vs macrotask)             | demonstrateEventLoop()                   |
| Debounce                                        | Task search input                        |
| DOM manipulation                                | All sections                             |
| Error handling (try/catch)                      | GitHub API fetch                         |

## Tech Stack

- Vanilla JavaScript (ES6+)
- Tailwind CSS
- Docker
- AWS S3 (static hosting)
- GitHub Actions (CI/CD)

## DevOps Setup

git push → GitHub Actions → AWS S3 (auto deploy)

- Dockerized with nginx for local development
- Automated deployment pipeline on every push to main
- Hosted on AWS S3 with public static website hosting

## Run Locally

**Option 1 — Direct:**
Open `index.html` in your browser

**Option 2 — Docker:**

```bash
docker build -t devboard .
docker run -p 8081:80 devboard
# open http://localhost:8081
```

## What I Learned

Built this project to re-solidify JavaScript fundamentals without relying on AI
to write code. Every function was written manually to prepare for technical interviews.
