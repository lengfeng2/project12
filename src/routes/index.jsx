import { createBrowserRouter, Navigate } from 'react-router-dom'
import MainLayout from '@/components/Layout'
import Login from '@/pages/Login'
import Dashboard from '@/pages/Dashboard'
import VideoManagement from '@/pages/VideoManagement'
import VideoAudit from '@/pages/VideoAudit'
import CategoryManagement from '@/pages/CategoryManagement'
import TagManagement from '@/pages/TagManagement'
import CommentManagement from '@/pages/CommentManagement'
import UserManagement from '@/pages/UserManagement'
import ReportDashboard from '@/pages/ReportDashboard'
import OperationLog from '@/pages/OperationLog'
import SystemSettings from '@/pages/SystemSettings'

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to="/login" replace />
}

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/',
    element: (
      <PrivateRoute>
        <MainLayout />
      </PrivateRoute>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />
      },
      {
        path: 'dashboard',
        element: <Dashboard />
      },
      {
        path: 'videos',
        element: <VideoManagement />
      },
      {
        path: 'audit',
        element: <VideoAudit />
      },
      {
        path: 'categories',
        element: <CategoryManagement />
      },
      {
        path: 'tags',
        element: <TagManagement />
      },
      {
        path: 'comments',
        element: <CommentManagement />
      },
      {
        path: 'users',
        element: <UserManagement />
      },
      {
        path: 'reports',
        element: <ReportDashboard />
      },
      {
        path: 'logs',
        element: <OperationLog />
      },
      {
        path: 'settings',
        element: <SystemSettings />
      }
    ]
  }
])

export default router
