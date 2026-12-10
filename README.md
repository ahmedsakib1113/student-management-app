# Student Management App

A small responsive web app for managing a list of students, built with Next.js (App Router), React and TypeScript for the AQWise internship technical assessment.

**Live version:** https://ahmedsakib1113.github.io/student-management-app/

## Features

- Displays student records (name, course, age), starting with the three records from the assessment brief
- Adds a new student through a form
- Validates input:
  - Name: required, 2–50 characters, letters, spaces, hyphens, apostrophes and dots only
  - Course: required, must be one of the listed courses
  - Age: required, whole number between 16 and 60
- Searches students by name (case-insensitive, partial match)
- Filters students by course (works together with search)
- Deletes a student after a confirmation prompt
- Responsive layout: a table on desktop and tablet, cards on phone-sized screens

Data is kept in memory, so it resets to the three starter records when the page is refreshed. No database or backend is required.

## Prerequisites

| Tool | Required version | Check with |
|---|---|---|
| Node.js | 20.9 or newer (current LTS recommended) | `node -v` |
| npm | Comes with Node.js (10 or newer) | `npm -v` |
| Git | Any recent version | `git --version` |
| Browser | Latest Chrome or Edge recommended | – |

Tested with Node.js 22.23.5, npm 10.9.9, Next.js 16.5.1, React 19.3.1 and TypeScript 5.9.3.

## Setup and run

```bash
git clone <repository-url>
cd student-management-app
npm install
npm run dev
```

Open http://localhost:3000 in your browser. Stop the server with `Ctrl + C`.

### Production build (optional)

```bash
npm run build
```

The app is built as a static site into the `out/` folder, with paths set for the `/student-management-app/` address on GitHub Pages. Every push to `main` deploys it to GitHub Pages through [.github/workflows/deploy.yml](.github/workflows/deploy.yml).

### Lint

```bash
npm run lint
```

## Target platform

Web browser on desktop and mobile. The app was checked at desktop width (1280px) and phone width (390px).

## Project structure

```
app/
  layout.tsx            Root HTML layout and page metadata
  page.tsx              Home page, renders the header and StudentManager
  globals.css           Tailwind CSS import and base font
components/
  StudentManager.tsx    Holds the student list, search and filter state; add and delete logic
  StudentForm.tsx       Add-student form with field-level validation messages
  StudentFilters.tsx    Search box, course filter and clear button
  StudentList.tsx       Table (desktop) and card list (mobile) with delete buttons
lib/
  students.ts           Starter data, course list, validation and filtering functions
types/
  student.ts            TypeScript types for students and form values
```

## Known setup issues

- **`node` or `npm` is "not recognized" / "command not found"**: Node.js is not on PATH. Reinstall Node.js with the "Add to PATH" option enabled, then close and reopen the terminal.
- **Port 3000 is already in use**: Next.js will automatically use the next free port (for example 3001). Use the address printed in the terminal.
- **`npm install` fails behind a proxy or firewall**: check your network or proxy settings, then run `npm install` again.
- **PowerShell blocks `npm` scripts ("running scripts is disabled")**: run the commands in Command Prompt, or run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` in PowerShell.
