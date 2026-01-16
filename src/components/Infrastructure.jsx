import classroomImage from '../assets/images/classroom_students_1768573008029.png';
import libraryImage from '../assets/images/library_study_1768573027601.png';
import computerLabImage from '../assets/images/computer_lab_1768573054506.png';

const Infrastructure = () => {
    const facilities = [
        {
            title: 'Modern Classrooms',
            description: 'Spacious, well-ventilated classrooms with smart boards and comfortable seating',
            image: classroomImage,
            features: ['Smart Boards', 'AC Rooms', 'Ergonomic Furniture']
        },
        {
            title: 'Well-Stocked Library',
            description: 'Extensive collection of reference books, magazines, and study materials',
            image: libraryImage,
            features: ['10,000+ Books', 'Quiet Study Area', 'Digital Resources']
        },
        {
            title: 'Computer Lab',
            description: 'State-of-the-art computer lab for online tests and digital learning',
            image: computerLabImage,
            features: ['50+ Systems', 'High-Speed Internet', 'Latest Software']
        }
    ];

    const additionalFacilities = [
        { icon: '📚', title: 'Study Hall', description: 'Dedicated space for self-study' },
        { icon: '🔬', title: 'Science Labs', description: 'Physics, Chemistry, Biology labs' },
        { icon: '☕', title: 'Cafeteria', description: 'Hygienic food and beverages' },
        { icon: '🚌', title: 'Transport', description: 'Bus facility available' },
        { icon: '🔒', title: 'Security', description: '24/7 CCTV surveillance' },
        { icon: '💡', title: 'Power Backup', description: 'Uninterrupted power supply' }
    ];

    return (
        <section id="infrastructure" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
                        World-Class <span className="text-gradient">Infrastructure</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        State-of-the-art facilities designed to create the perfect learning environment
                    </p>
                </div>

                {/* Main Facilities */}
                <div className="grid lg:grid-cols-3 gap-8 mb-16">
                    {facilities.map((facility, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden card-hover"
                        >
                            {/* Image */}
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={facility.image}
                                    alt={facility.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white">
                                    {facility.title}
                                </h3>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <p className="text-gray-600 mb-4">{facility.description}</p>
                                <div className="flex flex-wrap gap-2">
                                    {facility.features.map((feature, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1 bg-primary-50 text-primary-700 text-sm rounded-full font-medium"
                                        >
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Facilities Grid */}
                <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8 md:p-12">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                        Additional Facilities
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {additionalFacilities.map((facility, index) => (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex items-start gap-4"
                            >
                                <div className="text-4xl">{facility.icon}</div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-1">{facility.title}</h4>
                                    <p className="text-sm text-gray-600">{facility.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Environment Highlight */}
                <div className="mt-16 text-center">
                    <div className="inline-block bg-gradient-to-r from-primary-600 to-accent-600 p-1 rounded-2xl">
                        <div className="bg-white px-8 py-6 rounded-2xl">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                                🌟 Creating the Perfect Study Environment
                            </h3>
                            <p className="text-gray-600">
                                Every detail is designed to help you focus on what matters most - your success
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Infrastructure;
