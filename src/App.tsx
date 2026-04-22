import { useEffect } from 'react'
import { Routes, Route, Navigate, Outlet } from 'react-router-dom'
import { PrivateRoute } from './components/PrivateRoute'
import { BottomNav } from './components/BottomNav'
import { Login } from './screens/Login'
import { HospitalSelect } from './screens/HospitalSelect'
import { HospitalDetail } from './screens/HospitalDetail'
import { Dashboard } from './screens/Dashboard'
import { DrugCatalog } from './screens/DrugCatalog'
import { DrugProfile } from './screens/DrugProfile'
import { Search } from './screens/Search'
import { AdminHome } from './screens/Admin/AdminHome'
import { DrugAdmin } from './screens/Admin/DrugAdmin'
import { HospitalAdmin } from './screens/Admin/HospitalAdmin'
import { DepartmentAdmin } from './screens/Admin/DepartmentAdmin'

function AppLayout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ flex: 1, overflow: 'hidden', minHeight: 0 }}>
        <Outlet />
      </div>
      <BottomNav />
    </div>
  )
}

function App() {
  useEffect(() => {
    const saved = localStorage.getItem('mg-theme')
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark')
    }
  }, [])

  return (
    <div style={{ height: '100%' }}>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route element={<PrivateRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/hospitals" element={<HospitalSelect />} />
            <Route path="/hospitals/:hospitalId" element={<HospitalDetail />} />
            <Route path="/catalog" element={<DrugCatalog />} />
            <Route path="/drugs/:drugId" element={<DrugProfile />} />
            <Route path="/search" element={<Search />} />
          </Route>
        </Route>

        <Route element={<PrivateRoute requireAdmin />}>
          <Route element={<AppLayout />}>
            <Route path="/admin" element={<AdminHome />} />
            <Route path="/admin/drugs" element={<DrugAdmin />} />
            <Route path="/admin/hospitals" element={<HospitalAdmin />} />
            <Route path="/admin/departments" element={<DepartmentAdmin />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
