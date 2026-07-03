# Employee Management System

A complete production-ready Employee Management System built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

-   **Admin Authentication**: JWT-based login with secure password hashing
-   **CRUD Operations**: Create, Read, Update, and Delete employee records
-   **Dashboard**: Overview with statistics, recent employees, and department breakdown
-   **Search & Filters**: Search by name, email, or ID; filter by department and status
-   **Sorting & Pagination**: Sort by newest, oldest, name, or salary with 10 employees per page
-   **Dark Mode**: Toggle between light and dark themes
-   **Responsive Design**: Works on desktop, tablet, and mobile
-   **Image Upload**: Optional profile photo upload support
-   **Security**: Helmet, CORS, Rate Limiting, and Environment Variables

## Tech Stack

### Frontend
-   React 18
-   Vite
-   Tailwind CSS
-   React Router DOM
-   Axios
-   React Hook Form
-   React Toastify

### Backend
-   Node.js
-   Express.js
-   MongoDB with Mongoose
-   JWT Authentication
-   bcrypt
-   Multer (file uploads)

## Installation

### Prerequisites
-   Node.js (v18 or higher)
-   MongoDB

### Step 1: Clone the repository
```bash
git clone <repository-url>
cd employee-management-system
```

### Step 2: Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3: Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### Step 4: Environment Variables

Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/employee-management
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

Create a `.env` file in the `frontend` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

### Step 5: Start MongoDB
Make sure MongoDB is running on your local machine.

### Step 6: Run the Application

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at `http://localhost:5173`.

## Docker Setup

To run the application using Docker:

```bash
docker-compose up --build
```

This will start:
-   MongoDB on port 27017
-   Backend on port 5000
-   Frontend on port 5173

## API Documentation

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Admin login |
| GET | `/api/auth/me` | Get current admin |

### Employees
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | Get all employees with pagination, search, filter |
| GET | `/api/employees/:id` | Get single employee |
| POST | `/api/employees` | Create new employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |
| GET | `/api/employees/stats` | Get dashboard statistics |

## Folder Structure

```
employee-management-system/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── employeeController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── errorHandler.js
│   │   └── upload.js
│   ├── models/
│   │   ├── Admin.js
│   │   └── Employee.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── employeeRoutes.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── uploads/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── PrivateRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── layouts/
│   │   │   └── MainLayout.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EmployeeList.jsx
│   │   │   └── EmployeeForm.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   ├── authService.js
│   │   │   └── employeeService.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
├── docker-compose.yml
└── README.md
```

## Default Login Credentials

-   **Username**: admin
-   **Password**: admin123

## Screenshots

### Login Page
*Login page with modern gradient design*

### Dashboard
*Dashboard with statistics cards, recent employees, and department breakdown*

### Employees List
*Employee table with search, filters, sorting, and pagination*

### Add/Edit Employee
*Form for creating and updating employee records*

## License

This project is licensed under the MIT License.
