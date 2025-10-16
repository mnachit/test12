import React from 'react'

interface IconProps {
  // Define any props you want to pass to the SVG component
  width?: string
  height?: string
  // Add more props as needed
}

const Calendar: React.FC<IconProps> = ({ width = '22', height = '24' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 22 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.92773 8.61219H19.9951M1.92773 8.61219V18.5495C1.92773 19.8143 1.92773 20.4464 2.17389 20.9295C2.39041 21.3545 2.73566 21.7003 3.16061 21.9168C3.64324 22.1628 4.27536 22.1628 5.53773 22.1628H16.3852C17.6475 22.1628 18.2787 22.1628 18.7614 21.9168C19.1863 21.7003 19.5327 21.3545 19.7492 20.9295C19.9951 20.4469 19.9951 19.8157 19.9951 18.5533V8.61219M1.92773 8.61219V7.70904C1.92773 6.44421 1.92773 5.81132 2.17389 5.32821C2.39041 4.90326 2.73566 4.55802 3.16061 4.34149C3.64371 4.09534 4.2766 4.09534 5.54144 4.09534H6.44459M19.9951 8.61219V7.70533C19.9951 6.44297 19.9951 5.81084 19.7492 5.32821C19.5327 4.90326 19.1863 4.55802 18.7614 4.34149C18.2783 4.09534 17.6467 4.09534 16.3819 4.09534H15.4783M15.4783 1.83691V4.09534M15.4783 4.09534H6.44459M6.44459 1.83691V4.09534"
        stroke="#363636"
        strokeWidth="2.25843"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default Calendar
