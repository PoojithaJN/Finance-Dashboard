# 💰 Finance Data Processing & Access Control Backend

## 📌 Overview
This project is a backend system for a finance dashboard that manages financial records, user roles, and access control. It demonstrates backend architecture, API design, data handling, and role-based authorization.

The system allows different types of users to interact with financial data based on their permissions and provides summary analytics for dashboard visualization.

---

## 🚀 Features

### 👤 User Management
- User signup (public)
- Create users (admin)
- Fetch users
- Role assignment (Viewer, Analyst, Admin)

### 🔐 Authentication & Authorization
- Secure login using JWT
- Password hashing using bcrypt
- Role-based access control

### 💵 Financial Records
- Create, update, delete records
- View all records
- Filter records by:
  - Type (Income / Expense)
  - Category
  - Date range

### 📊 Dashboard APIs
- Total income
- Total expenses
- Net balance
- Category-wise totals
- Monthly trends

### ⚠️ Validation & Error Handling
- Input validation for required fields
- Proper HTTP status codes
- Error handling for invalid operations

---

## 🛠️ Tech Stack

- Backend: Node.js, Express.js  
- Database: MySQL  
- Authentication: JWT  
- Security: bcrypt  

---

## 📁 Project Structure
├── controllers/
├── models/
├── routes/
├── middleware/
├── config/
├── app.js


---

## ⚙️ Setup Instructions

### 1. Clone Repository

git clone https://github.com/your-username/finance-dashboard-backend.git

cd finance-dashboard-backend


### 2. Install Dependencies

npm install


### 3. Configure Environment Variables
Create a `.env` file in the root directory:


PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=finance_db
JWT_SECRET=your_secret_key


### 4. Run Server

npm start


---

## 🔗 API Endpoints

### 👤 Auth
- POST `/api/auth/signup` → Register new user  
- POST `/api/auth/login` → Login user  

---

### 👥 Users
- POST `/api/users` → Create user (Admin only)  
- GET `/api/users` → Get all users  

---

### 💰 Financial Records
- POST `/api/records` → Create record (Admin)  
- GET `/api/records` → Get all records  
- PUT `/api/records/:id` → Update record (Admin)  
- DELETE `/api/records/:id` → Delete record (Admin)  

#### Filtering Example:

GET /api/records?type=EXPENSE&category=Food


---

### 📊 Dashboard
- GET `/api/dashboard/summary`  
- GET `/api/dashboard/category-wise`  
- GET `/api/dashboard/trends`  

---

## 🔐 Roles & Permissions

| Role     | Permissions |
|----------|------------|
| Viewer   | View records & dashboard |
| Analyst  | View records + analytics |
| Admin    | Full access (CRUD + user management) |

---

## 🧠 Assumptions
- Default role for signup users is **Viewer**
- JWT is used for authentication
- Role-based access is handled via middleware
- MySQL is used for data storage
