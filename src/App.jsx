import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'


function RequireAuth({ children }) {
  const auth = localStorage.getItem('unstop_auth')
  const location = useLocation()
  if (!auth) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />
  }
  return children
}


function RedirectIfAuth({ children }) {
  const auth = localStorage.getItem('unstop_auth')
  if (auth) return <Navigate to="/home" replace />
  return children
}


export default function App() {
  return (
    <Routes>
      <Route
        path="/auth/login"
        element={
          <RedirectIfAuth>
            <Login />
          </RedirectIfAuth>
        }
      />
      <Route
        path="/home"
        element={
          <RequireAuth>
            <Home />
          </RequireAuth>
        }
      />
      <Route path="/" element={<Navigate to="/auth/login" replace />} />
      <Route path="*" element={<Navigate to="/auth/login" replace />} />
    </Routes>
  )
}