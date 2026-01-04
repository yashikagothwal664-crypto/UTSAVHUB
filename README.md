# UtsavHub Event Management System

## Project Structure
- **utsavhub-frontend**: Contains the HTML/CSS/JS frontend.
- **utsavhub-backend**: Contains the Spring Boot Java backend.

## Prerequisites
- Java 17 or higher
- Maven (optional, wrapper included if you generated it, but here we assume you have `mvn` or use IDE)
- MySQL Server running on localhost:3306

## Setup Instructions

### 1. Database Setup
Ensure you have MySQL installed and running.
The application is configured to use:
- Username: `root`
- Password: `root`
- Database: `utsavhub_db` (Will be created automatically if permissions allow)

If your MySQL password is different, update it in:
`utsavhub-backend/src/main/resources/application.properties`

### 2. Running the Backend
1. Open a terminal in `utsavhub-backend`.
2. Run the application:
   ```sh
   mvn spring-boot:run
   ```
   Or if you don't have maven installed globally but have a wrapper (not included in this manual creation):
   - Open the project in IntelliJ IDEA or Eclipse and run `UtsavHubApplication.java`.

The backend will start on `http://localhost:8080`.

### 3. Running the Frontend
1. Go to `utsavhub-frontend`.
2. Open `index.html` in your browser.
3. The contact form is now connected to the backend API.

## API Endpoints
- **POST /api/contact**: Submit contact form.
- **GET /api/events**: Get all events.
- **POST /api/events**: Add valid event (for admin usage).
