  React Blog Platform

A full-stack blogging platform built with **React, Appwrite, Redux Toolkit, and Tailwind CSS**.
## 🌐 Live Demo

**[View the deployed application](https://react-blog-app-tawny-eight.vercel.app/)**

Deployed with **Vercel**.

Users can create accounts, publish blog posts, upload featured images, edit or delete their own posts, and browse published content.

## ✨ Features

- 🔐 User authentication with Appwrite
- 📝 Create and publish blog posts
- ✏️ Edit existing posts
- 🗑️ Delete posts
- 🖼️ Upload and manage featured images
- 📖 Rich-text editing with TinyMCE
- 🔎 Browse published posts
- 👤 User account/profile
- 📱 Responsive design
- 🎨 Modern editorial-style UI
- ⚡ Client-side state management with Redux Toolkit
- 🔒 Appwrite database and storage integration

## 🛠️ Tech Stack

### Frontend

- React
- React Router
- Redux Toolkit
- React Hook Form
- Tailwind CSS
- TinyMCE
- Vite

### Backend / Services

- Appwrite Authentication
- Appwrite Databases
- Appwrite Storage

## 📁 Project Structure

```text
src/
├── appwrite/
│   ├── auth.js
│   └── config.js
│
├── components/
│   ├── Header/
│   ├── Footer/
│   ├── PostForm/
│   ├── PostCard/
│   ├── Login/
│   ├── Signup/
│   └── ...
│
├── pages/
│   ├── Home.jsx
│   ├── AllPosts.jsx
│   ├── Post.jsx
│   ├── AddPost.jsx
│   ├── EditPost.jsx
│   └── Account.jsx
│
├── store/
│   └── authSlice.js
│
├── conf/
│   └── conf.js
│
├── App.jsx
└── main.jsx
