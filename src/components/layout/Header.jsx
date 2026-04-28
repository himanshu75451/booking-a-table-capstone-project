import { useState } from "react";
import logo from "@/assets/images/logo.svg";
import { NavLink } from "react-router";

const menuItems = [
    { label: "About", href: "/maintenance" },
    { label: "Menu", href: "/maintenance" },
    { label: "Reservations", href: "/booking-form" },
    {
        label: (
            <img src={logo} alt="Little Lemon Logo" className="h-10 lg:h-12" />
        ),
        href: "/",
        isLogo: true,
    },
    { label: "Gallery", href: "/maintenance" },
    { label: "Order Online", href: "/maintenance" },
    { label: "Contact", href: "/maintenance" },
];

export const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 bg-neutral-50 border-b-2 border-neutral-900/20 py-4">
            {/* Mobile Top Bar */}
            <div className="flex justify-between items-center px-5 py-3 lg:hidden">
                <NavLink to="/" viewTransition>
                    <img src={logo} alt="Little Lemon Logo" className="h-10" />
                </NavLink>
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="p-2 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-md bg-neutral-200 hover:bg-neutral-300 transition-colors"
                    aria-label="Toggle menu"
                >
                    <svg
                        className="w-6 h-6 text-neutral-900"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {isMenuOpen ? (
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

            {/* Navigation Menu */}
            <nav
                onClick={() => setIsMenuOpen(false)}
                className={`w-full max-w-content mx-auto lg:block ${isMenuOpen ? "block" : "hidden"}`}
            >
                <ul className="flex flex-col lg:flex-row lg:items-center">
                    {menuItems.map((item, index) => (
                        <li
                            className={`flex justify-center items-center w-full border-b lg:border-b-0 lg:border-r-2 lg:last:border-r-0 border-neutral-900/20 ${item.isLogo ? "hidden lg:flex" : ""}`}
                            key={index}
                        >
                            <NavLink
                                className={`w-full text-center hover:bg-neutral-200 transition-colors font-medium lg:font-normal flex justify-center items-center ${item.isLogo ? "px-10 py-2" : "px-5 py-4 lg:py-5"}`}
                                to={item.href}
                                viewTransition
                            >
                                {item.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
};
