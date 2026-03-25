import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const Reviews = () => {
  const reviews = [
    { name: "Rahul S.", date: "2 weeks ago", text: "Absolutely loved the Kung Pao Chicken! The ambiance is very cozy and perfect for a date night. Highly recommend.", rating: 5 },
    { name: "Priya M.", date: "1 month ago", text: "Best Chinese food in Saheed Nagar. The fried custard is a revelation. Staff is super friendly and attentive.", rating: 5 },
    { name: "Amit K.", date: "2 months ago", text: "Great place for students. Affordable prices and generous portions. The Hakka noodles are my go-to order.", rating: 4 },
    { name: "Sneha D.", date: "3 months ago", text: "We hosted a small birthday dinner here. The service was impeccable and the food was served hot and fresh.", rating: 5 },
    { name: "Vikram P.", date: "4 months ago", text: "Authentic taste. The hot and sour soup reminded me of my travels. A bit crowded on weekends, so book ahead!", rating: 4 },
    { name: "Anjali R.", date: "5 months ago", text: "Vegetarian options are surprisingly good! The date pancakes are a must-try dessert.", rating: 5 },
  ];

  return (
    <div className="pt-24 min-h-screen pb-20 bg-chinese-black">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif text-white mb-6">What Our Guests Say</h1>
          <div className="inline-flex flex-col items-center bg-chinese-gray px-8 py-6 rounded-2xl border border-gray-800">
            <div className="text-5xl font-bold text-chinese-gold mb-2">4.7</div>
            <div className="flex gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-6 w-6 ${i < 4 ? 'text-chinese-gold fill-chinese-gold' : 'text-chinese-gold fill-chinese-gold/50'}`} />
              ))}
            </div>
            <p className="text-gray-400">Based on Google Reviews</p>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-chinese-gray p-8 rounded-2xl border border-gray-800 relative"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-chinese-red/20" />
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-chinese-gold fill-chinese-gold" />
                ))}
              </div>
              <p className="text-gray-300 mb-6 italic leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4 border-t border-gray-800 pt-4">
                <div className="h-10 w-10 bg-chinese-red rounded-full flex items-center justify-center text-white font-bold">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-medium">{review.name}</h4>
                  <p className="text-xs text-gray-500">{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
