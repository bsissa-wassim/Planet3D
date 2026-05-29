# Planet3D

Planet3D is a React + Vite application that displays an interactive 3D Earth. Users can click anywhere on the globe to get the selected latitude and longitude, then view sunrise and sunset times for that location.

## Features

- Full-screen interactive 3D globe
- Earth texture, topography bump map, and space background
- Click-to-select coordinates on the planet
- Sunrise and sunset lookup using the selected latitude and longitude
- Responsive canvas sizing when the browser window changes
- Lightweight Vite development workflow

## Tech Stack

- React 19
- Vite
- react-globe.gl
- three-globe / Three.js through `react-globe.gl`
- Sunrise-Sunset API

## Project Structure

```text
Planet3D/
+-- public/              Static files served by Vite
+-- src/
|   +-- App.jsx          Root React component; renders the planet view
|   +-- App.css          App-level stylesheet, currently empty
|   +-- index.css        Global layout reset for full-screen rendering
|   +-- main.jsx         React entry point
|   +-- planet.jsx       Main 3D globe component
+-- index.html           HTML entry point
+-- package.json         Dependencies and npm scripts
+-- vite.config.js       Vite configuration
+-- README.md            Project documentation
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The app runs with Vite. This project configures the dev server on port `5174`, so the local URL is usually:

```text
http://localhost:5174
```

## Available Scripts

```bash
npm run dev
```

Starts the Vite development server with hot module replacement.

```bash
npm run build
```

Creates a production build in the `dist/` folder.

```bash
npm run preview
```

Serves the production build locally for preview.

```bash
npm run lint
```

Runs ESLint across the project.

## How The App Works

The application starts in `src/main.jsx`, where React mounts `App` into the `#root` element from `index.html`.

`src/App.jsx` renders the `Planet` component.

`src/planet.jsx` contains the main globe logic:

- Tracks the current browser width and height in React state.
- Updates the globe size whenever the window is resized.
- Renders the `Globe` component from `react-globe.gl`.
- Uses `onGlobeClick` to receive click coordinates.
- Sends the selected `lat` and `lng` values to the Sunrise-Sunset API.
- Displays the selected coordinates, loading state, errors, sunrise time, and sunset time in an overlay panel.

## External Resources

The globe uses image assets loaded from the `three-globe` examples on Unpkg:

- Earth texture: `earth-blue-marble.jpg`
- Bump map: `earth-topology.png`
- Background image: `night-sky.png`

Solar data is loaded from:

```text
https://api.sunrise-sunset.org/json
```

The API request is made with these query parameters:

- `lat`: clicked latitude
- `lng`: clicked longitude
- `formatted=0`: returns ISO-style date values that JavaScript can parse

## Main Component Reference

### `Planet`

Location: `src/planet.jsx`

Responsibilities:

- Render the 3D globe
- Keep the globe full-screen
- Handle resize events
- Handle globe click events
- Fetch solar data
- Render the information panel

Important state:

- `clickedPoint`: stores the selected coordinates, loading state, error state, sunrise, and sunset
- `size`: stores the current viewport width and height

Important function:

```js
const handleGlobeClick = async (coords) => {
  // Gets latitude and longitude from the clicked point,
  // fetches sunrise/sunset data, and updates the overlay.
};
```

## Styling Notes

Global full-screen behavior is handled in `src/index.css`:

```css
html,
body,
#root {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
```

The `Planet` component also uses inline styles to make the globe container fixed, full-screen, and black behind the 3D scene.

## Troubleshooting

### The globe does not appear

Check that dependencies are installed:

```bash
npm install
```

Then restart the dev server:

```bash
npm run dev
```

### Sunrise or sunset data does not load

The app needs internet access because it calls the Sunrise-Sunset API from the browser. Check the browser console and network tab if the overlay shows an error.

### Port conflict

The app is configured to use port `5174` in `vite.config.js`. If that port is already in use, change the port value:

```js
export default defineConfig({
  plugins: [react()],
  port: 5174,
});
```

### Import casing on non-Windows systems

The file is named `src/planet.jsx`, while `src/App.jsx` imports `./Planet`. Windows usually handles this because its file system is case-insensitive, but Linux and many deployment environments are case-sensitive. Rename the file or update the import so the casing matches exactly before deploying.

## Possible Improvements

- Add markers where the user clicks
- Show dates and times in a selected timezone
- Add search by city or country
- Improve the information panel design
- Store recent clicked locations
- Add unit and integration tests
