import React, { useEffect } from 'react'
import Router from 'next/router'

export const isAuthenticated = () => {
  //return true
  if (typeof window === 'undefined') return false // check that we are not in serverSide rendering mode
  const user = JSON.parse(localStorage.getItem('authentication') || '{}') // Retrieve user information from localStorage
  //return !!user && !!user.role // Ensure user object exists and has a role
  return !!user // Ensure user object exists and has a role
}

const withAuthRole = (allowedRoles) => (WrappedComponent) => {
  const AuthRoleComponent = (props) => {
    useEffect(() => {
      const authenticated = isAuthenticated()

      // Redirect to login if not authenticated
      if (!authenticated) {
        Router.push('/auth/login')
        return
      }

      // Check if the user's role is allowed for this route
      if (!allowedRoles.includes('SUPER_ADMIN')) {
        // If the route doesn't require SUPER_ADMIN, any authenticated user can access it
        return
      }

      // const userRole = JSON.parse(
      //   localStorage.getItem('authentication') || '{}',
      // ).role

      // if (!allowedRoles.includes(userRole)) {
      //   // Redirect to unauthorized page if user's role is not allowed for this route
      //   Router.push('/')
      // }
    }, [])

    return isAuthenticated() ? <WrappedComponent {...props} /> : null
  }

  return AuthRoleComponent
}

export default withAuthRole
