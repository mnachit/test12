import React from 'react'

interface IconProps {
  // Define any props you want to pass to the SVG component
  width?: string
  height?: string
  // Add more props as needed
}

const Close: React.FC<IconProps> = ({ width = '35', height = '34' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 37 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18.6124 16.678L23.8148 11.4756L25.301 12.9617L20.0985 18.1641L25.301 23.3666L23.8148 24.8527L18.6124 19.6503L13.4099 24.8527L11.9238 23.3666L17.1263 18.1641L11.9238 12.9617L13.4099 11.4756L18.6124 16.678Z"
        fill="#2D3748"
      />
    </svg>
  )
}

export default Close
