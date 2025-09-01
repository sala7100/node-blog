# 📝 Node Blog API

Blog RESTful API built with **Node.js**, **Express**, and **MongoDB**.  
This project implements authentication, role-based access, image uploads, and CRUD operations for users & posts.

---

## 🚀 Features
- User Authentication (Register / Login with JWT)
- Role-based Authorization (Admin, User)
- CRUD operations for Posts & Users
- Image Upload (Multer + ImageKit)
- Input Validation (Joi)
- Error Handling & Rate Limiting

---

## 📂 Project Structure
project/
│── controllers/ # Request handlers (auth, posts, users)
│── middlewares/ # Authentication, validation, uploads, etc.
│── models/ # Mongoose models (User, Post)
│── routes/ # Express routes (auth, users, posts)
│── utils/ # Custom error & validation helpers
│── index.js # Main entry point
