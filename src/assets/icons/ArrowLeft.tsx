import React from 'react'

interface IconProps {
  // Define any props you want to pass to the SVG component
  width?: string
  height?: string
  // Add more props as needed
}

const ArrowLeft: React.FC<IconProps> = ({ width = '35', height = '35' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 53 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="1.06714"
        y="51.2014"
        width="50.61"
        height="50.61"
        transform="rotate(-90 1.06714 51.2014)"
        stroke="#4A5568"
        strokeWidth="0.755373"
      />
      <path
        d="M29.7222 34.7363L20.8823 25.8965L29.7222 17.0566"
        stroke="#4A5568"
        strokeWidth="2.75172"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default ArrowLeft
