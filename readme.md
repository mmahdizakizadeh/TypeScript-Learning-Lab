# TypeScript Learning Lab

A hands-on project for learning and practicing TypeScript through practical frontend development.

This repository contains a small user management application built with TypeScript and Vite. It demonstrates how TypeScript can be used to work with the DOM, define data structures, generate unique identifiers, handle form submissions, and persist data in the browser.

## Overview

The current application allows users to add user information through a form and displays the submitted entries on the page. User data is stored in the browser's LocalStorage, so previously added entries remain available after refreshing the page.

The project is intended as a practical learning environment for exploring TypeScript fundamentals and applying them to frontend development.

## Features

- **Type-safe data structures:** Defines a user data model using TypeScript types.
- **DOM manipulation:** Selects and updates HTML elements using TypeScript.
- **Form handling:** Handles form submissions and user input.
- **Unique identifiers:** Generates unique IDs using UUID v4.
- **LocalStorage persistence:** Saves and restores user data in the browser.
- **Vite development environment:** Provides a modern frontend development and build workflow.
- **Tailwind CSS:** Uses Tailwind CSS for styling.

## Tech Stack

| Technology   | Purpose                             |
| ------------ | ----------------------------------- |
| TypeScript   | Application logic and static typing |
| Vite         | Development server and build tool   |
| Tailwind CSS | Utility-first styling               |
| UUID         | Unique user ID generation           |
| HTML         | Application structure               |
| CSS          | Styling                             |

## Project Structure

```text
TypeScript-Learning-Lab/
├── src/
│   ├── index.css
│   ├── main.ts
│   └── style.css
├── index.html
├── package.json
├── package-lock.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.ts
├── .gitignore
└── .gitattributes
```

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/mmahdizakizadeh/TypeScript-Learning-Lab.git
```

Navigate to the project directory:

```bash
cd TypeScript-Learning-Lab
```

Install the dependencies:

```bash
npm install
```

### Run the Development Server

```bash
npm run dev
```

Vite will start a local development server. Open the URL displayed in your terminal to view the application.

### Build for Production

```bash
npm run build
```

The production-ready files will be generated in the `dist` directory.

### Preview the Production Build

```bash
npm run preview
```

## How It Works

The application currently implements a simple user management workflow:

1. The user enters a name and email address.
2. The form submission is handled by TypeScript.
3. A unique identifier is generated using UUID v4.
4. The new user is added to the displayed user list.
5. The updated list is saved in LocalStorage.
6. Previously saved users are loaded when the application starts.

## Learning Objectives

This project provides practical experience with:

- Type annotations and custom types
- DOM selection and manipulation
- HTML form events
- Event handling
- Arrays and objects
- Browser LocalStorage
- JSON serialization and parsing
- Third-party npm packages
- Vite development and production workflows

## Current Scope

This repository is an evolving learning project. Its current implementation focuses on a basic user management application and foundational TypeScript concepts.

Additional exercises, features, and improvements may be introduced as the project develops.

## Author

**Mohammad Mahdi Zakizadeh**

GitHub: [@mmahdizakizadeh](https://github.com/mmahdizakizadeh)

---

**Built for learning, practicing, and improving TypeScript skills.**
