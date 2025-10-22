import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './component/App.jsx'
import Student from './ex-table/Student'
import Profile from './profile-card/Profile.jsx'
import Login from './login/Login.jsx'


createRoot(document.getElementById('root')).render(
 <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/app" element={<App />} />
        <Route path="/students" element={<Student />} />
      </Routes>
    </Router>
  </StrictMode>
)
