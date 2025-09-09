import React from 'react';
import { motion } from 'framer-motion';
import { stats } from '../../data/mockData';

const ServerStatus: React.FC = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.4
      }
    }
  };

  const getStatusColor = (percentage: number) => {
    if (percentage < 50) return 'text-green-500';
    if (percentage < 75) return 'text-yellow-500';
    return 'text-red-500';
  };

  const metrics = [
    {
      name: 'CPU',
      value: stats.serverStatus.cpu,
      color: getStatusColor(stats.serverStatus.cpu),
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      )
    },
    {
      name: 'Mémoire',
      value: stats.serverStatus.memory,
      color: getStatusColor(stats.serverStatus.memory),
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      name: 'Stockage',
      value: stats.serverStatus.storage,
      color: getStatusColor(stats.serverStatus.storage),
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
        </svg>
      )
    },
  ];

  return (
    <motion.div 
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-5"
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      whileHover={{ boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">État du Serveur</h3>
        <div className="flex items-center">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          <span className="ml-2 text-sm font-medium text-green-600 dark:text-green-400">En ligne</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Uptime</span>
            <span className="text-sm font-semibold text-green-600 dark:text-green-400">{stats.serverStatus.uptime}</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div className="bg-green-600 h-2.5 rounded-full" style={{ width: "99.98%" }}></div>
          </div>
        </div>

        {metrics.map((metric) => (
          <div key={metric.name} className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <div className="mr-2 text-gray-600 dark:text-gray-400">
                  {metric.icon}
                </div>
                <span className="text-sm font-medium text-gray-600 dark:text-gray-300">{metric.name}</span>
              </div>
              <span className={`text-sm font-semibold ${metric.color}`}>{metric.value}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
              <div 
                className={`h-2.5 rounded-full ${
                  metric.value < 50 
                    ? 'bg-green-500' 
                    : metric.value < 75 
                      ? 'bg-yellow-500' 
                      : 'bg-red-500'
                }`} 
                style={{ width: `${metric.value}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="mt-4 w-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors rounded-lg py-2 text-sm font-medium">
        Voir les détails complets
      </button>
    </motion.div>
  );
};

export default ServerStatus;
