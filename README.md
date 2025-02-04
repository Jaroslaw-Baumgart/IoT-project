# 📌 Internet of Things Project (IoT-Project)

This is a refined and rewritten version of my university project from the 7th semester of Automation and Robotics at Poznań University of Technology.

## 🎯 Project Overview

The main goal of this project is to create a web application capable of:

- Managing **real-time input data** (sensor readings).
- Controlling **outputs**, such as driving an LED matrix.

The application connects to a server hosted via XAMPP software. In this setup:

- The server provides simulated API files to emulate real hardware communication.
- The server configuration was not part of my responsibility, but the application is designed to seamlessly interact with a specified server address in the helper configuration.
- This enables the app to control either an emulator or a real microcontroller, which was a key requirement for passing my part of the project.

The project was originally written in a highly amateur form using plain HTML, CSS, and JavaScript. It has been restructured and rewritten using modern technologies like **React** and **TypeScript**. This rewrite serves to:

1. Demonstrate my ability to work with professional frameworks and tools.
2. Showcase my skills in organizing project files and maintaining clean code.

## 🛠️ Technologies

The project was developed using the following tools and technologies:

- **Frontend**: Vite, React, TypeScript, CSS.
- **Backend**: XAMPP (used for hosting server-side simulated APIs).
- **Other tools**: Raspberry Pi emulator, custom libraries, and APIs.

## 🚀 Features

- **Real-time data management** from connected sensors.
- **Output control**, allowing dynamic manipulation of an LED matrix.
- Configurable server address for seamless integration with simulators or real microcontrollers.
- Clean and modern architecture using React and TypeScript.

## 🏗️ Installation and Setup

### 🔹 Frontend Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/Jaroslaw-Baumgart/IoT-project
   ```
2. Navigate to the project directory:
   ```bash
   cd IoT-project
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```

### 🔹 Backend Setup (XAMPP)

1. Download and install [XAMPP](https://www.apachefriends.org/index.html).
2. Start **Apache** from the XAMPP Control Panel.
3. Place the backend API files (IoT-project\xampp) inside the `htdocs` directory of your XAMPP installation.
4. Configure Apache to Run on a Specific IP
5. Restart Apache
6. Verify Backend Accessibility
   Open a web browser and navigate to:

```
   http://192.168.0.5/website/getMeasurement.php
```

## ⚙️ Configuration

If your IP address is different, make sure to update it in all relevant files inside the helpers folder:

```javascript
const response = await fetch("http://192.168.0.5/website/getMeasurement.php");
```

## 📷 Screenshots

![Main](/IoT-project/screenshots/main-1.jpg)
_Main page._

![Sense hat overlay](/IoT-project/screenshots/sense.jpg)
_Sense hat overlay._

![RPY graphs1](/IoT-project/screenshots/pitch-1.jpg)
_RPY graphs pitch._

![RPY graphs2](/IoT-project/screenshots/roll-1.jpg)
_RPY graphs roll._

![RPY graphs3](/IoT-project/screenshots/yaw-1.jpg)
_RPY graphs yaw._

![Sensors graphs1](/IoT-project/screenshots/temperature-1.jpg)
_Sensors graphs temperature._

![Sensors graphs2](/IoT-project/screenshots/humidity-1.jpg)
_Sensors graphs humidity._

![Sensors graphs3](/IoT-project/screenshots/pressure-1.jpg)
_Sensors graphs pressure._

![Output manager1](screenshots/output-1.jpg)

![Output manager2](screenshots/output2-1.jpg)  
_Output manager-LED matrix control panel._

![API - GET](screenshots/getMeasurement-1.jpg)  
_API getMeasurement_

![API - POST](screenshots/matrix2-1.jpg)
![API - POST](screenshots/matrix-1.jpg)  
_API POST matrix_

## 📬 Contact

If you have any questions, feel free to reach out:

- **GitHub**: [Jaroslaw-Baumgart](https://github.com/Jaroslaw-Baumgart)
- **Email**: [jaroslawbaumgart@gmail.com](mailto:jaroslawbaumgart@gmail.com)
