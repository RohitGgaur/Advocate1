import { useState, useEffect } from 'react';
import api from '../services/api';

const ReviewsSlider = () => {
    const [reviews, setReviews] = useState([]);
    const [currentSlide, setCurrentSlide] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Background colors for profile photos
    const profileColors = [
        'bg-gradient-to-br from-blue-500 to-blue-600',
        'bg-gradient-to-br from-green-500 to-green-600',
        'bg-gradient-to-br from-purple-500 to-purple-600',
        'bg-gradient-to-br from-pink-500 to-pink-600',
        'bg-gradient-to-br from-indigo-500 to-indigo-600',
        'bg-gradient-to-br from-red-500 to-red-600',
        'bg-gradient-to-br from-yellow-500 to-yellow-600',
        'bg-gradient-to-br from-teal-500 to-teal-600'
    ];

    // Fetch reviews from API
    useEffect(() => {
        const fetchReviews = async () => {
            try {
                setLoading(true);
                // Use the new all-details endpoint to get all reviews
                const response = await api.request('/reviews/all-details?limit=20');
                if (response.success) {
                    setReviews(response.data.reviews || []);
                    console.log('Fetched reviews:', response.data.reviews);
                } else {
                    setError('Failed to fetch reviews');
                }
            } catch (err) {
                console.error('Error fetching reviews:', err);
                setError('Failed to fetch reviews');
            } finally {
                setLoading(false);
            }
        };

        fetchReviews();
    }, []);

    // Sample data for testing when no reviews are available
    const sampleReviews = [
        {
            _id: 'sample1',
            name: 'Rajesh Kumar',
            email: 'rajesh@example.com',
            overall_rating: 5,
            category_ratings: { communication: 5, professionalism: 5, response: 4 },
            feedback_text: 'Excellent legal service! The team was very professional and helped me with my property case. Highly recommended.',
            recommendation: 'yes',
            createdAt: new Date().toISOString()
        },
        {
            _id: 'sample2',
            name: 'Priya Sharma',
            email: 'priya@example.com',
            overall_rating: 5,
            category_ratings: { communication: 5, professionalism: 5, response: 5 },
            feedback_text: 'Outstanding support throughout my divorce proceedings. The lawyers were compassionate and knowledgeable.',
            recommendation: 'yes',
            createdAt: new Date().toISOString()
        },
        {
            _id: 'sample3',
            name: 'Amit Singh',
            email: 'amit@example.com',
            overall_rating: 4,
            category_ratings: { communication: 4, professionalism: 5, response: 4 },
            feedback_text: 'Great experience with the criminal law team. They handled my case professionally and got good results.',
            recommendation: 'yes',
            createdAt: new Date().toISOString()
        }
    ];

    // Auto-slide functionality
    useEffect(() => {
        const displayReviews = reviews.length > 0 ? reviews : sampleReviews;
        if (displayReviews.length > 0) {
            const interval = setInterval(() => {
                setCurrentSlide((prev) => {
                    // Loop back to first slide after the last one
                    return (prev + 1) % displayReviews.length;
                });
            }, 5000);
            return () => clearInterval(interval);
        }
    }, [reviews.length]);

    const nextSlide = () => {
        const displayReviews = reviews.length > 0 ? reviews : sampleReviews;
        setCurrentSlide((prev) => {
            // Loop back to first slide after the last one
            return (prev + 1) % displayReviews.length;
        });
    };

    const prevSlide = () => {
        const displayReviews = reviews.length > 0 ? reviews : sampleReviews;
        setCurrentSlide((prev) => {
            // Loop back to last slide before the first one
            return (prev - 1 + displayReviews.length) % displayReviews.length;
        });
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    // Render stars
    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, i) => (
            <span
                key={i}
                className={`text-lg ${
                    i < rating ? 'text-yellow-400' : 'text-gray-300'
                }`}
            >
                ★
            </span>
        ));
    };

    // Get first letter of name
    const getFirstLetter = (name) => {
        return name ? name.charAt(0).toUpperCase() : '?';
    };

    // Get profile color
    const getProfileColor = (index) => {
        return profileColors[index % profileColors.length];
    };

    if (loading) {
        return (
            <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
                <div className="container mx-auto px-4">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading reviews...</p>
                    </div>
                </div>
            </section>
        );
    }

    // Use sample data if no reviews from API
    const displayReviews = reviews.length > 0 ? reviews : sampleReviews;

    return (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-100/30 to-purple-100/30"></div>
            <div className="absolute top-10 left-10 w-20 h-20 bg-yellow-400/20 rounded-full animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-400/20 rounded-full animate-pulse delay-1000"></div>
            
            <div className="container mx-auto px-4 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-800 mb-4">
                        What Our Clients Say
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Discover the experiences and feedback from our valued clients
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* Reviews Slider */}
                <div className="relative max-w-6xl mx-auto">
                    {/* Main Review Card */}
                    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
                        {/* Background pattern */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-100/50 to-purple-100/50 rounded-full -translate-y-32 translate-x-32"></div>
                        
                        <div className="relative z-10">
                            {/* Profile Section */}
                            <div className="flex items-center mb-8">
                                <div className={`w-16 h-16 rounded-full ${getProfileColor(currentSlide)} flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                                    {getFirstLetter(displayReviews[currentSlide]?.name)}
                                </div>
                                <div className="ml-6">
                                    <h3 className="text-xl font-semibold text-gray-800">
                                        {displayReviews[currentSlide]?.name}
                                    </h3>
                                    <div className="flex items-center mt-1">
                                        {renderStars(displayReviews[currentSlide]?.overall_rating || 0)}
                                        <span className="ml-2 text-gray-600">
                                            ({displayReviews[currentSlide]?.overall_rating}/5)
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Review Content */}
                            <blockquote className="text-lg text-gray-700 leading-relaxed mb-6 italic">
                                "{displayReviews[currentSlide]?.feedback_text || 'Great service and professional approach.'}"
                            </blockquote>

                            {/* Recommendation */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <span className="text-sm text-gray-600 mr-2">Recommendation:</span>
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                        displayReviews[currentSlide]?.recommendation === 'yes' 
                                            ? 'bg-green-100 text-green-800' 
                                            : 'bg-red-100 text-red-800'
                                    }`}>
                                        {displayReviews[currentSlide]?.recommendation === 'yes' ? '👍 Yes' : '👎 No'}
                                    </span>
                                </div>
                                
                                {/* Date */}
                                <span className="text-sm text-gray-500">
                                    {new Date(displayReviews[currentSlide]?.createdAt).toLocaleDateString('en-IN')}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Controls */}
                    <div className="flex justify-center items-center mt-8 space-x-4">
                        <button
                            onClick={prevSlide}
                            className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 text-gray-600 hover:text-blue-600"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>

                        {/* Dots Indicator - Show max 3 dots */}
                        <div className="flex space-x-2">
                            {displayReviews.slice(0, Math.min(3, displayReviews.length)).map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                        index === currentSlide
                                            ? 'bg-blue-600 w-8 shadow-lg'
                                            : 'bg-gray-300 hover:bg-gray-400'
                                    }`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={nextSlide}
                            className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 text-gray-600 hover:text-blue-600"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Additional Reviews Grid (3 cards) */}
                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayReviews.slice(0, 3).map((review, index) => (
                        <div
                            key={review._id || index}
                            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                        >
                            {/* Profile */}
                            <div className="flex items-center mb-4">
                                <div className={`w-12 h-12 rounded-full ${getProfileColor(index)} flex items-center justify-center text-white text-lg font-bold`}>
                                    {getFirstLetter(review.name)}
                                </div>
                                <div className="ml-4">
                                    <h4 className="font-semibold text-gray-800">{review.name}</h4>
                                    <div className="flex items-center">
                                        {renderStars(review.overall_rating)}
                                    </div>
                                </div>
                            </div>

                            {/* Review Text */}
                            <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                "{review.feedback_text || 'Great service!'}"
                            </p>

                            {/* Recommendation */}
                            <div className="flex items-center justify-between">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                    review.recommendation === 'yes' 
                                        ? 'bg-green-100 text-green-800' 
                                        : 'bg-red-100 text-red-800'
                                }`}>
                                    {review.recommendation === 'yes' ? '👍 Recommended' : '👎 Not Recommended'}
                                </span>
                                <span className="text-xs text-gray-500">
                                    {new Date(review.createdAt).toLocaleDateString('en-IN')}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ReviewsSlider;
