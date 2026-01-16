import { MapPin, Phone, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const courseLinks = [
        'NEET Preparation',
        'JEE Main & Advanced',
        'Foundation Course',
        'NDA & Defense'
    ];

    const quickLinks = [
        { name: 'About Us', href: '#about' },
        { name: 'Courses', href: '#courses' },
        { name: 'Faculty', href: '#faculty' },
        { name: 'Results', href: '#results' },
        { name: 'Admission', href: '#admission' },
        { name: 'Contact', href: '#contact' }
    ];

    return (
        <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white pt-16 pb-8 relative">
            {/* Scroll to Top Button */}
            <button
                onClick={scrollToTop}
                className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-primary-600 to-accent-600 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
                aria-label="Scroll to top"
            >
                <ArrowUp size={24} />
            </button>

            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* About Section */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">EA</span>
                            </div>
                            <h3 className="text-xl font-display font-bold">Excellence Academy</h3>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed mb-4">
                            Empowering students to achieve their dreams through quality education and personalized mentorship since 2011.
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition">
                                <span className="text-sm">📘</span>
                            </a>
                            <a href="#" className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition">
                                <span className="text-sm">📷</span>
                            </a>
                            <a href="#" className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition">
                                <span className="text-sm">▶️</span>
                            </a>
                            <a href="#" className="w-8 h-8 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition">
                                <span className="text-sm">🐦</span>
                            </a>
                        </div>
                    </div>

                    {/* Courses */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Our Courses</h4>
                        <ul className="space-y-2">
                            {courseLinks.map((course, index) => (
                                <li key={index}>
                                    <a href="#courses" className="text-gray-300 hover:text-primary-400 transition text-sm">
                                        {course}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {quickLinks.map((link, index) => (
                                <li key={index}>
                                    <a href={link.href} className="text-gray-300 hover:text-primary-400 transition text-sm">
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-bold mb-4">Contact Us</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2 text-sm text-gray-300">
                                <MapPin size={16} className="mt-1 flex-shrink-0" />
                                <span>123 Rajpur Road, Near Clock Tower, Dehradun, Uttarakhand - 248001</span>
                            </li>
                            <li className="flex items-center gap-2 text-sm text-gray-300">
                                <Phone size={16} className="flex-shrink-0" />
                                <a href="tel:+919876543210" className="hover:text-primary-400 transition">
                                    +91 98765 43210
                                </a>
                            </li>
                            <li className="flex items-center gap-2 text-sm text-gray-300">
                                <Mail size={16} className="flex-shrink-0" />
                                <a href="mailto:info@excellenceacademy.com" className="hover:text-primary-400 transition">
                                    info@excellenceacademy.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-700 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-400 text-sm text-center md:text-left">
                            © 2026 Excellence Academy. All rights reserved.
                        </p>
                        <div className="flex gap-6 text-sm text-gray-400">
                            <a href="#" className="hover:text-primary-400 transition">Privacy Policy</a>
                            <a href="#" className="hover:text-primary-400 transition">Terms of Service</a>
                            <a href="#" className="hover:text-primary-400 transition">Sitemap</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
