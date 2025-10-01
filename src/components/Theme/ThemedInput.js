import React from 'react'

export const ThemedInput = ({
  type = "text",
  placeholder,
  value,
  onChange,
  disabled,
  width
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={`px-3 h-[35px] font-poppins border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50 ${
        width ? width : 'w-full'
      }`}
    />
  )
}
