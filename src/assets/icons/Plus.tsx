import React from 'react'

interface IconProps {
  // Define any props you want to pass to the SVG component
  width?: string
  height?: string
  // Add more props as needed
}

const Profile: React.FC<IconProps> = ({ width = '23', height = '23' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 28 27"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M13.1507 21.2585V4.83814H15.9372V21.2585H13.1507ZM6.33382 14.4415V11.6551H22.7541V14.4415H6.33382Z"
        fill="white"
      />
    </svg>
  )
}

export default Profile
