# Firebase Authentication App

A simple login/registration web app built with React, Tailwind CSS, and Firebase Authentication.

## Features

- User registration with email and password
- User login with email and password
- Protected dashboard page
- Logout functionality
- Beautiful, modern UI with Tailwind CSS

## Setup

### Firebase Configuration

**IMPORTANT:** Before running the app, you must enable Firebase Authentication:

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **lavidatrip**
3. Click **Authentication** in the left sidebar (or **Build** → **Authentication**)
4. Click **Get started** (if you haven't set up Authentication yet)
5. Go to the **Sign-in method** tab
6. Click on **Email/Password**
7. Toggle **Enable** to ON
8. Click **Save**

Without this step, you'll get the error: `Firebase: Error (auth/configuration-not-found)`

### Running the App

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

## Build for Production

```bash
npm run build
```

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- Firebase Authentication

