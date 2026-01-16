import physicsTeacher from '../assets/images/faculty_male_physics_1768573073706.png';
import chemistryTeacher from '../assets/images/faculty_female_chemistry_1768573096811.png';

const Faculty = () => {
    const facultyMembers = [
        {
            name: 'Dr. Rajesh Kumar',
            subject: 'Physics',
            experience: '18 Years',
            qualification: 'Ph.D. in Physics, IIT Delhi',
            image: physicsTeacher,
            specialization: 'JEE Advanced & NEET Physics'
        },
        {
            name: 'Dr. Priya Sharma',
            subject: 'Chemistry',
            experience: '15 Years',
            qualification: 'Ph.D. in Organic Chemistry',
            image: chemistryTeacher,
            specialization: 'NEET & JEE Chemistry'
        },
        {
            name: 'Prof. Amit Verma',
            subject: 'Mathematics',
            experience: '20 Years',
            qualification: 'M.Sc. Mathematics, IIT Roorkee',
            image: null,
            specialization: 'JEE Main & Advanced'
        },
        {
            name: 'Dr. Neha Gupta',
            subject: 'Biology',
            experience: '12 Years',
            qualification: 'MBBS, MD',
            image: null,
            specialization: 'NEET Biology & Zoology'
        }
    ];

    return (
        <section id="faculty" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
                        Our Expert <span className="text-gradient">Faculty</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Learn from the best minds in education with years of experience and proven teaching methodologies
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {facultyMembers.map((faculty, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden card-hover"
                        >
                            {/* Image */}
                            <div className="relative h-64 bg-gradient-to-br from-primary-100 to-accent-100 overflow-hidden">
                                {faculty.image ? (
                                    <img
                                        src={faculty.image}
                                        alt={faculty.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <div className="w-32 h-32 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                                            <span className="text-white text-5xl font-bold">
                                                {faculty.name.charAt(0)}
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {/* Subject Badge */}
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                                    <span className="text-sm font-semibold text-primary-600">{faculty.subject}</span>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{faculty.name}</h3>
                                <p className="text-sm text-primary-600 font-semibold mb-3">{faculty.specialization}</p>

                                <div className="space-y-2 text-sm text-gray-600">
                                    <div className="flex items-start gap-2">
                                        <span className="text-accent-500 mt-1">🎓</span>
                                        <span>{faculty.qualification}</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-success-500 mt-1">⏱️</span>
                                        <span>{faculty.experience} of Teaching Experience</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Info */}
                <div className="mt-16 bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-8 md:p-12 text-white text-center">
                    <h3 className="text-2xl md:text-3xl font-bold mb-4">
                        World-Class Teaching Team
                    </h3>
                    <p className="text-lg text-primary-100 max-w-3xl mx-auto mb-6">
                        Our faculty members are not just teachers, they are mentors who guide you through every step
                        of your preparation journey with personalized attention and care.
                    </p>
                    <div className="grid md:grid-cols-3 gap-6 mt-8">
                        <div>
                            <div className="text-3xl font-bold mb-2">65+</div>
                            <div className="text-primary-100">Years Combined Experience</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold mb-2">100%</div>
                            <div className="text-primary-100">Subject Matter Experts</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold mb-2">24/7</div>
                            <div className="text-primary-100">Doubt Support Available</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Faculty;
