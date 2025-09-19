import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Navbar from './Component/Navbar'
import Home from './Component/Home'
import About from './Component/About'
import Team from './Component/Team'
import Contact from './Component/Contact'
import Blog from './Component/Blog'
import BlogDetail from './Component/BlogDetail'
import PracticeAreaDetail from './Component/PracticeAreaDetail'
import DisclaimerPopup from './Component/DisclaimerPopup'
import AuthPage from './admin/AuthPage'
import AdminDashboardPage from './admin/AdminDashboardPage'

function App() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  return (
    <div className="min-h-screen flex flex-col">
      {!isAdminRoute && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/practice-area/:id" element={<PracticeAreaDetail />} />
          <Route path="/admin/login" element={<AuthPage />} />
          <Route path="/admin/dashboard/*" element={<AdminDashboardPage />} />
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
        </Routes>
      </main>
      {!isAdminRoute && <DisclaimerPopup />}
    </div>
  )
}

export default App
