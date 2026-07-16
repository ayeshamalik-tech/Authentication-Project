Intern Authentication App — Signup & Login

A basic full-stack authentication demo built with ASP.NET Core 10 Web API (backend) and React.js (frontend). Users can sign up and log in. Data is stored in memory only — no database is used.

1. Required Software
.NET SDK 10 -> for backend
Node.js and npm -> for frontend
Postman -> fro testing API endpoints
A code editor (Visual studio code)
   
2. How to Run the Backend
cd InternAuthenticationApi
dotnet restore
dotnet run

3. How to Run the Frontend

cd intern-authentication-ui
npm install
npm run dev

4. Backend API URL
http://localhost:5057

5. Frontend URL
http://localhost:5173/

6. Signup Endpoint
POST /api/auth/signup

7. Login Endpoint
POST /api/auth/login
   

8. Known Limitations
No database is being used. Users are stored only in memory.
Users are removed when the backend restarts.
Passwords are stored as plain text only for this beginner exercise.
This implementation must not be used in a real production application.
   
   
   
   # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
