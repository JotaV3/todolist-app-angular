# To-do List App

A task-planning application built with Angular and TypeScript. It is designed to help users organize daily commitments through a clean interface and intuitive workflow.

> **Project status:** The application is under development. The task registration screen currently provides the form UI; task creation and persistence are not yet implemented.

## Features

- Angular single-page application with client-side routing
- Home and **Create Task** navigation
- Task registration form with title, description, and due date fields
- SCSS styling and Material Symbols icons

## Tech Stack

- Angular 22
- TypeScript
- SCSS
- RxJS

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200) in your browser. The development server reloads automatically when source files change.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the Angular development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run watch` | Build in development mode and rebuild when files change. |
| `npm test` | Run unit tests. |

## Project Structure

```text
src/
├── app/
│   ├── task/                 # Task registration screen
│   ├── template/             # App layout and navigation
│   ├── app.routes.ts         # Client-side routes
│   └── app.config.ts         # Application configuration
├── index.html
└── styles.scss               # Global styles
```
