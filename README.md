# HazelBridge Education Institute (`institute`)

> **Live Project Flow & Agent Handoff Guide:** See [`PROJECT_FLOW.md`](./PROJECT_FLOW.md) for architecture, the 3-file route/ID wiring contract (`RouterContext.jsx` + `App.jsx` + `doctoralMenuData.js` / `navigation.js`), reusable section prop contracts, live completion status, and changelog.
>
> **Important Rule for AI Agents:** Whenever you create/update a page or change any `pageId` / route / menu item, update [`PROJECT_FLOW.md`](./PROJECT_FLOW.md) in the same turn.

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
