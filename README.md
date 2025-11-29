# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# **Tailwind + PrimeReact Setup**

\*\*Professional Setup Guide

1. Install Dependencies (Vite React)\*\*
   `npm install primereact primeiconsnpm install -D tailwindcss postcss autoprefixernpx tailwindcss init -p`

ℹ️ Vite already includes PostCSS, so the init command creates both `tailwind.config.js` and `postcss.config.js`
**2Configure tailwind.config.js**

`export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    extend: {},
  },
  plugins: [],
  // CRITICAL: Disable preflight to prevent conflicts
  corePlugins: {
    preflight: false,
  }
}`
⚠️ **Key Point:** Setting `preflight: false` prevents Tailwind from overriding PrimeReact styles!
**3Import Styles in Correct Order (Vite)**
In your `main.jsx` (Vite entry point):

`// In your main.jsx file, import styles in this order:

// 1. PrimeReact Core CSS (FIRST)
import 'primereact/resources/primereact.min.css'

// 2. PrimeReact Theme (choose one)
import 'primereact/resources/themes/lara-light-blue/theme.css'
// OR for dark theme:
// import 'primereact/resources/themes/lara-dark-blue/theme.css'

// 3. PrimeIcons
import 'primeicons/primeicons.css'

// 4. Tailwind CSS (LAST)
import './index.css'

// Then your regular React and component imports below`
✓ **Order matters!** PrimeReact styles must come before Tailwind. Vite will handle the bundling automatically.
**4Setup index.css**

`@tailwind base;
@tailwind components;
@tailwind utilities;

/_ Custom dark mode styles for PrimeReact _/
.dark .p-component {
color: #e5e7eb;
}

.dark .p-card {
background: #1f2937;
border-color: #374151;
}

.dark .p-inputtext {
background: #374151;
border-color: #4b5563;
color: #e5e7eb;
}

.dark .p-inputtext:enabled:focus {
border-color: #60a5fa;
}

.dark .p-button {
background: #3b82f6;
border-color: #3b82f6;
}

.dark .p-button:hover {
background: #2563eb;
border-color: #2563eb;
}

.dark .p-dropdown {
background: #374151;
border-color: #4b5563;
color: #e5e7eb;
}

.dark .p-dropdown-panel {
background: #1f2937;
border-color: #374151;
}

.dark .p-dropdown-item {
color: #e5e7eb;
}

.dark .p-dropdown-item:hover {
background: #374151;
}

.dark .p-calendar {
background: #374151;
}

.dark .p-datepicker {
background: #1f2937;
border-color: #374151;
}`
**5Implement Theme Toggle**

`const [theme, setTheme] = useState('light');

useEffect(() => {
const root = document.documentElement;
if (theme === 'dark') {
root.classList.add('dark');
} else {
root.classList.remove('dark');
}
}, [theme]);

const toggleTheme = () => {
setTheme(prev => prev === 'light' ? 'dark' : 'light');
};

// In your JSX:
<button onClick={toggleTheme}>
{theme === 'light' ? <Moon /> : <Sun />}
</button>`
