import React from 'react'

export const ThemedButton = ({
  title,
  onClick,
  disabled,
  width,
  loading = false // new prop
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={`px-4 py-2 bg-blue-500 text-white text-[12px] font-poppins rounded hover:bg-blue-600 transition ease-in-out disabled:opacity-50 flex items-center justify-center gap-2 ${
        width ? width : 'w-full'
      }`}
    >
      {loading ? (
        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      ) : (
        title
      )}
    </button>
  )
}
