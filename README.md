\# React Demo App - Technical Interview Task



A production-ready React Single Page Application (SPA) built using \*\*Vite\*\*, \*\*Material UI (MUI) v5\*\*, \*\*React Router v6\*\*, and \*\*Axios\*\*. This project implements dynamic routing, robust mock session authentication, resilient API service modules, and responsive state synchronization.



\---



\## 📋 Project Overview



This application serves as a candidate directory, built to fulfill the requirements of the technical assessment across three distinct pages:

1\. \*\*Login Page:\*\* Features custom regex verification for Kenyan E.164 phone formats and handles mock session creation.

2\. \*\*Main Page:\*\* Fetches live payload data from JSONPlaceholder API with real-time, multi-field search capabilities.

3\. \*\*Detail Page:\*\* Displays thorough profiles of selected users, along with an async-fetched section of their recent platform posts.



\---



\## ✨ Key Features



\* \*\*Lightweight Global State:\*\* Native React Context API manages session flags dynamically across application states.

\* \*\*Persistent Authentication:\*\* Uses browser `localStorage` to keep users logged in across page refreshes.

\* \*\*Axios API Layer:\*\* Centralized service calls configured with timeout policies and error boundaries.

\* \*\*Material UI Polish:\*\* Clean, responsive, mobile-first dashboards built using modern design aesthetics and components.

\* \*\*Robust Form Validation:\*\* Isolated helper utilities to perform string checks on phone data patterns.

\* \*\*Loading \& Error UX:\*\* Fluid skeleton wrappers and custom alert elements to gracefully handle data fetching states.



\---



\## 🛠️ Tech Stack



\* \*\*React 18\*\* - UI Engine

\* \*\*Vite\*\* - Rapid Hot-Reloading Development Server \& Bundler

\* \*\*Material UI (MUI) v5\*\* - CSS-in-JS Component Framework

\* \*\*React Router v6\*\* - Dynamic Declarative Routing \& Access Controls

\* \*\*Axios\*\* - Interceptor \& Promise-Based HTTP Client

\* \*\*Context API\*\* - Global Authentication \& Session Management



\---



\## 📁 Directory Structure



```text

interview\_task/

├── public/

├── src/

│   ├── components/

│   │   └── common/

│   │       ├── LoadingSpinner.jsx

│   │       └── ErrorMessage.jsx

│   ├── context/

│   │   └── AuthContext.jsx

│   ├── pages/

│   │   ├── LoginPage.jsx

│   │   ├── MainPage.jsx

│   │   └── DetailPage.jsx

│   ├── services/

│   │   └── api.js

│   ├── utils/

│   │   └── validation.js

│   ├── App.jsx

│   └── main.jsx

├── .gitignore

├── index.html

├── package.json

├── vite.config.js

└── README.md

