import React, { useState } from "react"
import { FaUserCircle, FaShoppingCart, FaQuestionCircle } from "react-icons/fa"
import { FiChevronDown, FiChevronUp } from "react-icons/fi"
import { Link } from "react-router-dom"
import { useSelector } from 'react-redux'
import { ThemedText } from "../Theme/ThemeText"
import { ThemedButton } from "../Theme/ThemedButton"
import { ThemedInput } from "../Theme/ThemedInput"

const MainNavigationBar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState(null) // track which menu is open

  // Get total cart items from Redux store
  const cartItems = useSelector(state => state.cart.items)
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0)

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu)
  }

  return (
    <nav className="bg-white shadow-sm fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <div className="flex-shrink-0">
                <Link to="/">
                <ThemedText variant="h1" font="inter" weight="font-bold" color="text-blue-600" className="text-2xl">
                    Logo
                </ThemedText>
                </Link>
            </div>

                {/* Search Bar */}
            <div className="hidden md:flex space-x-2 items-center">
                <ThemedInput
                    type="text"
                    placeholder="Search..."
                    width="w-[200px] md:w-[400px]"
                    borderRadius="rounded-md"
                />
                <ThemedButton
                    title={'Search'}
                    width="w-[100px]"
                    className="bg-blue-500 hover:bg-blue-500 text-white py-3 rounded-lg font-medium transition-colors"
                    
                />
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
                {/* Profile Dropdown */}
                <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600">
                    <FaUserCircle size={20} />
                    <ThemedText variant="span" font="poppins">Profile</ThemedText>
                </button>
                <div className="absolute left-0 mt-2 w-40 bg-white shadow-lg rounded-md opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transform -translate-y-2 transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">
                    <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">
                    <ThemedText variant="span">My Profile</ThemedText>
                    </Link>
                    <Link to="/settings" className="block px-4 py-2 hover:bg-gray-100">
                    <ThemedText variant="span">Settings</ThemedText>
                    </Link>
                    <div className="px-4 py-2 hover:bg-gray-100">
                    <ThemedButton title="Logout" width="w-full" />
                    </div>
                </div>
                </div>

                {/* Cart with Badge */}
                <Link
                to="/cart"
                className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 relative"
                >
                <div className="relative">
                    <FaShoppingCart size={20} />
                    {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                        {totalItems > 99 ? '99+' : totalItems}
                    </span>
                    )}
                </div>
                <ThemedText variant="span" font="poppins">Cart</ThemedText>
                </Link>

                {/* Help Dropdown */}
                <div className="relative group">
                <button className="flex items-center space-x-1 text-gray-700 hover:text-blue-600">
                    <FaQuestionCircle size={20} />
                    <ThemedText variant="span" font="poppins">Help</ThemedText>
                </button>
                <div className="absolute left-0 mt-2 w-40 bg-white shadow-lg rounded-md opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transform -translate-y-2 transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">
                    <Link to="/support" className="block px-4 py-2 hover:bg-gray-100">
                    <ThemedText variant="span">Support</ThemedText>
                    </Link>
                    <Link to="/faq" className="block px-4 py-2 hover:bg-gray-100">
                    <ThemedText variant="span">FAQ</ThemedText>
                    </Link>
                </div>
                </div>
            </div>

            {/* Mobile Hamburger */}
            <div className="md:hidden">
                <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-700 hover:text-blue-600 focus:outline-none"
                >
                <svg
                    className="h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    {isMobileMenuOpen ? (
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                    />
                    ) : (
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M4 12h16M4 18h16"
                    />
                    )}
                </svg>
                </button>
            </div>
            </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
            <div className="md:hidden px-4 pb-4 space-y-2">
                <div className="border-t border-gray-200 pt-2">
                {/* Profile Dropdown */}
                <div>
                    <button
                    onClick={() => toggleDropdown("profile")}
                    className="flex items-center justify-between w-full text-gray-700 font-medium py-2"
                    >
                    <span className="flex items-center space-x-2">
                        <FaUserCircle size={18} />
                        <ThemedText variant="span">Profile</ThemedText>
                    </span>
                    {openDropdown === "profile" ? <FiChevronUp /> : <FiChevronDown />}
                    </button>

                    <div
                    className={`ml-6 overflow-hidden transition-all duration-300 ease-in-out ${
                        openDropdown === "profile" ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                    }`}
                    >
                    <Link
                        to="/profile"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block py-1 hover:text-blue-600"
                    >
                        <ThemedText variant="span">My Profile</ThemedText>
                    </Link>
                    <Link
                        to="/settings"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block py-1 hover:text-blue-600"
                    >
                        <ThemedText variant="span">Settings</ThemedText>
                    </Link>
                    <ThemedButton title="Logout" width="w-full" />
                    </div>
                </div>

                {/* Cart with Badge - Mobile */}
                <Link
                    to="/cart"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center space-x-2 py-2 text-gray-700 hover:text-blue-600"
                >
                    <div className="relative">
                        <FaShoppingCart size={18} />
                        {totalItems > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[8px] rounded-full h-2 w-2 flex items-center justify-center font-bold">
                            {totalItems > 9 ? '9+' : totalItems}
                            </span>
                        )}
                    </div>
                    <ThemedText variant="span">Cart</ThemedText>
                </Link>

                {/* Help Dropdown */}
                <div>
                    <button
                    onClick={() => toggleDropdown("help")}
                    className="flex items-center justify-between w-full text-gray-700 font-medium py-2"
                    >
                    <span className="flex items-center space-x-2">
                        <FaQuestionCircle size={18} />
                        <ThemedText variant="span">Help</ThemedText>
                    </span>
                    {openDropdown === "help" ? <FiChevronUp /> : <FiChevronDown />}
                    </button>

                    <div
                    className={`ml-6 overflow-hidden transition-all duration-300 ease-in-out ${
                        openDropdown === "help" ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                    }`}
                    >
                    <Link
                        to="/support"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block py-1 hover:text-blue-600"
                    >
                        <ThemedText variant="span">Support</ThemedText>
                    </Link>
                    <Link
                        to="/faq"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block py-1 hover:text-blue-600"
                    >
                        <ThemedText variant="span">FAQ</ThemedText>
                    </Link>
                    </div>
                </div>
                </div>
            </div>
        )}
    </nav>
  )
}

export default MainNavigationBar