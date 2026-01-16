import heroImage from '../assets/images/institute_building_1768572979490.png';
import { GraduationCap, Award, Users } from 'lucide-react';

const Hero = () => {
    return (
        <section id="home" className="relative min-h-screen flex items-center pt-32 pb-16 overflow-hidden">
            {/* Background with Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-50"></div>

            {/* Animated Background Elements */}
            <div className="absolute top-20 right-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
            <div className="absolute bottom-20 left-10 w-72 h-72 bg-accent-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="animate-slide-up">
                        <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-primary-100 to-accent-100 rounded-full">
                            <span className="text-primary-700 font-semibold text-sm">🎓 India's Leading Coaching Institute</span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gray-900 leading-tight mb-6">
                            Best Coaching Institute for{' '}
                            <span className="text-gradient">NEET & JEE</span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                            Proven results, experienced faculty, focused batches. Transform your dreams into reality with personalized attention and expert guidance.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-8">
                            <div className="text-center p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition card-hover">
                                <div className="flex justify-center mb-2">
                                    <Award className="text-primary-600" size={32} />
                                </div>
                                <div className="text-2xl font-bold text-gray-900">15+</div>
                                <div className="text-sm text-gray-600">Years</div>
                            </div>
                            <div className="text-center p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition card-hover">
                                <div className="flex justify-center mb-2">
                                    <Users className="text-accent-600" size={32} />
                                </div>
                                <div className="text-2xl font-bold text-gray-900">5000+</div>
                                <div className="text-sm text-gray-600">Students</div>
                            </div>
                            <div className="text-center p-4 bg-white rounded-xl shadow-lg hover:shadow-xl transition card-hover">
                                <div className="flex justify-center mb-2">
                                    <GraduationCap className="text-success-600" size={32} />
                                </div>
                                <div className="text-2xl font-bold text-gray-900">98%</div>
                                <div className="text-sm text-gray-600">Success</div>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4">
                            <a
                                href="#courses"
                                className="px-8 py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                            >
                                Explore Courses
                            </a>
                            <a
                                href="#contact"
                                className="px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 border-2 border-primary-600"
                            >
                                Contact Us
                            </a>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="relative animate-scale-in">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src={heroImage}
                                alt="Excellence Academy Institute Building"
                                className="w-full h-auto object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary-900/30 to-transparent"></div>
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-2xl animate-float">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-success-400 to-success-600 rounded-full flex items-center justify-center">
                                    <Award className="text-white" size={24} />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-gray-900">Top Rated</div>
                                    <div className="text-sm text-gray-600">Institute 2026</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
