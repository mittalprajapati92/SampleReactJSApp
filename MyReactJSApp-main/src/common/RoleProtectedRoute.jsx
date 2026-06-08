/* eslint-disable prettier/prettier */
import React from 'react'
import { Navigate } from 'react-router-dom'
import { getRole, isLoggedIn } from '../auth'

const RoleProtectedRoute = ({ children, allowedRoles }) => {
    if (!isLoggedIn()) {
        return <Navigate to="/login" replace />
    }

    const role = getRole()

    if (!allowedRoles.includes(role)) {
        return <Navigate to="/203" replace />
    }

    return children
}

export default RoleProtectedRoute