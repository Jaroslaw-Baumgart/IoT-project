# IoT Dashboard

A web dashboard for monitoring sensor readings and controlling an 8×8 RGB LED matrix.

Originally developed as a university project during my Automation and Robotics studies at Poznań University of Technology. I later rebuilt the frontend from vanilla JavaScript using React and TypeScript.

The application was designed to communicate with a Raspberry Pi Sense HAT emulator or a compatible device through an HTTP API. The repository includes a small PHP backend that generates simulated sensor readings for testing without hardware.

## Features

- Display temperature, humidity, pressure, and orientation (pitch, roll, yaw).
- Visualize sensor readings on continuously updated charts.
- Monitor joystick input.
- Control individual LEDs on an 8×8 matrix using RGB sliders.
- Clear the LED matrix.
- Exchange sensor data and LED matrix commands through an HTTP API.

## Tech Stack

- **Frontend:** React, TypeScript, Vite, CSS
- **Charts:** Plotly.js
- **Routing:** React Router
- **Backend simulation:** PHP, Apache (XAMPP)

## Screenshots

### Dashboard

![Dashboard](screenshots/main-1.jpg)

### Sense HAT monitoring

![Sense HAT](screenshots/sense.jpg)

### Sensor charts

![Sensor charts](screenshots/temperature-1.jpg)

### Orientation charts

![Orientation charts](screenshots/pitch-1.jpg)

### LED matrix control

![LED matrix](screenshots/output-1.jpg)

## Running Locally

### Frontend

Clone the repository and install the dependencies:

```bash
git clone https://github.com/Jaroslaw-Baumgart/IoT-project.git
cd IoT-project
npm install
npm run dev
```

### Mock API

The included PHP scripts provide simulated sensor data and handle LED matrix commands.

1. Install XAMPP and start Apache.
2. Copy the contents of `xampp/` into a `website` directory under Apache's `htdocs` folder.
3. Update the API URLs in `src/components/helpers/apiFetch.tsx` and `src/components/helpers/apiSend.tsx` to match your Apache server.

The application uses two endpoints:

| Endpoint | Method | Purpose |
|---|---|---|
| `getMeasurement.php` | GET | Returns simulated sensor readings |
| `GetMatrix.php` | POST | Saves an LED matrix command to `matrix.json` |

The mock backend does not communicate with physical sensors or LEDs.

## Project Status

The application is functional but still needs further refactoring and code cleanup.

Planned improvements:

- Centralize API configuration using environment variables.
- Reorganize components and project structure.
- Improve error handling.
- Add automated tests.
