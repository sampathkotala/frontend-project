import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Carousel from '../components/Carousel';

const Home = () => {
  const { isAuthenticated } = useAuth();

  // Carousel items for featured dishes and promotions
  const carouselItems = [
    {
      title: 'Chicken Biryani Special',
      description: 'Aromatic basmati rice with perfectly spiced chicken - Our signature dish!',
      badge: 'Chef\'s Special',
      emoji: '🍛',
      ctaText: 'Order Now',
      ctaLink: '/menu',
    },
    {
      title: 'Family Combo Deal',
      description: 'Get 4 Biryanis + 2 Curries + 6 Rotis for just ₹850. Perfect for families!',
      badge: 'Best Deal',
      emoji: '🍽️',
      ctaText: 'View Menu',
      ctaLink: '/menu',
    },
    {
      title: 'Fresh Beverages',
      description: 'Cool down with our refreshing drinks - Mango Lassi, Fresh Lime Soda, and more!',
      badge: 'New',
      emoji: '🥤',
      ctaText: 'Explore Drinks',
      ctaLink: '/menu',
    },
    {
      title: 'Butter Chicken Delight',
      description: 'Creamy tomato-based curry with tender chicken pieces - A customer favorite!',
      badge: 'Popular',
      emoji: '🍲',
      ctaText: 'Order Now',
      ctaLink: '/menu',
    },
  ];

  const popularDishes = [
    { name: 'Chicken Biryani', image: '🍛', price: '₹220' },
    { name: 'Butter Chicken', image: '🍲', price: '₹240' },
    { name: 'Paneer Tikka', image: '🧀', price: '₹190' },
    { name: 'Mutton Biryani', image: '🍖', price: '₹280' },
  ];

  const beverages = [
    { name: 'Mango Lassi', image: '🥭', price: '₹60' },
    { name: 'Fresh Lime Soda', image: '🍋', price: '₹50' },
    { name: 'Buttermilk', image: '🥛', price: '₹30' },
    { name: 'Orange Juice', image: '🍊', price: '₹55' },
  ];

  return (
    <div>
      {/* Featured Carousel Section */}
      <section className="py-8 px-4 bg-white">
        <div className="container mx-auto">
          <Carousel items={carouselItems} autoSlideInterval={5000} />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">14+</div>
              <div className="text-gray-600">Years of Excellence</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">50K+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">100+</div>
              <div className="text-gray-600">Menu Items</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">4.9</div>
              <div className="text-gray-600">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-wider text-primary-600 font-semibold">
              Popular Dishes
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-2 mb-3">
              Our Signature Flavors
            </h2>
            <p className="text-sm text-gray-600 max-w-2xl mx-auto">
              Discover our most beloved creations, each one a masterpiece of flavor and
              presentation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {popularDishes.map((dish, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-4 text-center hover:shadow-lg transition-all duration-200 border border-gray-100"
              >
                <div className="text-4xl mb-3">{dish.image}</div>
                <h3 className="text-base font-semibold text-gray-800 mb-1.5">{dish.name}</h3>
                <p className="text-primary-600 font-bold text-base">{dish.price}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              to="/menu"
              className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-md hover:shadow-lg"
            >
              View Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Beverage Highlights */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-wider text-primary-600 font-semibold">
              Refreshments
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mt-2 mb-3">
              Cool & Refreshing Beverages
            </h2>
            <p className="text-sm text-gray-600 max-w-2xl mx-auto">
              Perfect companions to your meal
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {beverages.map((beverage, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md p-4 text-center hover:shadow-lg transition-all duration-200 border border-gray-100"
              >
                <div className="text-4xl mb-3">{beverage.image}</div>
                <h3 className="text-base font-semibold text-gray-800 mb-1.5">{beverage.name}</h3>
                <p className="text-primary-600 font-bold text-base">{beverage.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-primary-600 via-primary-500 to-primary-600 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Experience<br />Something Special?
          </h2>
          <p className="text-xl mb-8 opacity-95">
            Join us for an unforgettable dining experience. Order online today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/menu"
              className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Order Online
            </Link>
            {!isAuthenticated && (
              <>
                <Link
                  to="/login"
                  className="inline-block bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-600 transition-all"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="inline-block bg-white/20 backdrop-blur-sm border-2 border-white text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary-600 transition-all"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

