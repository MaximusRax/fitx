import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';

const Membership = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = useMemo(() => [
    {
      name: 'Basic',
      monthlyPrice: 39,
      annualPrice: 29,
      features: [
        { name: 'Access to gym floor', included: true },
        { name: 'Locker room access', included: true },
        { name: '2 Classes/month', included: true },
        { name: 'Personal trainer', included: false },
        { name: 'Nutrition plan', included: false },
        { name: 'Priority booking', included: false },
      ],
      popular: false,
      color: '#6EADBC',
    },
    {
      name: 'Pro',
      monthlyPrice: 79,
      annualPrice: 59,
      features: [
        { name: 'Access to gym floor', included: true },
        { name: 'Locker room access', included: true },
        { name: 'Unlimited classes', included: true },
        { name: 'Personal trainer', included: true },
        { name: 'Nutrition plan', included: false },
        { name: 'Priority booking', included: false },
      ],
      popular: true,
      color: '#CA6180',
    },
    {
      name: 'Elite',
      monthlyPrice: 129,
      annualPrice: 99,
      features: [
        { name: 'Access to gym floor', included: true },
        { name: 'Locker room access', included: true },
        { name: 'Unlimited classes', included: true },
        { name: 'Personal trainer', included: true },
        { name: 'Nutrition plan', included: true },
        { name: 'Priority booking', included: true },
      ],
      popular: false,
      color: '#FEFD99',
    },
  ], []);

  return (
    <motion.div
      className="membership-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="membership-hero">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Choose Your Plan
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Start your fitness journey today
        </motion.p>

        <motion.div
          className="toggle-container"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <span className={`toggle-label ${!isAnnual ? 'active' : ''}`}>
            Monthly
          </span>
          <button
            className={`toggle-switch ${isAnnual ? 'active' : ''}`}
            onClick={() => setIsAnnual(!isAnnual)}
            aria-label="Toggle annual pricing"
          >
            <motion.div
              className="toggle-handle"
              layout
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          </button>
          <span className={`toggle-label ${isAnnual ? 'active' : ''}`}>
            Annual
            <span className="save-badge">Save 25%</span>
          </span>
        </motion.div>
      </div>

      <div className="container">
        <div className="plans-grid">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              className={`plan-card ${plan.popular ? 'popular' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.3 + index * 0.15,
                type: "spring",
                stiffness: 300,
                damping: 25,
              }}
              whileHover={{ y: -5 }}
            >
              {plan.popular && (
                <div className="popular-badge">Most Popular</div>
              )}

              <div className="plan-header">
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="price-currency">$</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={isAnnual ? 'annual' : 'monthly'}
                      className="price-amount"
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.2 }}
                    >
                      {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                    </motion.span>
                  </AnimatePresence>
                  <span className="price-period">/mo</span>
                </div>
              </div>

              <ul className="features-list">
                {plan.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    className="feature-item"
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.05, duration: 0.3 }}
                  >
                    {feature.included ? (
                      <Check size={22} className="feature-included" />
                    ) : (
                      <X size={22} className="feature-excluded" />
                    )}
                    <span className={!feature.included ? 'feature-excluded' : ''}>
                      {feature.name}
                    </span>
                  </motion.li>
                ))}
              </ul>

              <motion.button
                className="plan-button"
                style={{
                  background: plan.popular
                    ? plan.color
                    : 'transparent',
                  border: `1.5px solid ${plan.color}`,
                  color: plan.popular ? '#1A1825' : plan.color,
                }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                Get Started
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Membership;