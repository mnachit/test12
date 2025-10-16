import React from 'react'

interface IconProps {
  // Define any props you want to pass to the SVG component
  width?: string
  height?: string
  color?: string
  // Add more props as needed
}

const Sort: React.FC<IconProps> = ({ width = '9', height = '12' }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 9 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4.30128 11.4953C4.1962 11.6154 4.00938 11.6154 3.9043 11.4953L0.382762 7.47071C0.233543 7.30017 0.354651 7.03328 0.581255 7.03328L7.62432 7.03328C7.85093 7.03328 7.97203 7.30017 7.82281 7.47071L4.30128 11.4953Z"
        fill="#CDCDCD"
      />
      <path
        d="M3.90429 0.226847C4.00937 0.106754 4.19619 0.106755 4.30127 0.226847L7.82281 4.25146C7.97202 4.42199 7.85092 4.68889 7.62431 4.68889L0.581245 4.68889C0.354642 4.68889 0.233533 4.42199 0.382753 4.25146L3.90429 0.226847Z"
        fill="#CDCDCD"
      />
    </svg>
  )
}

export default Sort
