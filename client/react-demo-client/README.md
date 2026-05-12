# ADA React Demo Client
This project demonstrate the usage of the ADA API in a React application. It is built using Vite and has a very basic setup to get you started quickly. 
The main focus of this project is to show how to integrate the ADA API into a React application, so it does not include any advanced features or optimizations.

## Getting Started
Configure the `.env` file with the appropriate values for your local server implementation. If you are using the demo-server the settings should be already working.

Install all necessary packages with `npm install` and start the development server with `npm run dev`. You should see the application running at `http://localhost:3101`.

### Components

- HierarchicalSearch.jsx: This file contains a basic implementation of the hierarchical search interface.
- InlineSearch.jsx: This file contains a basic implementation of the inline search interface.
- Validate.jsx: This file contains a basic implementation of the address validation interface.

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
