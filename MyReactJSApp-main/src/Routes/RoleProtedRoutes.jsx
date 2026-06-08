/* eslint-disable prettier/prettier */
import React from 'react'
import { Navigate } from 'react-router-dom'
import { isLoggedIn, getRole } from '../auth'
// import { isLoggedIn, getRole } from './auth'

const RoleProtectedRoute = ({ children, allowedRoles = [] }) => {
    if (!isLoggedIn()) {
        return <Navigate to="/login" replace />
    }

    const role = getRole()

    if (!allowedRoles.includes(role)) {
        return <Navigate to="/403" replace />
    }

    return children
}

export default RoleProtectedRoute
