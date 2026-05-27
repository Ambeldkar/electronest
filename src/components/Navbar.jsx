import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, ShoppingCart, User, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState } from "react";

const Navbar = () => {
  const { cartCount } = useCart();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Temporary (baad mein AuthContext se replace karenge)
  const isLoggedIn = false;

  return (
    <header className="sticky top-0 z-50 bg-gray-950/95 backdrop-blur-md text-white shadow-2xl shadow-gray-950/70 border-b border-orange-900">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <Link to={"/"}>
            <div className="flex items-center space-x-3 cursor-pointer">
              <Home className="w-8 h-8 text-orange-400 drop-shadow-lg" />
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-widest uppercase">
                Electro<span className="text-orange-400">Nest</span>
              </h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            
            {/* Login / Signup Buttons */}
            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-200 hover:bg-gray-800 ${
                    location.pathname === "/login"
                      ? "bg-orange-500 text-white"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl font-semibold hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <Link
                to="/account"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl hover:bg-gray-800 transition-all"
              >
                <User className="w-5 h-5" />
                <span>Account</span>
              </Link>
            )}

            {/* Cart Button */}
            <Link
              to={"/cart"}
              className="relative p-3 bg-orange-500/10 rounded-xl hover:bg-orange-500/20 transition duration-200 border border-orange-400/50 shadow-lg cursor-pointer"
            >
              <ShoppingCart className="w-6 h-6 text-orange-400" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full min-w-[24px] h-[20px]">
                  {cartCount}
                </span>
              )}
            </Link>
          </nav>

          {/* Mobile Hamburger Button */}
          <button 
            className="md:hidden p-2 text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-gray-800 bg-gray-950">
            <div className="flex flex-col space-y-4 text-lg">
              {!isLoggedIn ? (
                <>
                  <Link 
                    to="/login" 
                    className="px-4 py-3 hover:bg-gray-800 rounded-xl"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Login
                  </Link>
                  <Link 
                    to="/signup" 
                    className="mx-4 bg-gradient-to-r from-orange-500 to-orange-600 py-3 rounded-xl text-center font-semibold"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Sign Up
                  </Link>
                </>
              ) : (
                <Link 
                  to="/account" 
                  className="px-4 py-3 hover:bg-gray-800 rounded-xl flex items-center gap-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <User className="w-5 h-5" /> Account
                </Link>
              )}

              <Link 
                to="/cart" 
                className="px-4 py-3 hover:bg-gray-800 rounded-xl flex items-center gap-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <ShoppingCart className="w-5 h-5" /> Cart ({cartCount})
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;