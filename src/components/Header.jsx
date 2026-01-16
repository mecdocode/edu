import { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Courses', href: '#courses' },
        { name: 'Faculty', href: '#faculty' },
        { name: 'Results', href: '#results' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-lg">
            {/* Top Bar */}
            <div className="bg-gradient-to-r from-primary-600 to-accent-600 text-white py-2">
                <div className="container mx-auto px-4">
                    <div className="flex flex-wrap justify-between items-center text-xs md:text-sm">
                        <div className="flex items-center gap-4">
                            <a href="tel:+919876543210" className="flex items-center gap-1 hover:text-primary-100 transition">
                                <Phone size={14} />
                                <span className="hidden sm:inline">+91 98765 43210</span>
                            </a>
                            <a href="mailto:info@excellenceacademy.com" className="flex items-center gap-1 hover:text-primary-100 transition">
                                <Mail size={14} />
                                <span className="hidden md:inline">info@excellenceacademy.com</span>
                            </a>
                        </div>
                        <div className="flex items-center gap-1">
                            <MapPin size={14} />
                            <span>Dehradun, Uttarakhand</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Navigation */}
            <nav className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">EA</span>
                        </div>
                        <div>
                            <h1 className="text-xl md:text-2xl font-display font-bold text-gray-800">
                                Excellence Academy
                            </h1>
                            <p className="text-xs text-primary-600 font-medium">
                                <span className="animate-pulse">●</span> Admissions Open 2026
                            </p>
                        </div>
                    </div>

                    {/* Desktop Navigation */}
                    <ul className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    className="text-gray-700 hover:text-primary-600 font-medium transition-colors relative group"
                                >
                                    {link.name}
                                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 group-hover:w-full transition-all duration-300"></span>
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="lg:hidden p-2 text-gray-700 hover:text-primary-600 transition"
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="lg:hidden mt-4 pb-4 animate-slide-down">
                        <ul className="flex flex-col gap-3">
                            {navLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="block py-2 px-4 text-gray-700 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </nav>
        </header>
    );
};

export default Header;
