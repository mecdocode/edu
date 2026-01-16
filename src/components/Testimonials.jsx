import { Quote, Star } from 'lucide-react';

const Testimonials = () => {
    const testimonials = [
        {
            name: 'Rohit Malhotra',
            role: 'NEET 2025, AIR 234',
            content: 'Excellence Academy transformed my preparation journey. The faculty is incredibly supportive and the study material is top-notch.',
            rating: 5
        },
        {
            name: 'Anjali Singh',
            role: 'JEE Advanced 2025, AIR 445',
            content: 'The personalized attention and regular doubt-clearing sessions helped me understand complex concepts easily. Highly recommended!',
            rating: 5
        },
        {
            name: 'Mrs. Sharma',
            role: 'Parent of NEET Aspirant',
            content: 'As a parent, I am extremely satisfied with the institute. The teachers genuinely care about student progress and provide regular updates.',
            rating: 5
        },
        {
            name: 'Karan Patel',
            role: 'JEE Main 2024, 99.2%ile',
            content: 'The test series and mock exams were exactly like the actual JEE pattern. This gave me the confidence to perform well in the exam.',
            rating: 5
        },
        {
            name: 'Divya Reddy',
            role: 'NEET 2024, AIR 512',
            content: 'Best coaching institute in Dehradun! The biology faculty is exceptional and helped me score 360/360 in NEET biology.',
            rating: 5
        },
        {
            name: 'Mr. Verma',
            role: 'Parent of JEE Aspirant',
            content: 'The infrastructure is excellent and the environment is very conducive for learning. My son improved significantly after joining.',
            rating: 5
        }
    ];

    return (
        <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 to-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
                        What Our Students <span className="text-gradient">Say</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Don't just take our word for it - hear from our successful students and their parents
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 relative card-hover"
                        >
                            {/* Quote Icon */}
                            <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center shadow-lg">
                                <Quote className="text-white" size={20} />
                            </div>

                            {/* Stars */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star key={i} className="text-yellow-400 fill-yellow-400" size={18} />
                                ))}
                            </div>

                            {/* Content */}
                            <p className="text-gray-600 mb-6 leading-relaxed italic">
                                "{testimonial.content}"
                            </p>

                            {/* Author */}
                            <div className="border-t pt-4">
                                <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                <p className="text-sm text-primary-600">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Trust Indicators */}
                <div className="mt-16 text-center">
                    <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-lg">
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className="w-10 h-10 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full border-2 border-white flex items-center justify-center text-white font-bold"
                                >
                                    {String.fromCharCode(64 + i)}
                                </div>
                            ))}
                        </div>
                        <div className="text-left ml-2">
                            <div className="font-bold text-gray-900">5000+ Happy Students</div>
                            <div className="text-sm text-gray-600">Join our success community</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
