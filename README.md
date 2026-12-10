# 🧹 Cleaning Service Mobile App

A full-stack cleaning service mobile application built with **React Native** and **Node.js**. The application provides a convenient platform for users to explore cleaning services, manage bookings, and access cleaning service features through a modern mobile interface.

The project uses **React Context API** for centralized state management and a Node.js backend for server-side operations and API integration.

## 🚀 Features

- **Modern Mobile UI:** Clean, responsive, and user-friendly mobile interface.
- **User Authentication:** Secure user registration and login functionality.
- **Cleaning Services:** Browse and explore available cleaning services.
- **Service Booking:** Book cleaning services conveniently.
- **Booking Management:** Manage and track service bookings.
- **State Management:** Centralized application state using React Context API.
- **REST API Integration:** Communication between the mobile application and backend.
- **Backend Architecture:** Server-side functionality powered by Node.js and Express.js.

## 🛠️ Technology Stack

### Frontend

- React Native
- JavaScript
- React Context API
- Axios (API communication)

### Backend

- Node.js
- Express.js
- RESTful APIs
- JavaScript

### Development Tools

- Git & GitHub
- Android Studio
- Visual Studio Code
- Postman

## 📂 Project Structure

```text
React-Native-Cleaning-App-with-Nodejs-backend/
│
├── frontend/
│   ├── android/
│   ├── ios/
│   ├── src/
│   │   ├── components/
│   │   ├── screens/
│   │   ├── context/
│   │   ├── navigation/
│   │   ├── services/
│   │   └── assets/
│   ├── App.js
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   ├── server.js
│   └── package.json
│
└── README.md
```

_Note: The structure above is illustrative. Adjust it according to your actual repository folders and files._

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/React-Native-Cleaning-App-with-Nodejs-backend.git
```

Navigate to the project directory:

```bash
cd React-Native-Cleaning-App-with-Nodejs-backend
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Configure your environment variables in a `.env` file according to your backend configuration.

Start the backend server:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start Metro:

```bash
npx react-native start
```

Run the Android application:

```bash
npx react-native run-android
```

For iOS:

```bash
npx react-native run-ios
```

_Note: iOS builds require macOS and Xcode._

## 🔗 Backend Integration

The React Native application communicates with the Node.js backend through REST APIs.

Update the API base URL in your frontend configuration to match your backend server.

For Android emulator development, use the appropriate host address instead of `localhost` when connecting to your local backend.

## 📱 Application Purpose

The main purpose of this project is to simplify the process of accessing and booking professional cleaning services through a mobile application.

It demonstrates full-stack mobile application development, frontend and backend integration, API communication, and centralized state management.

## 🔮 Future Improvements

- Online payment integration.
- Real-time booking status updates.
- Push notifications.
- Customer reviews and ratings.
- Advanced service search and filtering.
- Improved booking management.

## 👨‍💻 Developer

**Abdul Wahab**

Full-Stack Developer | React Native & MERN Stack Developer

- **Portfolio:** [wahabsami.dev](https://www.wahabsami.dev)
- **GitHub:** [github.com/wahabsamii](https://github.com/wahabsamii)

## 📄 License

This project is available for educational and portfolio purposes. Please contact the repository owner for permissions regarding reuse or redistribution.

---

⭐ If you find this project useful, consider giving the repository a star!
