import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import BulletinListPage from './pages/BulletinListPage.jsx'
import BulletinDetailPage from './pages/BulletinDetailPage.jsx'
import BulletinFormPage from './pages/BulletinFormPage.jsx'

function AppRoutes() {
  const location = useLocation()
  return (
    <Routes>
      <Route path="/" element={<BulletinListPage />} />
      <Route path="/bulletins" element={<BulletinListPage />} />
      <Route path="/bulletins/new" element={<BulletinFormPage key={location.key} />} />
      <Route path="/bulletins/:id" element={<BulletinDetailPage key={location.key} />} />
      <Route path="/bulletins/:id/edit" element={<BulletinFormPage key={location.key} />} />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand navbar-dark bg-dark mb-4">
        <div className="container">
          <Link className="navbar-brand" to="/bulletins">
            Bulletin Board
          </Link>
          <div className="d-flex">
            <Link className="btn btn-outline-light" to="/bulletins/new">
              New Bulletin
            </Link>
          </div>
        </div>
      </nav>
      <div className="container pb-5">
        <AppRoutes />
      </div>
    </BrowserRouter>
  )
}

export default App
