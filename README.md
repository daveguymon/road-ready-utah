# Road Ready Utah

Road Ready Utah is a study app for Utah’s learner permit knowledge test. The course has 24 modules with short lessons, original practice questions, and decision scenarios. Feedback links to the relevant section of the [Utah Driver Handbook](https://dld.utah.gov/wp-content/uploads/Driver-Handbook-2026.pdf).

[Open the live app](https://road-ready-utah.onrender.com/)

## How to use the course

1. Start with **Four-way stop**, or choose another topic from **Course chapter**. **How to use** reopens the interactive walkthrough.
2. Review the lesson, answer the practice questions, and pass the scenarios. Open **Show me in the handbook** to check an explanation against its source.
3. Expand **Utah handbook topics covered** under **Course progress** to check a module’s Reviewed, Practiced, and Applied indicators. Select **Up next** to continue at the next unfinished activity.
4. Open **Mock exam** for mixed review or a 50-question practice test. A score of 40 out of 50 passes. **Save and exit** lets you return to the course and resume the exam later.

The **In-game Learner Permit** unlocks after Four-way stop. The **In-game Driver License** unlocks after all 24 modules. **Full Course Champion** requires all 24 modules and a passing mock exam. Progress, awards, and saved exam answers are stored in the browser on the device used.

For the state’s own sample questions and test information, see the [Utah Driver License Division practice test](https://dld.utah.gov/practice-test/) and [written knowledge test guide](https://dld.utah.gov/written-knowledge-test/).

## Run locally

From the repository root, serve the static files with Python 3:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
```

Open [the local app](http://127.0.0.1:8000/). The site uses plain HTML, CSS, and JavaScript and has no package installation or build step.

- `public/index.html` contains the app interface, starter modules, progress logic, and illustrations.
- `public/road-rules.js`, `public/hazards.js`, and `public/licensing.js` contain the remaining course material and handbook references.

## Deploy

The existing Render Static Site serves the `public` directory from GitHub’s `main` branch. Its build command is `true` because the files are ready to serve. Render automatically deploys pushes to `main`.
