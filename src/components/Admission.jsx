import { ClipboardList, CheckCircle, Calendar, FileText } from 'lucide-react';

const Admission = () => {
    const admissionSteps = [
        {
            icon: <FileText className="text-primary-600" size={32} />,
            step: 'Step 1',
            title: 'Fill Application Form',
            description: 'Visit our institute or download the form from our website'
        },
        {
            icon: <ClipboardList className="text-accent-600" size={32} />,
            step: 'Step 2',
            title: 'Entrance Test',
            description: 'Appear for our scholarship-cum-admission test'
        },
        {
            icon: <CheckCircle className="text-success-600" size={32} />,
            step: 'Step 3',
            title: 'Counseling',
            description: 'One-on-one counseling session with our experts'
        },
        {
            icon: <Calendar className="text-primary-600" size={32} />,
            step: 'Step 4',
            title: 'Enrollment',
            description: 'Complete documentation and fee payment'
        }
    ];

    const eligibility = [
        {
            course: 'NEET/JEE (11th)',
            criteria: 'Passed 10th with minimum 75% marks',
            documents: '10th Marksheet, Aadhar Card, Photos'
        },
        {
            course: 'NEET/JEE (12th)',
            criteria: 'Currently in 11th or passed 11th',
            documents: '11th Marksheet, Aadhar Card, Photos'
        },
        {
            course: 'Foundation (8th-10th)',
            criteria: 'Currently studying in respective class',
            documents: 'Previous year marksheet, Aadhar Card, Photos'
        },
        {
            course: 'NDA',
            criteria: 'Passed 12th or appearing',
            documents: '12th Marksheet, Aadhar Card, Photos'
        }
    ];

    const batchInfo = [
        { label: 'Next Batch Starts', value: 'April 1, 2026' },
        { label: 'Seats Available', value: 'Limited' },
        { label: 'Early Bird Discount', value: 'Up to 20%' }
    ];

    return (
        <section id="admission" className="py-20 bg-gradient-to-br from-primary-50 to-accent-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
                        Admission <span className="text-gradient">Information</span>
                    </h2>
                    <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                        Simple and transparent admission process to get you started on your success journey
                    </p>
                </div>

                {/* Batch Info Banner */}
                <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-6 md:p-8 text-white mb-16">
                    <div className="grid md:grid-cols-3 gap-6 text-center">
                        {batchInfo.map((info, index) => (
                            <div key={index}>
                                <div className="text-sm text-primary-100 mb-1">{info.label}</div>
                                <div className="text-2xl font-bold">{info.value}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Admission Process */}
                <div className="mb-16">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                        Admission Process
                    </h3>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {admissionSteps.map((step, index) => (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-center card-hover relative"
                            >
                                {/* Step Number Badge */}
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-primary-600 to-accent-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                    {step.step}
                                </div>

                                <div className="mt-4 mb-4 flex justify-center">{step.icon}</div>
                                <h4 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h4>
                                <p className="text-sm text-gray-600">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Eligibility Criteria */}
                <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                    <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
                        Eligibility Criteria
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gradient-to-r from-primary-50 to-accent-50">
                                    <th className="px-6 py-4 text-left font-semibold text-gray-900">Course</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-900">Eligibility</th>
                                    <th className="px-6 py-4 text-left font-semibold text-gray-900">Required Documents</th>
                                </tr>
                            </thead>
                            <tbody>
                                {eligibility.map((item, index) => (
                                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 font-semibold text-gray-900">{item.course}</td>
                                        <td className="px-6 py-4 text-gray-600">{item.criteria}</td>
                                        <td className="px-6 py-4 text-gray-600 text-sm">{item.documents}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-8 text-center">
                        <a
                            href="#contact"
                            className="inline-block px-8 py-4 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                        >
                            Apply Now
                        </a>
                    </div>
                </div>

                {/* Important Note */}
                <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg">
                    <p className="text-gray-800">
                        <strong>Note:</strong> Scholarships available based on entrance test performance.
                        Limited seats available - admission on first-come, first-served basis.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Admission;
