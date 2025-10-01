import React from 'react'

export const ThemedText = ({
  children,
  variant = "p",
  color = "text-black",
  weight = "font-normal",
  align = "text-left",
  font = "poppins", // default to body text
  className = ""
}) => {
  const Component = variant

  // map font prop to Tailwind classes
  const fontClass =
    font === "inter" ? "font-inter" :
    font === "poppins" ? "font-poppins" :
    ""

  return (
    <Component
      className={`${color} ${weight} ${align} ${fontClass} ${className}`}
    >
      {children}
    </Component>
  )
}
