import { useState, useEffect } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import dashboardData from '../../data/dashboard.json';
import ordersData from '../../data/orders.json';

interface Order {
  id: string;
  productId: string;
  productTitle: string;
  buyer: string;
  amount: number;
  currency: string;
  status: string;
  orderedAt: string;
}

interface DashboardData {
  totalSales: number;
  totalOrders: number;
  totalArtisans: number;
  monthlySales: { month: string; value: number }[];
}

export default function Dashboard() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setDashboard(dashboardData);
    setOrders(ordersData);
  }, []);

  const formatCurrency = (amount: number, currency: string = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency,
    }).format(amount);
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'delivered': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'shipped': return 'text-blue-600 bg-blue-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (!dashboard) {
    return (
      <>
        <Header />
        <main className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 flex items-center justify-center">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="w-20 h-20 border-4 border-purple-200 border-t-purple-600 rounded-full mx-auto mb-6"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <h3 className="text-xl font-bold text-gray-800 mb-2">Loading Your Dashboard</h3>
            <p className="text-gray-600">Preparing your analytics...</p>
          </motion.div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Head>
        <title>AI-Powered Dashboard - Stan It Care</title>
        <meta name="description" content="Revolutionary artisan dashboard with AI analytics, real-time insights, and intelligent business growth recommendations." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <Header />

      <main className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
        {/* Hero Header */}
        <section className="relative py-16 overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-32 h-32 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-1000"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-block mb-4">
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-bold">
                  🚀 AI-Powered Analytics
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-4">
                Your Business
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> Intelligence</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Track your success, optimize performance, and grow your artisan business with AI-driven insights
              </p>
            </motion.div>

            {/* Tab Navigation */}
            <motion.div
              className="flex justify-center mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white bg-opacity-80 backdrop-blur-lg rounded-2xl p-2 shadow-xl">
                <div className="flex space-x-2">
                  {[
                    { id: 'overview', label: '📊 Overview', icon: '📊' },
                    { id: 'analytics', label: '📈 Analytics', icon: '📈' },
                    { id: 'orders', label: '🛍️ Orders', icon: '🛍️' },
                    { id: 'ai-insights', label: '🤖 AI Insights', icon: '🤖' }
                  ].map((tab) => (
                    <motion.button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${activeTab === tab.id
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                          : 'text-gray-600 hover:text-purple-600 hover:bg-white hover:bg-opacity-50'
                        }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {tab.label}
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Dashboard Content */}
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Metrics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <motion.div
                className="relative bg-white bg-opacity-80 backdrop-blur-lg rounded-3xl p-6 shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-200 to-emerald-200 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 w-12 h-12 rounded-2xl flex items-center justify-center">
                      <span className="text-white text-xl">💰</span>
                    </div>
                    <div className="text-green-600 text-sm font-semibold">+12%</div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1">Total Revenue</h3>
                  <p className="text-3xl font-black text-gray-900 mb-2">
                    {formatCurrency(dashboard.totalSales)}
                  </p>
                  <p className="text-sm text-gray-600">This month</p>
                </div>
              </motion.div>

              <motion.div
                className="relative bg-white bg-opacity-80 backdrop-blur-lg rounded-3xl p-6 shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                whileHover={{ y: -5 }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 w-12 h-12 rounded-2xl flex items-center justify-center">
                      <span className="text-white text-xl">🛍️</span>
                    </div>
                    <div className="text-blue-600 text-sm font-semibold">+8%</div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1">Total Orders</h3>
                  <p className="text-3xl font-black text-gray-900 mb-2">
                    {dashboard.totalOrders.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600">Active orders</p>
                </div>
              </motion.div>

              <motion.div
                className="relative bg-white bg-opacity-80 backdrop-blur-lg rounded-3xl p-6 shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                whileHover={{ y: -5 }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-200 to-violet-200 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gradient-to-r from-purple-500 to-violet-500 w-12 h-12 rounded-2xl flex items-center justify-center">
                      <span className="text-white text-xl">👥</span>
                    </div>
                    <div className="text-purple-600 text-sm font-semibold">+15%</div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1">Active Artisans</h3>
                  <p className="text-3xl font-black text-gray-900 mb-2">
                    {dashboard.totalArtisans.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-600">Verified craftsmen</p>
                </div>
              </motion.div>

              <motion.div
                className="relative bg-white bg-opacity-80 backdrop-blur-lg rounded-3xl p-6 shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{ y: -5 }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-200 to-red-200 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 w-12 h-12 rounded-2xl flex items-center justify-center">
                      <span className="text-white text-xl">🤖</span>
                    </div>
                    <div className="text-orange-600 text-sm font-semibold">AI Powered</div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-800 mb-1">AI Score</h3>
                  <p className="text-3xl font-black text-gray-900 mb-2">
                    97.5%
                  </p>
                  <p className="text-sm text-gray-600">Performance rating</p>
                </div>
              </motion.div>
            </div>

            {/* Main Content Based on Active Tab */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* AI-Enhanced Sales Chart */}
                <motion.div
                  className="bg-white bg-opacity-80 backdrop-blur-lg rounded-3xl p-8 shadow-xl"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">
                      📈 Monthly Performance
                    </h3>
                    <div className="bg-gradient-to-r from-green-100 to-emerald-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                      🚀 Trending Up
                    </div>
                  </div>

                  <div className="space-y-6">
                    {dashboard.monthlySales.map((item, index) => (
                      <motion.div
                        key={item.month}
                        className="relative"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-lg font-semibold text-gray-800">{item.month}</span>
                          <span className="text-xl font-black text-purple-600">
                            {formatCurrency(item.value)}
                          </span>
                        </div>
                        <div className="relative">
                          <div className="bg-gray-200 rounded-full h-6 overflow-hidden">
                            <motion.div
                              className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 h-6 rounded-full shadow-lg"
                              initial={{ width: 0 }}
                              animate={{ width: `${(item.value / Math.max(...dashboard.monthlySales.map(s => s.value))) * 100}%` }}
                              transition={{ duration: 1, delay: 0.8 + index * 0.1, ease: "easeOut" }}
                            />
                          </div>
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 rounded-full opacity-50 blur"
                            initial={{ width: 0 }}
                            animate={{ width: `${(item.value / Math.max(...dashboard.monthlySales.map(s => s.value))) * 100}%` }}
                            transition={{ duration: 1, delay: 0.8 + index * 0.1, ease: "easeOut" }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* AI Insights Panel */}
                <motion.div
                  className="bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 rounded-3xl p-8 shadow-xl text-white overflow-hidden relative"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  {/* Floating Elements */}
                  <div className="absolute top-4 right-4 w-16 h-16 bg-white bg-opacity-20 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-4 left-4 w-12 h-12 bg-yellow-400 bg-opacity-30 rounded-full animate-pulse animation-delay-1000"></div>

                  <div className="relative z-10">
                    <div className="flex items-center mb-6">
                      <span className="text-3xl mr-3">🤖</span>
                      <h3 className="text-2xl font-bold">AI Business Insights</h3>
                    </div>

                    <div className="space-y-6">
                      <motion.div
                        className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                      >
                        <div className="flex items-center mb-3">
                          <span className="text-2xl mr-3">🎯</span>
                          <h4 className="text-lg font-bold">Optimization Tip</h4>
                        </div>
                        <p className="text-white text-opacity-90">
                          Your handcrafted jewelry category is performing 40% above average.
                          Consider expanding this product line for maximum growth.
                        </p>
                      </motion.div>

                      <motion.div
                        className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                      >
                        <div className="flex items-center mb-3">
                          <span className="text-2xl mr-3">⚡</span>
                          <h4 className="text-lg font-bold">Market Trend</h4>
                        </div>
                        <p className="text-white text-opacity-90">
                          AI predicts a 65% increase in demand for eco-friendly products.
                          Highlight your sustainable practices to boost sales.
                        </p>
                      </motion.div>

                      <motion.div
                        className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9 }}
                      >
                        <div className="flex items-center mb-3">
                          <span className="text-2xl mr-3">📱</span>
                          <h4 className="text-lg font-bold">Next Action</h4>
                        </div>
                        <p className="text-white text-opacity-90">
                          Schedule AI content generation for your top 5 products
                          to increase engagement by an estimated 45%.
                        </p>
                        <motion.button
                          className="mt-3 bg-white text-purple-600 font-bold py-2 px-6 rounded-full hover:bg-gray-100 transition-colors"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Take Action →
                        </motion.button>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}

            {/* Recent Activity */}
            <motion.div
              className="mt-12 bg-white bg-opacity-80 backdrop-blur-lg rounded-3xl p-8 shadow-xl"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-gray-900">
                  🔥 Recent Activity
                </h3>
                <div className="flex space-x-2">
                  <motion.button
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-2 px-6 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Export Data
                  </motion.button>
                  <motion.button
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-2 px-6 rounded-xl transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View All
                  </motion.button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {orders.slice(0, 6).map((order, index) => (
                  <motion.div
                    key={order.id}
                    className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-all duration-300"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    whileHover={{ y: -2 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl">🛍️</span>
                      <span className={`px-3 py-1 text-xs font-bold rounded-full ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2 line-clamp-1">
                      {order.productTitle}
                    </h4>
                    <p className="text-gray-600 text-sm mb-3">
                      {order.buyer}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-black text-purple-600">
                        {formatCurrency(order.amount, order.currency)}
                      </span>
                      <span className="text-gray-500 text-xs">
                        {new Date(order.orderedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}