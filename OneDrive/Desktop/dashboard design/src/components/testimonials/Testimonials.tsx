import React from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare, Quote } from 'lucide-react';

interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatarColor: string;
  avatarInitials: string;
}

export const Testimonials: React.FC = () => {
  const reviews: TestimonialItem[] = [
    {
      id: 'rev-1',
      name: 'Ravi Kumar',
      role: 'Software Engineer',
      company: 'TechCorp India',
      content: '10 months ago, I applied for a consolidation loan to club my EMIs into one. A huge thanks to my RM, Sindhu, for her incredible support! She worked tirelessly with multiple financing partners and managed the entire loan proceeds. She clearly explained the processing challenges and ensured a smooth disbursement. Thank you, Sindhu and team—keep up the great work!',
      rating: 5,
      avatarColor: 'from-blue-600 to-indigo-600',
      avatarInitials: 'RK'
    },
    {
      id: 'rev-2',
      name: 'Priya Sharma',
      role: 'Managing Director',
      company: 'Priya Organic Exports',
      content: 'Securing a working capital loan of 25 Lakhs without collateral seemed impossible. Finkuby made it happen. The AI profile scan was fast, and Axis Bank approved our proposal in 48 hours.',
      rating: 5,
      avatarColor: 'from-emerald-500 to-teal-500',
      avatarInitials: 'PS'
    },
    {
      id: 'rev-3',
      name: 'Amit Verma',
      role: 'Operations Head',
      company: 'Astra Logistics',
      content: 'I used Finkuby to secure a Used Car Loan. The interest rates matched exactly what was promised on the calculator. Transparent pricing and stellar customer support!',
      rating: 5,
      avatarColor: 'from-orange-500 to-red-500',
      avatarInitials: 'AV'
    }
  ];

  return (
    <section id="testimonials" className="relative py-24 bg-brand-navy-dark">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-brand-blue glow-orb opacity-5"></div>

      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue-electric/10 border border-brand-blue-electric/25 text-brand-blue-electric text-xs font-bold tracking-wider uppercase">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Customer Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Loved by Thousands of <span className="bg-gradient-to-r from-slate-100 via-brand-blue-royal to-brand-blue bg-clip-text text-transparent">Indian Borrowers</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            See how Finkuby is transforming the borrowing experience for individuals and businesses across India.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="glass-panel rounded-3xl p-8 hover:shadow-premium relative flex flex-col justify-between border-white/5 group hover:border-brand-blue-electric/30 transition-all cursor-default"
            >
              {/* Quote Mark Decoration */}
              <div className="absolute top-6 right-8 text-white/5 group-hover:text-brand-blue-electric/10 transition-colors">
                <Quote className="w-14 h-14 rotate-180 fill-current" />
              </div>

              {/* Review Content */}
              <div className="space-y-4 relative z-10">
                {/* Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-350 text-sm leading-relaxed italic">
                  "{review.content}"
                </p>
              </div>

              {/* User Bio */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/5 relative z-10">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${review.avatarColor} flex items-center justify-center font-bold text-white text-sm shadow-md`}>
                  {review.avatarInitials}
                </div>

                <div>
                  <h4 className="text-sm font-bold text-slate-100">{review.name}</h4>
                  <p className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
                    {review.role} • <span className="text-brand-blue-electric">{review.company}</span>
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
