# 🎬 MovieStore

## 📝 Project Overview
**MovieStore** is a sophisticated, full-stack web application developed as a **collaborative group project**. Our team's goal was to create a high-performance, aesthetically pleasing platform that bridges the gap between a public movie discovery portal and a robust administrative management system.

The project features a seamless integration between a **Spring Boot** backend and a **React** frontend, utilizing a RESTful architecture to handle complex data relationships between movies, actors, and soundtracks. We focused on delivering a "premium feel" through glassmorphism design, real-time search capabilities, and precise state management.

## ✨ Features

- **Dynamic Dashboard**: Browse movies in a visually stunning grid with smooth animations.
- **Advanced Search**: Filter movies by title, director, or language in real-time.
- **Movie Details**: Comprehensive view of movie info, trailer integration, and interactive cast list.
- **Soundtrack Player**: Built-in audio player for movie songs with YouTube and direct link support.
- **Full Admin Panel**: 
  - Manage the entire movie catalog (Add, Edit, Delete).
  - Add and manage actors and their profiles.
  - Assign actors to movies with specific roles.
  - Manage soundtracks for each movie.
- **Responsive Design**: Fully optimized for Desktop, Tablet, and Mobile screens.
- **Dynamic Browser Tabs**: Automatic tab titling based on the current page or movie.

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4 (Premium Dark Theme)
- **Icons**: Lucide React
- **Notifications**: React Toastify
- **Routing**: React Router DOM 7

### Backend
- **Framework**: Spring Boot 4
- **Language**: Java 17
- **Database**: MySQL
- **ORM**: Spring Data JPA
- **API Support**: RESTful JSON API with snake_case support
- **Build Tool**: Maven

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- Java JDK 17
- MySQL Server

### Database Setup
1. Create a MySQL database named `moviestore`.
2. Configure your credentials in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/moviestore
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

### Running the Backend
1. Navigate to the `backend` folder.
2. Run the application:
   ```bash
   mvn spring-boot:run
   ```

### Running the Frontend
1. Navigate to the `frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🔌 API Summary

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/actors` | GET/POST | Get all or create a new actor |
| `/movies` | GET/POST | Get all movies (ID Desc) or add new |
| `/movies/{id}` | GET/PUT/DELETE | Manage specific movie details |
| `/movies/{id}/actors` | GET | Get cast for a specific movie |
| `/movies/{id}/songs` | GET/POST | Manage a movie's soundtrack |

---

© 2026 MovieStore. All rights reserved.
