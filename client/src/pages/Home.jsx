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

  return (
    <div className="home">
      <section className="hero" >
        <div className="hero-container">
          {/* Left Content */}
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <span className="hero-badge-dot" />
              Premium Fitness Experience
            </motion.div>

            <h1 className="hero-title">
              Build Your
              <br />
              <span>Dream Body</span>
            </h1>

            <p className="hero-subtitle">
              Transform your physique with expert guidance, modern equipment,
              and personalized training programs designed for real results.
            </p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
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
              style={{
                display: 'flex',
                gap: '2rem',
                marginTop: '3rem',
                opacity: 0.8
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--teal)' }}>500+</div>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>Members</div>
              </div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--teal)' }}>50+</div>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>Classes</div>
              </div>
              <div>
                <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--teal)' }}>15+</div>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>Trainers</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Bodybuilder */}

        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="section-tag">Why Choose Us</div>
            <h2 className="section-title">Built for Results</h2>
            <p className="section-subtitle">
              Everything you need to achieve your fitness goals
            </p>
          </motion.div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="feature-icon-wrapper">
                  {feature.icon}
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <motion.div
            className="stats-grid"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-item"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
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
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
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