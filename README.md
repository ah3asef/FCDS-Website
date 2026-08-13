# FCDS Website

![FCDS](public/FCDS-icon.png)

A modern, fully responsive, bilingual (English / Arabic) website for the **Faculty of Computing and Data Science (FCDS)** at Alexandria University. It presents the faculty's departments, programs, news, events, announcements, faculty members, academic services, and contact information in a clean, professional design.

The site is built with **React 19** and **Vite 8**, uses **React Router** for client-side navigation and **i18next** for full English/Arabic localization with a live language switcher.

---

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Pages / Routes](#pages--routes)
- [Requirements](#requirements)
- [Setup Instructions](#setup-instructions)
- [Running the Project](#running-the-project)
  - [Development Mode](#1-development-mode-recommended)
  - [Production Build](#2-production-build)
  - [Preview the Production Build](#3-preview-the-production-build)
- [Available Scripts](#available-scripts)
- [Linting](#linting)
- [Bilingual (i18n) Setup](#bilingual-i18n-setup)
- [Customizing Content (Data Files)](#customizing-content-data-files)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## Features

- ✅ Fully responsive design (works on mobile, tablet, and desktop)
- ✅ Bilingual support — English and Arabic with an in-app language switcher
- ✅ RTL (right-to-left) support for Arabic
- ✅ Multi-page layout with a persistent Navbar, Footer, and page banners
- ✅ Dedicated pages for Departments, Programs, Faculty, News, Events, Announcements, Services, About, and Contact
- ✅ Detail pages for individual departments, faculty members, and news articles
- ✅ Search, filtering, and simulated async loading with loading/empty/error states
- ✅ Reusable UI components (Cards, Buttons, Filter, SearchBar, PageBanner, SectionTitle, etc.)
- ✅ Content stored in easy-to-edit JavaScript data files (no backend required)

---

## Technologies Used

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI component library |
| [Vite 8](https://vite.dev/) | Build tool and dev server |
| [React Router 7](https://reactrouter.com/) | Client-side routing |
| [i18next](https://www.i18next.com/) | Internationalization (i18n) framework |
| [react-i18next](https://react.i18next.com/) | React bindings for i18next |
| [lucide-react](https://lucide.dev/) | Icon library |
| [ESLint 10](https://eslint.org/) | Code linting |
| CSS | Styling (plain CSS files, no CSS framework) |
| JavaScript (JSX) | Language |

---

## Project Structure

```
FCDS-Website/
├── index.html                 # Vite entry HTML
├── package.json               # Project metadata, dependencies, and scripts
├── package-lock.json          # Locked dependency versions (do not edit)
├── requirements.txt           # Package list (reference only — see note below)
├── vite.config.js             # Vite + React plugin configuration
├── eslint.config.js           # ESLint flat configuration
├── public/
│   └── FCDS-icon.png          # Site favicon
└── src/
    ├── main.jsx               # Application entry point
    ├── App.jsx                # Root component (MainLayout + routes)
    ├── index.css              # Global CSS entry
    ├── assets/                # Static images (hero, logos)
    ├── components/            # Reusable UI components
    ├── data/                  # Content data files (departments, news, etc.)
    ├── hooks/
    │   └── useSimulatedAsyncData.js  # Simulates async data loading
    ├── layouts/
    │   └── MainLayout.jsx     # Layout wrapping Navbar + Routes + Footer
    ├── locales/               # i18n translations
    │   ├── i18n.js
    │   ├── en/en.json         # English strings
    │   └── ar/ar.json         # Arabic strings
    ├── pages/                 # One file per page/route
    ├── routes/
    │   └── AppRoutes.jsx      # All route definitions
    ├── styles/                # Page-specific and global CSS
    └── utils/
        └── localize.js        # Localization helpers
```

---

## Pages / Routes

| Route | Page | File |
|---|---|---|
| `/` | Home | `src/pages/Home.jsx` |
| `/about` | About | `src/pages/About.jsx` |
| `/services` | Services | `src/pages/Services.jsx` |
| `/events` | Events | `src/pages/Events.jsx` |
| `/news` | News | `src/pages/News.jsx` |
| `/news/:id` | News Details | `src/pages/NewsDetails.jsx` |
| `/announcements` | Announcements | `src/pages/Announcements.jsx` |
| `/faculty` | Faculty | `src/pages/Faculty.jsx` |
| `/faculty/:id` | Faculty Details | `src/pages/FacultyDetails.jsx` |
| `/programs` | Programs | `src/pages/Programs.jsx` |
| `/contact` | Contact | `src/pages/Contact.jsx` |
| `/departments` | Departments | `src/pages/Departments.jsx` |
| `/departments/:name` | Department Details | `src/pages/DepartmentsDetails.jsx` |
| `*` | Not Found (404) | `src/pages/NotFound.jsx` |

---

## Requirements

Before you begin, make sure you have the following installed on your machine:

1. **Node.js** — version **20.19.0 or higher** (Vite 8 requires Node 20.19+ / 22.12+).
   - Check your version: `node -v`
   - Download it from https://nodejs.org/
2. **npm** — comes bundled with Node.js. Check your version: `npm -v`
3. A package list is provided in **`requirements.txt`** so you can see every package the project needs **before** running it.

> **Important note about `requirements.txt`:**
> This project uses **npm** as its package manager. The actual install step that downloads the packages is **`npm install`** (step 4 below). The `requirements.txt` file is provided only as a human-readable checklist of every package used in the project. To install everything listed there in one command, simply run `npm install` — it reads `package.json`/`package-lock.json` and installs the exact same set of packages automatically.

---

## Setup Instructions

Follow these steps exactly, in order, to get the project running on your machine.

### 1. Clone the repository

Open a terminal and run:

```bash
git clone https://github.com/ah3asef/FCDS-Website.git
```

### 2. Enter the project directory

```bash
cd FCDS-Website
```

### 3. (Optional) Verify the package list

The file `requirements.txt` at the root of the project lists every dependency needed. You can open it to review the packages before installing:

```bash
cat requirements.txt
```

### 4. Install the dependencies

Run this command inside the project folder. This downloads and installs every package listed in `requirements.txt` (and `package.json`):

```bash
npm install
```

> This will create a `node_modules/` folder. If you see a `node_modules` folder already present, you can delete it first and re-run `npm install` to guarantee a clean install:
>
> ```bash
> rm -rf node_modules && npm install
> ```

When the install finishes, verify it succeeded by checking that `node_modules` exists:

```bash
ls node_modules | wc -l   # should print a large number (hundreds of packages)
```

You are now ready to run the project.

---

## Running the Project

There are three ways to run the project, depending on what you want to do.

### 1. Development Mode (recommended)

Starts a local dev server with **hot module replacement** (the page auto-reloads whenever you save a file).

```bash
npm run dev
```

- Vite will print a local URL, usually **`http://localhost:5173`** (or another port if 5173 is busy).
- Open that URL in your browser.
- Press **`Ctrl + C`** in the terminal to stop the server.

### 2. Production Build

Compiles an optimized production-ready version of the site into a new `dist/` folder.

```bash
npm run build
```

- After the command finishes, you will have a `dist/` directory containing the optimized site.

### 3. Preview the Production Build

Serves the production build locally so you can test exactly what the deployed site will look like. Run **after** `npm run build`:

```bash
npm run preview
```

- Vite will print a local URL, typically **`http://localhost:4173`**.
- Open that URL in your browser.
- Press **`Ctrl + C`** to stop the preview server.

---

## Available Scripts

All scripts are defined in the `scripts` section of `package.json`:

| Command | Description |
|---|---|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint to check all source files for issues |

---

## Linting

Run the linter to check for code-quality issues across the whole project:

```bash
npm run lint
```

---

## Bilingual (i18n) Setup

- Translations live in `src/locales/en/en.json` (English) and `src/locales/ar/ar.json` (Arabic).
- The initial language is read from `localStorage` (key `fcds-language`); it defaults to **English**.
- Use the **LanguageSwitcher** component in the Navbar to toggle between English and Arabic at runtime.
- The chosen language is automatically saved to `localStorage` and remembered on the next visit.
- To change the default language, edit `getInitialLanguage()` in `src/locales/i18n.js`.

To add a new translation key:
1. Add the key to `src/locales/en/en.json`.
2. Add the same key (with the Arabic value) to `src/locales/ar/ar.json`.
3. Use it in any component with `t("yourKey")`.

---

## Customizing Content (Data Files)

All site content is stored as plain JavaScript data files in `src/data/` — no backend or database is required. Edit them directly to change the content:

| File | Contains |
|---|---|
| `src/data/departments.js` | Department cards and details |
| `src/data/programs.js` | Academic programs |
| `src/data/faculty.js` | Faculty members and details |
| `src/data/news.js` | News articles |
| `src/data/events.js` | Upcoming events |
| `src/data/announcements.js` | Announcements |
| `src/data/services.js` | Academic services |
| `src/data/academicRegulations.js` | Academic regulations |

---

## Troubleshooting

| Problem | Solution |
|---|---|
| `npm install` fails | Make sure you are inside the project folder (`cd FCDS-Website`), have a stable internet connection, and are using Node 20.19+ / npm 10+. |
| Port 5173 already in use | Vite will automatically pick another port. Look at the printed URL, or pass a port: `npm run dev -- --port 5174`. |
| Page not found after refresh | Use the `preview` server for the production build, or run via the dev server — both handle SPA routing. |
| Arabic text not showing | Make sure `src/locales/ar/ar.json` is present and the language switcher is used (or `localStorage.fcds-language` is `"ar"`). |
| Stale/broken node_modules | Run `rm -rf node_modules && npm install` to do a clean reinstall. |
| ESLint errors | Fix the reported issues and re-run `npm run lint`. |

---




