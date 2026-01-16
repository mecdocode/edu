import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
    const contactInfo = [
        {
            icon: <MapPin className="text-primary-600" size={28} />,
            title: 'Address',
            details: ['Excellence Academy', '123 Rajpur Road, Near Clock Tower', 'Dehradun, Uttarakhand - 248001']
        },
        {
            icon: <Phone className="text-accent-600" size={28} />,
            title: 'Phone',
            details: ['+91 98765 43210', '+91 98765 43211', 'Toll Free: 1800-123-4567']
        },
        {
            icon: <Mail className="text-success-600" size={28} />,
            title: 'Email',
            details: ['info@excellenceacademy.com', 'admissions@excellenceacademy.com', 'support@excellenceacademy.com']
        },
        {
            icon: <Clock className="text-primary-600" size={28} />,
            title: 'Office Hours',
            details: ['Monday - Saturday: 9:00 AM - 7:00 PM', 'Sunday: 10:00 AM - 5:00 PM', 'Closed on Public Holidays']
        }
    ];

    return (
        <section id="contact" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
                        Get In <span className="text-gradient">Touch</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Have questions? We're here to help. Reach out to us and we'll get back to you as soon as possible.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-8">Contact Information</h3>
                        <div className="space-y-6">
                            {contactInfo.map((info, index) => (
                                <div
                                    key={index}
                                    className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="mt-1">{info.icon}</div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 mb-2">{info.title}</h4>
                                            {info.details.map((detail, idx) => (
                                                <p key={idx} className="text-gray-600 text-sm leading-relaxed">
                                                    {detail}
                                                </p>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Social Links */}
                        <div className="mt-8 bg-gradient-to-r from-primary-600 to-accent-600 p-6 rounded-xl text-white">
                            <h4 className="font-bold mb-4">Follow Us On Social Media</h4>
                            <div className="flex gap-4">
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition"
                                    aria-label="Facebook"
                                >
                                    <span className="text-xl">📘</span>
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition"
                                    aria-label="Instagram"
                                >
                                    <span className="text-xl">📷</span>
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition"
                                    aria-label="YouTube"
                                >
                                    <span className="text-xl">▶️</span>
                                </a>
                                <a
                                    href="#"
                                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition"
                                    aria-label="Twitter"
                                >
                                    <span className="text-xl">🐦</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Map */}
                    <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-8">Find Us On Map</h3>
                        <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg h-[500px] relative">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3443.9891234567!2d78.0322!3d30.3165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDE4JzU5LjQiTiA3OMKwMDEnNTUuOSJF!5e0!3m2!1sen!2sin!4v1234567890"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Excellence Academy Location"
                            ></iframe>
                        </div>

                        {/* Quick Contact CTA */}
                        <div className="mt-6 bg-gradient-to-br from-primary-50 to-accent-50 p-6 rounded-xl border-2 border-primary-200">
                            <h4 className="font-bold text-gray-900 mb-2">Visit Our Campus</h4>
                            <p className="text-gray-600 text-sm mb-4">
                                Schedule a campus tour and meet our faculty. See our facilities firsthand!
                            </p>
                            <a
                                href="tel:+919876543210"
                                className="inline-block px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                            >
                                Call to Schedule Visit
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
