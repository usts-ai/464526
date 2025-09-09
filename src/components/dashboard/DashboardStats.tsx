import React from 'react';
import { motion } from 'framer-motion';
import { stats } from '../../data/mockData';

const DashboardStats: React.FC = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom: number) => ({
      opacity: 1,
      y: 0,
      transition: { 
        delay: custom * 0.1,
        duration: 0.5,
        ease: "easeOut" 
      }
    })
  };

  const formatNumber = (num: number): string => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  const statCards = [
    {
      title: "Utilisateurs Actifs",
      value: formatNumber(stats.activeUsers.today),
      change: `+${stats.activeUsers.growth}%`,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
        </svg>
      ),
      color: "from-blue-400 to-blue-600"
    },
    {
      title: "Messages Envoyés",
      value: formatNumber(stats.messages.today),
      change: `+${stats.messages.growth}%`,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
          <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
          <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
        </svg>
      ),
      color: "from-green-400 to-green-600"
    },
    {
      title: "Appels",
      value: formatNumber(stats.calls.today),
      change: `+${stats.calls.growth}%`,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
          <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
        </svg>
      ),
      color: "from-purple-400 to-purple-600"
    },
    {
      title: "Stories",
      value: formatNumber(stats.stories.today),
      change: `+${stats.stories.growth}%`,
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
        </svg>
      ),
      color: "from-yellow-400 to-yellow-600"
    }
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((card, index) => (
        <motion.div
          key={card.title}
          custom={index}
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
          className="relative overflow-hidden rounded-lg bg-white p-5 shadow-md dark:bg-gray-800"
        >
          <div className="flex justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400 dark:text-gray-300">{card.title}</p>
              <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">{card.value}</p>
              <div className="mt-4 flex items-center">
                <div className="flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-600 dark:bg-green-900/30 dark:text-green-400">
                  <svg className="mr-1 h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                  </svg>
                  {card.change}
                </div>
                <p className="ml-2 text-xs font-medium text-gray-400">vs. hier</p>
              </div>
            </div>
            <div className={`rounded-full p-3 bg-gradient-to-br ${card.color} text-white`}>
              {card.icon}
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent animate-pulse"></div>
        </motion.div>
      ))}
    </div>
  );
};

export default DashboardStats;
