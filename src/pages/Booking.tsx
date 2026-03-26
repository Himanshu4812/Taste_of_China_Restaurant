import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, MapPin, Phone, Star, AlertCircle, MessageCircle } from 'lucide-react';

const Booking = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const date = formData.get('date');
    const time = formData.get('time');
    const guests = formData.get('guests');

    const message = `Hello, I want to book a table:
Name: ${name}
Date: ${date}
Time: ${time}
Guests: ${guests}`;

    const phone = "919040022203"; // restaurant number

    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
  };

  return (
    <div className="pt-24 min-h-screen pb-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Booking Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-chinese-gray p-8 md:p-10 rounded-3xl border border-gray-800 shadow-2xl relative overflow-hidden"
          >
            <h1 className="text-4xl font-serif text-chinese-gold mb-2">Reserve a Table</h1>
            <p className="text-gray-400 mb-6">Reservations recommended for lunch, brunch, and dinner.</p>
            
            {/* Trust Signal */}
            <div className="flex items-center gap-3 mb-6 bg-chinese-black/50 p-3 rounded-xl border border-gray-800 w-fit">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < 4 ? 'text-chinese-gold fill-chinese-gold' : 'text-chinese-gold fill-chinese-gold/50'}`} />
                ))}
              </div>
              <span className="text-sm text-gray-300">
                Rated <strong className="text-white">4.7</strong> by 7000+ customers on Google
              </span>
            </div>

            {/* Urgency Signal */}
            <div className="flex items-start gap-3 mb-8 bg-chinese-gold/10 p-4 rounded-xl border border-chinese-gold/20">
              <AlertCircle className="h-5 w-5 text-chinese-gold shrink-0 mt-0.5" />
              <div>
                <h4 className="text-chinese-gold font-medium text-sm">Limited tables available today</h4>
                <p className="text-chinese-gold/80 text-xs mt-1">Book now to avoid waiting in line!</p>
              </div>
            </div>
            
            <motion.form 
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit} 
              className="space-y-6"
            >
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  className="w-full bg-chinese-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-chinese-red transition-colors"
                  placeholder="John Doe"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
                    <input 
                      type="date" 
                      name="date"
                      required
                      className="w-full bg-chinese-black border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-chinese-red transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
                    <input 
                      type="time" 
                      name="time"
                      required
                      className="w-full bg-chinese-black border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-chinese-red transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Number of Guests</label>
                <div className="relative">
                  <Users className="absolute left-3 top-3.5 h-5 w-5 text-gray-500" />
                  <select 
                    name="guests"
                    className="w-full bg-chinese-black border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-chinese-red transition-colors appearance-none"
                  >
                    <option value="1 Person">1 Person</option>
                    <option value="2 People">2 People</option>
                    <option value="3 People">3 People</option>
                    <option value="4 People">4 People</option>
                    <option value="5+ People">5+ People</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-4 rounded-lg font-medium text-lg transition-colors mt-4 flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20"
              >
                <MessageCircle className="h-5 w-5" />
                Confirm via WhatsApp
              </button>
            </motion.form>
          </motion.div>

          {/* Contact & Map Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-10">
              <h2 className="text-3xl font-serif text-white mb-6">Visit Us</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-chinese-gray p-3 rounded-full text-chinese-red">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-lg">Location</h4>
                    <p className="text-gray-400">Saheed Nagar, Bhubaneswar<br/>Odisha, India</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-chinese-gray p-3 rounded-full text-chinese-red">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-lg">Phone</h4>
                    <p className="text-gray-400">+91 90400 22203</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Real Google Maps Integration */}
            <div className="w-full h-72 bg-chinese-gray rounded-2xl border border-gray-800 overflow-hidden relative group shadow-lg">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742.3487962997883!2d85.8411775750228!3d20.28582488118403!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19093f3514ca81%3A0x7f1b33e419020183!2sTaste%20of%20China%2C%20Saheed%20Nagar!5e0!3m2!1sen!2sin!4v1774248118169!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              ></iframe>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Booking;
