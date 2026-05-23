import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Users, Dumbbell } from 'lucide-react';

const Classes = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const classes = [
    {
      id: 1,
      title: 'HIIT',
      category: 'cardio',
      duration: '45 min',
      capacity: '20 people',
      time: '6:00 AM',
      instructor: 'Mike Johnson',
      color: '#6EADBC',
    },
    {
      id: 2,
      title: 'Yoga Flow',
      category: 'mindfulness',
      duration: '60 min',
      capacity: '15 people',
      time: '7:00 AM',
      instructor: 'Sarah Chen',
      color: '#9FCBAD',
    },
    {
      id: 3,
      title: 'Strength Training',
      category: 'strength',
      duration: '50 min',
      capacity: '15 people',
      time: '9:00 AM',
      instructor: 'Alex Rivera',
      color: '#CA6180',
    },
    {
      id: 4,
      title: 'Meditation',
      category: 'mindfulness',
      duration: '30 min',
      capacity: '25 people',
      time: '11:00 AM',
      instructor: 'Luna Park',
      color: '#9ED3DC',
    },
    {
      id: 5,
      title: 'Boxing',
      category: 'cardio',
      duration: '45 min',
      capacity: '12 people',
      time: '5:00 PM',
      instructor: 'Chris Brown',
      color: '#FCB7C7',
    },
    {
      id: 6,
      title: 'Morning Stretch',
      category: 'mindfulness',
      duration: '30 min',
      capacity: '20 people',
      time: '6:30 AM',
      instructor: 'Emma Wilson',
      color: '#FEFD99',
    },
  ];

  const categories = ['all', 'cardio', 'strength', 'mindfulness'];

  const filteredClasses = selectedCategory === 'all'
    ? classes
    : classes.filter(c => c.category === selectedCategory);

  return (
    <motion.div
      className="classes-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="classes-hero">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Classes
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Find the perfect class for your fitness journey
        </motion.p>
      </div>

      <div className="container">
        <div className="category-filters">
          {categories.map((category) => (
            <motion.button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </div>

        <motion.div className="classes-grid" layout>
          <AnimatePresence mode="popLayout">
            {filteredClasses.map((classItem) => (
              <motion.div
                key={classItem.id}
                className="class-card"
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -10 }}
                style={{ '--card-color': classItem.color }}
              >
                <div className="class-icon" style={{ color: classItem.color }}>
                  <Dumbbell size={28} />
                </div>
                <h3>{classItem.title}</h3>
                <div className="class-details">
                  <span className="class-detail">
                    <Clock size={18} /> {classItem.duration}
                  </span>
                  <span className="class-detail">
                    <Users size={18} /> {classItem.capacity}
                  </span>
                </div>
                <div className="class-info">
                  <span className="class-time">{classItem.time}</span>
                  <span className="class-instructor">{classItem.instructor}</span>
                </div>
                <motion.button
                  className="book-btn"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Class
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Classes;