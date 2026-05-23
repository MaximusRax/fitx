import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Dumbbell, Heart, Zap, Sparkles } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Dumbbell size={24} />,
      title: 'Modern Equipment',
      description: 'State-of-the-art machines and free weights for every workout style',
    },
    {
      icon: <Heart size={24} />,
      title: 'Health First',
      description: 'Programs designed for sustainable results and overall wellness',
    },
    {
      icon: <Zap size={24} />,
      title: 'Expert Training',
      description: 'High-intensity training programs led by certified professionals',
    },
  ];

  const stats = [
    { number: '500+', label: 'Active Members' },
    { number: '50+', label: 'Weekly Classes' },
    { number: '15+', label: 'Expert Trainers' },
    { number: '98%', label: 'Satisfaction Rate' },
  ];

  // Animation variants for stagger children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          {/* Left Content */}
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="hero-badge-dot" />
              Premium Fitness Experience
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Build Your
              <br />
              <span>Dream Body</span>
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Transform your physique with expert guidance, modern equipment,
              and personalized training programs designed for real results.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <motion.button
                className="primary-button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Start Training <ArrowRight size={20} />
              </motion.button>
              <motion.button
                className="secondary-button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View Plans
              </motion.button>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              className="hero-quick-stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div>
                <div className="quick-stat-number">500+</div>
                <div className="quick-stat-label">Members</div>
              </div>
              <div>
                <div className="quick-stat-number">50+</div>
                <div className="quick-stat-label">Classes</div>
              </div>
              <div>
                <div className="quick-stat-number">15+</div>
                <div className="quick-stat-label">Trainers</div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <motion.div
            className="section-header"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
          >
            <motion.div className="section-tag" variants={itemVariants}>
              Why Choose Us
            </motion.div>
            <motion.h2 className="section-title" variants={itemVariants}>
              Built for Results
            </motion.h2>
            <motion.p className="section-subtitle" variants={itemVariants}>
              Everything you need to achieve your fitness goals
            </motion.p>
          </motion.div>

          <motion.div
            className="features-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                <div className="feature-icon-wrapper">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <motion.div
            className="stats-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={containerVariants}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-item"
                variants={itemVariants}
              >
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Sparkles size={32} style={{ color: 'var(--teal)', marginBottom: '1.5rem' }} />
            <h2>Ready to Transform?</h2>
            <p>
              Join FITX today and start your journey to a stronger, healthier you.
            </p>
            <motion.button
              className="primary-button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Start Free Trial <ArrowRight size={20} />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;