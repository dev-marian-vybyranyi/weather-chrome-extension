# React Weather Chrome Extension

A feature-rich Chrome Extension built with **React**, **TypeScript**, and **Webpack** that provides real-time weather information using the **OpenWeather API**.

## Features

- **Popup Interface**: Quickly check the weather for multiple cities. Add or remove cities directly from the popup.
- **Background Updates**: The extension badge automatically displays the current temperature of your "Home City" and updates every 60 minutes.
- **Context Menu Integration**: Select any text (city name) on a webpage, right-click, and select "Add city to weather extension" to quickly track its weather.
- **Content Script Overlay**: Toggle a floating weather widget on any webpage to keep an eye on the weather while browsing.
- **Options Page**: Configure your home city, toggle the automatic overlay, and switch between Metric (Celsius) and Imperial (Fahrenheit) units.

## Technology Stack

- **Frontend**: React 17, TypeScript 4, Material-UI v4.
- **Build Tools**: Webpack 5, Ts-loader, CSS-loader.
- **APIs**: Chrome Extension API (Manifest V3), OpenWeather API.
- **Styling**: CSS Modules and Material-UI components.

## Installation & Setup

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (Version 17+ recommended)
- An OpenWeather API Key (already included in `src/utils/api.ts`)

### 2. Install Dependencies
Run the following command in the project root:
```bash
npm install
```

### 3. Build the Project
To build the extension for development with watch mode:
```bash
npm run start
```
To build for production:
```bash
npm run build
```

### 4. Load in Chrome
1. Open Chrome and navigate to `chrome://extensions`.
2. Enable **Developer mode** (toggle in the top right).
3. Click **Load unpacked**.
4. Select the `dist` folder created in your project directory.

## Notable Fixes & Configurations

- **Node.js 17+ Support**: The build scripts use `NODE_OPTIONS=--openssl-legacy-provider` to ensure compatibility with newer OpenSSL versions in Node.js.
- **Manifest V3**: Fully compliant with the latest Chrome extension standards, utilizing Service Workers and the updated Permissions API.
- **Dynamic Entry Points**: The Webpack configuration handles multiple entry points for the background script, popup, options, and content scripts simultaneously.