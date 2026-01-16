import { Target, Users, BookOpen, Trophy } from 'lucide-react';

const About = () => {
    const highlights = [
        {
            icon: <Target className="text-primary-600" size={32} />,
            title: '15+ Years',
            description: 'Of Excellence in Education'
        },
        {
            icon: <Users className="text-accent-600" size={32} />,
            title: '5000+ Students',
            description: 'Successfully Trained'
        },
        {
            icon: <BookOpen className="text-success-600" size={32} />,
            title: 'Expert Faculty',
            description: '20+ Years Combined Experience'
        },
        {
            icon: <Trophy className="text-primary-600" size={32} />,
            title: 'Top Results',
            description: 'Consistent AIR Holders'
        }
    ];

    return (
        <section id="about" className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
                        About <span className="text-gradient">Excellence Academy</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Empowering students to achieve their dreams through quality education and personalized mentorship
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
                    {/* Left Content */}
                    <div className="space-y-6">
                        <h3 className="text-2xl md:text-3xl font-display font-bold text-gray-900">
                            Building Future Leaders Since 2011
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            Excellence Academy has been at the forefront of competitive exam preparation in Dehradun.
                            Our institute is dedicated to providing comprehensive coaching for NEET, JEE, and foundation
                            courses with a focus on conceptual clarity and problem-solving skills.
                        </p>
                        <p className="text-gray-600 leading-relaxed">
                            We believe in nurturing talent through personalized attention, regular assessments, and
                            continuous mentorship. Our state-of-the-art infrastructure and experienced faculty create
                            an environment conducive to learning and growth.
                        </p>
                        <div className="bg-gradient-to-r from-primary-50 to-accent-50 p-6 rounded-xl border-l-4 border-primary-600">
                            <p className="text-gray-800 font-medium italic">
                                "Our mission is to transform aspirations into achievements through dedication,
                                innovation, and excellence in education."
                            </p>
                        </div>
                    </div>

                    {/* Right Highlights Grid */}
                    <div className="grid grid-cols-2 gap-6">
                        {highlights.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 card-hover border border-gray-100"
                            >
                                <div className="mb-4">{item.icon}</div>
                                <h4 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h4>
                                <p className="text-sm text-gray-600">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Philosophy Section */}
                <div className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl p-8 md:p-12 text-white">
                    <div className="text-center mb-8">
                        <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                            Our Teaching Philosophy
                        </h3>
                        <p className="text-primary-100 max-w-2xl mx-auto">
                            We combine traditional teaching methods with modern technology to create an engaging learning experience
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">🎯</span>
                            </div>
                            <h4 className="font-semibold mb-2">Conceptual Clarity</h4>
                            <p className="text-sm text-primary-100">Deep understanding over rote learning</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">📊</span>
                            </div>
                            <h4 className="font-semibold mb-2">Regular Assessment</h4>
                            <p className="text-sm text-primary-100">Continuous evaluation and feedback</p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <span className="text-3xl">🤝</span>
                            </div>
                            <h4 className="font-semibold mb-2">Personal Mentorship</h4>
                            <p className="text-sm text-primary-100">Individual attention to every student</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
