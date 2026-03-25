import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, Truck, ShoppingBag, Utensils, Award, Heart, Leaf, Coffee } from 'lucide-react';

const Home = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&q=80" 
            alt="Chinese Cuisine" 
            className="w-full h-full object-cover object-center opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-chinese-black/60 via-chinese-black/40 to-chinese-black"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="text-chinese-gold h-5 w-5 fill-chinese-gold" />
              <span className="text-chinese-gold font-medium tracking-wider">4.7 Google Rating</span>
              <Star className="text-chinese-gold h-5 w-5 fill-chinese-gold" />
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Authentic Flavors, <br/><span className="text-chinese-red">Unforgettable</span> Experience
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Try something unusual from Chinese cuisine. Enjoy delicious chicken fried rice, kung pao chicken, and more in a cozy and elegant atmosphere.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/booking" className="bg-chinese-red hover:bg-chinese-darkred text-white px-8 py-4 rounded-full font-medium text-lg transition-all transform hover:scale-105">
                Reserve a Table
              </Link>
              <Link to="/menu" className="bg-transparent border-2 border-chinese-gold text-chinese-gold hover:bg-chinese-gold hover:text-chinese-black px-8 py-4 rounded-full font-medium text-lg transition-all">
                Explore Menu
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Bar */}
      <section className="bg-chinese-red py-8 relative z-20 -mt-10 mx-4 md:mx-auto max-w-5xl rounded-2xl shadow-2xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-6">
          <div className="flex flex-col items-center text-center text-white">
            <Truck className="h-8 w-8 mb-2 text-chinese-gold" />
            <h3 className="font-semibold">No-Contact Delivery</h3>
          </div>
          <div className="flex flex-col items-center text-center text-white">
            <ShoppingBag className="h-8 w-8 mb-2 text-chinese-gold" />
            <h3 className="font-semibold">Quick Takeaway</h3>
          </div>
          <div className="flex flex-col items-center text-center text-white">
            <Utensils className="h-8 w-8 mb-2 text-chinese-gold" />
            <h3 className="font-semibold">Elegant Dine-in</h3>
          </div>
          <div className="flex flex-col items-center text-center text-white">
            <Award className="h-8 w-8 mb-2 text-chinese-gold" />
            <h3 className="font-semibold">Event Catering</h3>
          </div>
        </div>
      </section>

      {/* About / Atmosphere */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeIn}>
            <h2 className="text-4xl font-serif mb-6 text-white">A Cozy & Romantic Upmarket Experience</h2>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Nestled in the heart of Saheed Nagar, Taste of China offers a trendy yet upmarket dining environment. Whether you're a student looking for a quick bite, a tourist exploring the city, or a group celebrating a special occasion, our doors are open.
            </p>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              We pride ourselves on professional service, friendly staff, and affordable pricing without compromising on quality or authenticity.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 text-gray-300">
                <Heart className="text-chinese-red h-5 w-5" /> Halal Food
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Leaf className="text-green-500 h-5 w-5" /> Veg & Healthy Options
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Coffee className="text-chinese-gold h-5 w-5" /> Great Desserts
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Utensils className="text-chinese-red h-5 w-5" /> All-You-Can-Eat
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80" alt="Restaurant Interior" className="rounded-2xl shadow-2xl" />
            <div className="absolute -bottom-6 -left-6 bg-chinese-gray p-6 rounded-xl border border-gray-800 shadow-xl">
              <p className="text-chinese-gold font-serif text-2xl font-bold mb-1">10+ Years</p>
              <p className="text-gray-400 text-sm">Of Culinary Excellence</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="py-24 bg-chinese-gray">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif text-white mb-4">Our Signature Dishes</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Discover the flavors that made us famous in Saheed Nagar. Prepared fresh daily with authentic ingredients.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Chicken Fried Rice",
                desc: "Wok-tossed perfectly with tender chicken, fresh vegetables, and our secret soy blend.",
                img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80"
              },
              {
                name: "Kung Pao Chicken",
                desc: "Spicy, stir-fried Chinese dish made with cubes of chicken, peanuts, vegetables, and chili peppers.",
                img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80"
              },
              {
                name: "Fried Custard",
                desc: "A crispy, golden exterior giving way to a warm, sweet, and creamy center. A must-try dessert.",
                img: "https://images.unsplash.com/photo-1704007573697-6a516da421ec?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              }
            ].map((dish, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-chinese-black rounded-2xl overflow-hidden border border-gray-800 group"
              >
                <div className="h-64 overflow-hidden">
                  <img src={dish.img} alt={dish.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-serif text-chinese-gold mb-3">{dish.name}</h3>
                  <p className="text-gray-400 mb-6">{dish.desc}</p>
                  <Link to="/menu" className="text-chinese-red font-medium hover:text-white transition-colors flex items-center gap-2">
                    View Menu <span className="text-xl">→</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
