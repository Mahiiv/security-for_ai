# Security for AI

An illustrated introduction to defending AI applications. Follow a college assistant from a simple timetable question to a design review for a service with 100,000 users.

Open public/index.html or run `python -m http.server 8080 --directory public` and visit http://localhost:8080. No package installation, cloud keys or account required.

## Learn

Each lesson has five steps. Follow the animation, identify the problem, trace the cause, choose a fix and answer a quiz. Click dotted words for definitions. Use the arrow keys to move, Space for playback when outside a control, and Ctrl/Cmd + K for search. Quiz progress and theme live in local browser storage.

| Suggested month | Practice |
|---|---|
| 18 | Sketch the data flow and access rules for a timetable assistant. |
| 19 | Compare direct and indirect prompt injection and unsafe output. |
| 20 | Plan a permitted red team exercise using dummy tools and records. |
| 21 | Review training data, model access, retrieval and AWS permissions. |
| 22 | Design automated release checks and trace a model version. |
| 23 | Use the capacity lab to compare a burst with steady traffic. |
| 24 | Evaluate privacy and bias, then complete the capstone design review. |

This is a short course and a suggested practice schedule. The illustrations are simplified simulations. The capacity lab assumes uniform arrivals and constant throughput with fictional prices. No live model or cloud service is called. Governance lessons are educational. Each solution links to further reading.

## Contributing

Content is in public/course.js, SVG illustrations in public/art.js, and navigation and exercises in public/app.js. Keep examples fictional, explain unfamiliar language and provide a reliable reference. Test the mobile menu, both themes, reduced motion, search, glossary, quiz feedback and progress after reload. Vercel serves public/ with the headers in vercel.json.

Inspired by the step-by-step layout of [Well-Kept Secrets](https://well-kept-secrets.vercel.app/). Original course text and SVG artwork. MIT licensed.
