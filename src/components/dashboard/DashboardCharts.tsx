import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { stats } from '../../data/mockData';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

const DashboardCharts: React.FC = () => {
  const userChartRef = useRef<HTMLCanvasElement | null>(null);
  const callsChartRef = useRef<HTMLCanvasElement | null>(null);
  const topFeaturesRef = useRef<HTMLCanvasElement | null>(null);

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: (custom: number) => ({
      opacity: 1,
      transition: { 
        delay: custom * 0.2,
        duration: 0.6,
      }
    })
  };

  const createUserActivityChart = () => {
    if (userChartRef.current) {
      // Détruire le graphique existant s'il y en a un
      const chartInstance = Chart.getChart(userChartRef.current);
      if (chartInstance) {
        chartInstance.destroy();
      }

      const ctx = userChartRef.current.getContext('2d');
      if (ctx) {
        new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
            datasets: [
              {
                label: 'Utilisateurs actifs',
                data: stats.activeUsers.weekly,
                borderColor: '#3B82F6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                tension: 0.4,
                fill: true,
                borderWidth: 2,
                pointRadius: 4,
                pointBackgroundColor: '#3B82F6',
              },
              {
                label: 'Messages',
                data: stats.messages.weekly.map(val => val / 40), // Scaled pour affichage
                borderColor: '#10B981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                fill: true,
                borderWidth: 2,
                pointRadius: 4,
                pointBackgroundColor: '#10B981',
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: 'top',
                labels: {
                  usePointStyle: true,
                  font: {
                    family: "'Poppins', sans-serif",
                    size: 12
                  }
                }
              },
              tooltip: {
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                titleFont: {
                  family: "'Poppins', sans-serif",
                  size: 14
                },
                bodyFont: {
                  family: "'Poppins', sans-serif",
                  size: 13
                },
                padding: 12,
                borderWidth: 0,
                cornerRadius: 8,
              }
            },
            scales: {
              y: {
                beginAtZero: false,
                grid: {
                  color: 'rgba(156, 163, 175, 0.1)',
                },
                ticks: {
                  font: {
                    family: "'Poppins', sans-serif",
                    size: 11
                  },
                  color: '#6B7280'
                }
              },
              x: {
                grid: {
                  display: false,
                },
                ticks: {
                  font: {
                    family: "'Poppins', sans-serif",
                    size: 11
                  },
                  color: '#6B7280'
                }
              }
            },
            elements: {
              line: {
                borderJoinStyle: 'round'
              }
            },
          }
        });
      }
    }
  };

  const createCallsDistributionChart = () => {
    if (callsChartRef.current) {
      // Détruire le graphique existant s'il y en a un
      const chartInstance = Chart.getChart(callsChartRef.current);
      if (chartInstance) {
        chartInstance.destroy();
      }

      const ctx = callsChartRef.current.getContext('2d');
      if (ctx) {
        new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: ['Appels audio', 'Appels vidéo'],
            datasets: [{
              data: [stats.calls.distribution.audio, stats.calls.distribution.video],
              backgroundColor: ['#8B5CF6', '#EC4899'],
              borderColor: 'transparent',
              borderWidth: 2,
              hoverOffset: 5
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '70%',
            plugins: {
              legend: {
                position: 'bottom',
                labels: {
                  usePointStyle: true,
                  font: {
                    family: "'Poppins', sans-serif",
                    size: 12
                  },
                  padding: 15
                }
              },
              tooltip: {
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                titleFont: {
                  family: "'Poppins', sans-serif",
                  size: 14
                },
                bodyFont: {
                  family: "'Poppins', sans-serif",
                  size: 13
                },
                padding: 12,
                borderWidth: 0,
                cornerRadius: 8,
                callbacks: {
                  label: function(context: any) {
                    return `${context.label}: ${context.raw}%`;
                  }
                }
              }
            },
            animation: {
              animateScale: true,
              animateRotate: true
            }
          }
        });
      }
    }
  };

  const createTopFeaturesChart = () => {
    if (topFeaturesRef.current) {
      // Détruire le graphique existant s'il y en a un
      const chartInstance = Chart.getChart(topFeaturesRef.current);
      if (chartInstance) {
        chartInstance.destroy();
      }

      const ctx = topFeaturesRef.current.getContext('2d');
      if (ctx) {
        new Chart(ctx, {
          type: 'bar',
          data: {
            labels: stats.topFeatures.map(feature => feature.name),
            datasets: [{
              label: 'Taux d\'utilisation (%)',
              data: stats.topFeatures.map(feature => feature.usage),
              backgroundColor: [
                'rgba(59, 130, 246, 0.7)',
                'rgba(139, 92, 246, 0.7)',
                'rgba(16, 185, 129, 0.7)',
                'rgba(236, 72, 153, 0.7)',
                'rgba(245, 158, 11, 0.7)',
              ],
              borderColor: [
                'rgba(59, 130, 246, 1)',
                'rgba(139, 92, 246, 1)',
                'rgba(16, 185, 129, 1)',
                'rgba(236, 72, 153, 1)',
                'rgba(245, 158, 11, 1)',
              ],
              borderWidth: 1,
              borderRadius: 5,
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            indexAxis: 'y',
            plugins: {
              legend: {
                display: false
              },
              tooltip: {
                backgroundColor: 'rgba(17, 24, 39, 0.9)',
                titleFont: {
                  family: "'Poppins', sans-serif",
                  size: 14
                },
                bodyFont: {
                  family: "'Poppins', sans-serif",
                  size: 13
                },
                padding: 12,
                borderWidth: 0,
                cornerRadius: 8,
                callbacks: {
                  label: function(context: any) {
                    return `${context.raw}% d'utilisation`;
                  }
                }
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                grid: {
                  display: false,
                },
                ticks: {
                  font: {
                    family: "'Poppins', sans-serif",
                    size: 12
                  },
                  color: '#6B7280'
                }
              },
              x: {
                beginAtZero: true,
                grid: {
                  color: 'rgba(156, 163, 175, 0.1)',
                },
                ticks: {
                  font: {
                    family: "'Poppins', sans-serif",
                    size: 11
                  },
                  color: '#6B7280',
                  callback: function(value: any) {
                    return value + '%';
                  }
                }
              }
            },
            animation: {
              duration: 1000
            }
          }
        });
      }
    }
  };

  useEffect(() => {
    createUserActivityChart();
    createCallsDistributionChart();
    createTopFeaturesChart();
    
    // Cleanup
    return () => {
      if (userChartRef.current) {
        const chart = Chart.getChart(userChartRef.current);
        if (chart) {
          chart.destroy();
        }
      }
      if (callsChartRef.current) {
        const chart = Chart.getChart(callsChartRef.current);
        if (chart) {
          chart.destroy();
        }
      }
      if (topFeaturesRef.current) {
        const chart = Chart.getChart(topFeaturesRef.current);
        if (chart) {
          chart.destroy();
        }
      }
    };
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
      <motion.div 
        className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow-md p-5"
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        custom={1}
        whileHover={{ boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.1), 0 8px 10px -6px rgba(59, 130, 246, 0.1)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Activité des utilisateurs</h3>
          <div className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium rounded-full px-3 py-1">
            Cette semaine
          </div>
        </div>
        <div className="h-72">
          <canvas ref={userChartRef}></canvas>
        </div>
      </motion.div>
      
      <motion.div 
        className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-5"
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        custom={2}
        whileHover={{ boxShadow: "0 10px 25px -5px rgba(139, 92, 246, 0.1), 0 8px 10px -6px rgba(139, 92, 246, 0.1)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Distribution des appels</h3>
          <div className="bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-xs font-medium rounded-full px-3 py-1">
            Aujourd'hui
          </div>
        </div>
        <div className="h-64 flex items-center justify-center">
          <canvas ref={callsChartRef}></canvas>
        </div>
        <div className="text-center mt-3">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Total des appels: <span className="font-semibold text-gray-700 dark:text-gray-300">{stats.calls.today}</span>
          </p>
        </div>
      </motion.div>

      <motion.div 
        className="lg:col-span-3 bg-white dark:bg-gray-800 rounded-lg shadow-md p-5"
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        custom={3}
        whileHover={{ boxShadow: "0 10px 25px -5px rgba(16, 185, 129, 0.1), 0 8px 10px -6px rgba(16, 185, 129, 0.1)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Fonctionnalités les plus utilisées</h3>
          <div className="bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 text-xs font-medium rounded-full px-3 py-1">
            Ce mois-ci
          </div>
        </div>
        <div className="h-64">
          <canvas ref={topFeaturesRef}></canvas>
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardCharts;
