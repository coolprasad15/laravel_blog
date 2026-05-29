# 📝 Laravel + React Blog Web Application

A full-stack blog web application built using **Laravel (Backend API)** and **React (Frontend UI)**.
This project allows users to create, manage, and explore blog posts with image uploads and a clean, responsive interface.

---

## 🚀 Features

* ✅ Create, Read, Update, Delete (CRUD) blog posts
* 🖼 Image upload and management
* ⚡ RESTful API with Laravel
* 🎯 Dynamic UI with React
* 📱 Responsive design using Bootstrap
* 🔍 Structured blog cards with clean layout
* 🔐 Form validation and error handling

---

## 🛠 Tech Stack

### Backend:

* Laravel
* PHP
* MySQL

### Frontend:

* React.js
* Bootstrap
* JavaScript (ES6+)

---

## 📁 Project Structure

```
project-root/
│
├── backend/ (Laravel API)
│   ├── app/
│   ├── routes/
│   ├── database/
│   └── ...
│
├── frontend/ (React App)
│   ├── src/
│   ├── components/
│   └── ...
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 🔹 Clone the repository

```bash
git clone https://github.com/coolprasad15/laravel_blog.git
cd laravel_blog
```

---

### 🔹 Backend Setup (Laravel)

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
```

👉 Configure your database in `.env` file

```bash
php artisan migrate
php artisan serve
```

---

### 🔹 Frontend Setup (React)

```bash
cd frontend
npm install
npm start
```

---

## 🔗 API Endpoints (Example)

| Method | Endpoint       | Description     |
| ------ | -------------- | --------------- |
| GET    | /api/blogs     | Get all blogs   |
| POST   | /api/blogs     | Create blog     |
| GET    | /api/blog/{id} | Get single blog |
| PUT    | /api/blog/{id} | Update blog     |
| DELETE | /api/blog/{id} | Delete blog     |

---

## 👨‍💻 Author

**Prasad Guhagarkar**

---