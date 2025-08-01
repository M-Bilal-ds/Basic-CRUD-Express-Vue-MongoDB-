# 🎓 CRUD Form (Vue + Express + MongoDB)

This is a full-stack CRUD (Create, Read, Update, Delete) application for managing student records. It uses **Vue 3** for the frontend, **Express.js** for the backend, and **MongoDB** for data storage.

---

## 🚀 Features

- ✅ Add new students  
- ✏️ Edit student details  
- 🗑️ Delete student records  
- 📋 View all students in a table  
- 🎨 Clean and responsive UI  
- 📅 Tracks admission date  
- 🧠 Gender badges and course tags  
- 🛠 Form validation and update mode handling  

---

## 🧱 Tech Stack

| Layer    | Technology             |
|----------|-------------------------|
| Frontend | Vue 3 + Composition API |
| Backend  | Node.js + Express.js    |
| Database | MongoDB                 |
| Styling  | CSS (Scoped Styles)     |

---

## 📷 UI Overview

> 🖼️ The UI consists of:
- A form to add or update student data  
- A responsive table listing all students  
- Edit and delete buttons for each row  
- Empty state message when no students are registered  

---

## 📝 Form Fields

- **Full Name**
- **Age** (16 to 100)
- **Gender** (Male / Female)
- **Courses** (DSA, PF, OOP, AOA — multi-select)
- **Admission Date**

---

## 🔧 Setup Instructions

### 📌 Prerequisites

- Node.js & npm
- MongoDB (local or Atlas)
- Vue CLI / Vite (for frontend)

---

### 1. Clone the Repository

```bash
git clone https://github.com/M-Bilal-ds/Basic-CRUD-Express-Vue-MongoDB-.git
cd Basic-CRUD-Express-Vue-MongoDB-
```

---

### 2. Backend Setup (Express + MongoDB)

```bash
cd backend
npm install
node index.js
```

> The backend will start at: `http://localhost:3000`  
> Ensure MongoDB is running locally or update the connection string in `index.js`.

---

### 3. Frontend Setup (Vue 3)

```bash
cd frontend
npm install
npm run dev
```

> Vue app will be available at: `http://localhost:5173`  
> Make sure the frontend API calls match the backend (`localhost:3000`).

---

## 🧪 API Endpoints

| Method | Endpoint        | Description              |
|--------|------------------|--------------------------|
| GET    | `/students`     | Fetch all students       |
| POST   | `/form`         | Add new student          |
| PUT    | `/form/:rollno` | Update student by rollno |
| DELETE | `/form/:rollno` | Delete student by rollno |

---

## 🧠 How It Works

- `fetchStudents()` fetches data on page load.  
- `v-model` binds form inputs to `formData`.  
- Submit button triggers `validateAndSubmit()` which:  
  - Calls `POST /form` for new entries  
  - Calls `PUT /form/:rollno` for updates  
- Action buttons (`✏️`, `🗑️`) allow editing and deleting records  
- Dates are formatted using `toLocaleDateString()`

---

## 👨‍💻 Author

**Your Name**  
GitHub: [@M-Bilal-ds](https://github.com/M-Bilal-ds)

---

## 🙌 Acknowledgements

- Vue documentation  
- Express & MongoDB communities  
- CSS Tricks for UI inspiration

---

> Made with ❤️ using Vue, Express, and MongoDB
