# 💼 Job Portal App

A modern, full-stack Job Portal built with the **MERN stack** — enabling both job seekers (students) and recruiters to connect seamlessly. With a clean, animated, and responsive UI, this platform allows users to explore opportunities, post jobs, and manage applications with ease.

## 🚀 Live Demo

- **Frontend:** [https://meet-jobportal.netlify.app](https://meet-jobportal.netlify.app)
- **Backend API:** [https://job-portal-main-7ywc.onrender.com](https://job-portal-main-7ywc.onrender.com)

> Note: The backend is hosted on Render's free tier, so it may take up to 50 seconds to respond on the first request after inactivity.

## 🔑 Default Test Accounts

Pre-seeded accounts are available for quick testing on the live demo:

| Role | Email | Password |
|---|---|---|
| Recruiter (admin) | `admin@jobportal.com` | `Admin@123` |
| Student | `student@jobportal.com` | `Student@123` |

These are created via `Server/seed.js`. To (re)seed them on a fresh database, run from your local machine (with `MONGODB_URI` set in `Server/.env`):

```bash
cd Server
node seed.js
```

The script skips any account that already exists, so it's safe to run more than once.

---

## ✨ Features

### ✅ General
- 🔐 **Authentication System** — Secure login & registration using JWT
- 👥 **Role-Based Access** — Separate dashboards for students and recruiters
- 🌐 **Clean, Responsive UI** — Built with Tailwind CSS & shadcn/ui
- 🎯 **Dynamic Routing & State Management** — Smooth navigation across the app

### 🎓 Student Role
- Browse and search job listings
- Apply to jobs with one click
- Track application status in personal dashboard

### 🧑‍💼 Recruiter Role
- Post new job opportunities
- View applicants for each job
- Edit or delete job postings
- Manage all listings from a unified dashboard

---

## 🎨 UI & Animations

The UI is built with **Tailwind CSS** and enhanced with **shadcn/ui** components for consistency and accessibility. Smooth animations and transitions are added using **Framer Motion**, delivering a modern and engaging user experience.

- Responsive layout for mobile, tablet, and desktop
- Animated modals, buttons, and transitions
- Accessible and consistent component design

---

## 🛠️ Tech Stack

### 🧑‍💻 Frontend
- **React.js** – Component-based architecture
- **Vite** – Fast build tool and dev server
- **Tailwind CSS** – Utility-first CSS for clean, responsive UI
- **shadcn/ui** – Beautiful, headless UI components
- **Framer Motion** – Animations and motion effects
- **React Router** – Client-side routing
- **Redux Toolkit** – State management
- **Axios** – API communication

### 🖥️ Backend
- **Node.js** – Server-side JavaScript runtime
- **Express.js** – Web framework for APIs
- **MongoDB (Atlas)** – NoSQL database for storing user/job data
- **Mongoose** – MongoDB object modeling for Node.js
- **JWT (JSON Web Token)** – Authentication and authorization
- **Cloudinary** – Image and file uploads

### ☁️ Deployment
- **Frontend:** Netlify
- **Backend:** Render
- **Database:** MongoDB Atlas

---

## 📁 Project Structure

```
job-portal-main/
├── Client/          # React + Vite + Tailwind frontend
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── utils/
│   └── public/
│       └── _redirects   # Netlify SPA routing fix
├── Server/          # Express backend API
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── middlewares/
│   ├── utils/
│   └── seed.js      # Seeds default test accounts
└── README.md
```

---

## 🔒 Authentication Flow

- Users register/login with their email and password
- JWT tokens are issued and stored securely
- Access is restricted based on user roles (student/recruiter)
- Protected routes for job posting, applications, and dashboards

---

## ⚙️ Getting Started (Local Development)

### 1. Clone the Repository

```bash
git clone https://github.com/nakranimeet18/job-portal-main.git
cd job-portal-main
```

### 2. Setup Backend Environment Variables

Create a `.env` file inside the `Server/` directory with:

```env
MONGODB_URI=your_mongodb_atlas_connection_string
PORT=3000
SECRET_KEY=your_jwt_secret

CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET_KEY=your_cloudinary_api_secret

FRONTEND_URL=http://localhost:5173
```

### 3. Setup Frontend Environment Variables

Create a `.env` file inside the `Client/` directory with:

```env
VITE_BACKEND_URL=http://localhost:3000
```

### 4. Install Dependencies

```bash
# Install backend packages
cd Server
npm install

# Install frontend packages
cd ../Client
npm install
```

### 5. Run the Application

```bash
# Start backend server
cd Server
npm run dev

# In a separate terminal, start frontend dev server
cd Client
npm run dev
```

### Open in browser:
- **Frontend →** http://localhost:5173
- **Backend →** http://localhost:3000

---

## ☁️ Deployment Notes

If you're forking/redeploying this project yourself:

- **MongoDB Atlas → Network Access:** add `0.0.0.0/0` to the IP Access List so Render (or any host with dynamic IPs) can connect. Without this, you'll see `MongooseError: Operation buffering timed out` in the backend logs.
- **Render (backend):** set Root Directory to `Server`, Build Command to `npm install`, Start Command to `node index.js`.
- **Netlify (frontend):** set Base directory to `Client`, Build command to `npm run build`, Publish directory to `Client/dist`. Make sure `Client/public/_redirects` exists (contains `/* /index.html 200`) so client-side routes don't 404 on refresh.
- Update `FRONTEND_URL` (backend env var) and `VITE_BACKEND_URL` (frontend env var) to point to each other's live URLs after both are deployed.

---

## 📜 License

This project is open-source and licensed under the MIT License.

---

## 👨‍💻 Author

Made with 💙 by **Meet Nakrani**
🔗 Connect on [LinkedIn](https://www.linkedin.com/in/meet-nakrani-202092407)

---

## 🙌 Contributions

Feel free to fork the repo, submit issues, or open a pull request. Suggestions and contributions are always welcome!
