import { Stethoscope, Atom, BookOpen, Shield, Clock, Users } from 'lucide-react';

const Courses = () => {
    const courses = [
        {
            icon: <Stethoscope className="text-white" size={32} />,
            title: 'NEET Preparation',
            targetClass: 'Class 11th & 12th',
            duration: '1-2 Years',
            gradient: 'from-red-500 to-pink-600',
            features: [
                'Complete syllabus coverage',
                'NCERT-based teaching',
                'Regular mock tests',
                'Biology, Physics, Chemistry focus'
            ]
        },
        {
            icon: <Atom className="text-white" size={32} />,
            title: 'JEE (Main & Advanced)',
            targetClass: 'Class 11th & 12th',
            duration: '1-2 Years',
            gradient: 'from-blue-500 to-indigo-600',
            features: [
                'IIT-level problem solving',
                'Physics, Chemistry, Maths',
                'Previous year analysis',
                'Advanced concept building'
            ]
        },
        {
            icon: <BookOpen className="text-white" size={32} />,
            title: 'Foundation Course',
            targetClass: 'Class 8th - 10th',
            duration: '1-3 Years',
            gradient: 'from-green-500 to-teal-600',
            features: [
                'Early preparation advantage',
                'Strong fundamentals',
                'Olympiad preparation',
                'Board exam excellence'
            ]
        },
        {
            icon: <Shield className="text-white" size={32} />,
            title: 'NDA & Defense',
            targetClass: 'Class 12th & 12th Pass',
            duration: '6-12 Months',
            gradient: 'from-orange-500 to-red-600',
            features: [
                'Written exam preparation',
                'SSB interview guidance',
                'Physical fitness tips',
                'Current affairs coverage'
            ]
        }
    ];

    return (
        <section id="courses" className="py-20 bg-gradient-to-br from-gray-50 to-primary-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
                        Our <span className="text-gradient">Courses</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Comprehensive programs designed to help you excel in competitive examinations
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {courses.map((course, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group card-hover"
                        >
                            {/* Header with Icon */}
                            <div className={`bg-gradient-to-r ${course.gradient} p-6 text-white relative overflow-hidden`}>
                                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12"></div>
                                <div className="relative z-10">
                                    <div className="mb-3">{course.icon}</div>
                                    <h3 className="text-xl font-bold mb-1">{course.title}</h3>
                                    <p className="text-sm opacity-90">{course.targetClass}</p>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex items-center gap-2 text-gray-600 mb-4">
                                    <Clock size={16} />
                                    <span className="text-sm font-medium">{course.duration}</span>
                                </div>

                                <ul className="space-y-3">
                                    {course.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                                            <span className="text-success-500 mt-1">✓</span>
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button className="mt-6 w-full py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300">
                                    Learn More
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Info */}
                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div>
                            <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Users className="text-primary-600" size={28} />
                            </div>
                            <h4 className="text-lg font-bold text-gray-900 mb-2">Small Batch Size</h4>
                            <p className="text-gray-600 text-sm">Maximum 25-30 students per batch for personalized attention</p>
                        </div>
                        <div>
                            <div className="w-16 h-16 bg-gradient-to-br from-accent-100 to-accent-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                <BookOpen className="text-accent-600" size={28} />
                            </div>
                            <h4 className="text-lg font-bold text-gray-900 mb-2">Study Material</h4>
                            <p className="text-gray-600 text-sm">Comprehensive notes and practice sheets included</p>
                        </div>
                        <div>
                            <div className="w-16 h-16 bg-gradient-to-br from-success-100 to-success-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Clock className="text-success-600" size={28} />
                            </div>
                            <h4 className="text-lg font-bold text-gray-900 mb-2">Flexible Timings</h4>
                            <p className="text-gray-600 text-sm">Morning and evening batches available</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Courses;
