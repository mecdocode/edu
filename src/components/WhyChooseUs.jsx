import { GraduationCap, Users, ClipboardCheck, MessageCircle, BookOpen, Award } from 'lucide-react';

const WhyChooseUs = () => {
    const reasons = [
        {
            icon: <GraduationCap className="text-primary-600" size={40} />,
            title: 'Experienced Faculty',
            description: 'Learn from IITians and medical professionals with 15+ years of teaching experience'
        },
        {
            icon: <Users className="text-accent-600" size={40} />,
            title: 'Small Batch Sizes',
            description: 'Limited students per batch ensuring individual attention and personalized guidance'
        },
        {
            icon: <ClipboardCheck className="text-success-600" size={40} />,
            title: 'Regular Tests',
            description: 'Weekly tests, monthly assessments, and full-length mock exams for continuous evaluation'
        },
        {
            icon: <MessageCircle className="text-primary-600" size={40} />,
            title: 'Doubt Clearing Sessions',
            description: 'Dedicated doubt-solving classes and one-on-one mentorship sessions'
        },
        {
            icon: <BookOpen className="text-accent-600" size={40} />,
            title: 'Comprehensive Study Material',
            description: 'Well-researched notes, practice sheets, and previous year question banks'
        },
        {
            icon: <Award className="text-success-600" size={40} />,
            title: 'Proven Track Record',
            description: 'Consistent results with students securing top ranks in NEET and JEE'
        }
    ];

    return (
        <section id="why-choose-us" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
                        Why Choose <span className="text-gradient">Excellence Academy</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Discover what makes us the preferred choice for thousands of aspiring students
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {reasons.map((reason, index) => (
                        <div
                            key={index}
                            className="group bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 card-hover"
                        >
                            <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                                {reason.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                {reason.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {reason.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Call to Action */}
                <div className="mt-16 text-center">
                    <div className="inline-block bg-gradient-to-r from-primary-600 to-accent-600 p-1 rounded-2xl">
                        <div className="bg-white px-8 py-6 rounded-2xl">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">
                                Ready to Start Your Journey?
                            </h3>
                            <p className="text-gray-600 mb-6">
                                Join thousands of successful students who achieved their dreams with us
                            </p>
                            <a
                                href="#contact"
                                className="inline-block px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                            >
                                Enroll Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
