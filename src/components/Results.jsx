import { Trophy, TrendingUp, Star } from 'lucide-react';

const Results = () => {
    const toppers = [
        {
            name: 'Rahul Sharma',
            exam: 'NEET 2025',
            rank: 'AIR 47',
            score: '715/720',
            year: '2025'
        },
        {
            name: 'Priya Verma',
            exam: 'JEE Advanced 2025',
            rank: 'AIR 156',
            score: '324/360',
            year: '2025'
        },
        {
            name: 'Arjun Singh',
            exam: 'NEET 2025',
            rank: 'AIR 234',
            score: '695/720',
            year: '2025'
        },
        {
            name: 'Sneha Patel',
            exam: 'JEE Main 2025',
            rank: 'AIR 89',
            score: '99.8 Percentile',
            year: '2025'
        },
        {
            name: 'Vikram Reddy',
            exam: 'NEET 2024',
            rank: 'AIR 512',
            score: '680/720',
            year: '2024'
        },
        {
            name: 'Ananya Gupta',
            exam: 'JEE Advanced 2024',
            rank: 'AIR 445',
            score: '298/360',
            year: '2024'
        }
    ];

    const stats = [
        {
            icon: <Trophy className="text-yellow-500" size={36} />,
            number: '150+',
            label: 'Top 1000 Ranks',
            sublabel: 'In NEET & JEE'
        },
        {
            icon: <TrendingUp className="text-green-500" size={36} />,
            number: '98%',
            label: 'Selection Rate',
            sublabel: 'In Medical & Engineering'
        },
        {
            icon: <Star className="text-blue-500" size={36} />,
            number: '25+',
            label: 'AIR Under 100',
            sublabel: 'Last 3 Years'
        }
    ];

    return (
        <section id="results" className="py-20 bg-gradient-to-br from-primary-50 to-accent-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
                        Our <span className="text-gradient">Results</span> Speak
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Celebrating the success of our brilliant students who made their dreams come true
                    </p>
                </div>

                {/* Stats */}
                <div className="grid md:grid-cols-3 gap-8 mb-16">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center card-hover"
                        >
                            <div className="flex justify-center mb-4">{stat.icon}</div>
                            <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                            <div className="text-lg font-semibold text-gray-800 mb-1">{stat.label}</div>
                            <div className="text-sm text-gray-600">{stat.sublabel}</div>
                        </div>
                    ))}
                </div>

                {/* Toppers Grid */}
                <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                        Recent Top Performers
                    </h3>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {toppers.map((topper, index) => (
                            <div
                                key={index}
                                className="relative bg-gradient-to-br from-gray-50 to-white p-6 rounded-xl border-2 border-gray-100 hover:border-primary-300 transition-all duration-300 group"
                            >
                                {/* Rank Badge */}
                                <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                                    <Trophy className="text-white" size={20} />
                                </div>

                                <div className="mb-4">
                                    <h4 className="text-xl font-bold text-gray-900 mb-1">{topper.name}</h4>
                                    <p className="text-sm text-gray-600">{topper.exam}</p>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">Rank:</span>
                                        <span className="text-lg font-bold text-primary-600">{topper.rank}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">Score:</span>
                                        <span className="text-sm font-semibold text-gray-800">{topper.score}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-gray-600">Year:</span>
                                        <span className="text-sm font-semibold text-gray-800">{topper.year}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 text-center">
                        <p className="text-gray-600 italic">
                            * Results are based on student performance. Individual results may vary.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Results;
