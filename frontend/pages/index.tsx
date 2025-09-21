import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductList from '../components/ProductList';
import { productAPI } from '../services/api';

interface Product {
  id: string;
  title: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  price: number;
  currency: string;
  images: string[];
  artisanId: string;
  category: string;
  createdAt: string;
  stock: number;
}

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Fetch products from API
    const fetchProducts = async () => {
      try {
        const products = await productAPI.getAll();
        // Use first 3 products as featured
        setFeaturedProducts(products.slice(0, 3));
      } catch (error) {
        console.error('Failed to fetch products:', error);
        // Fallback to empty array if API fails
        setFeaturedProducts([]);
      }
    };

    fetchProducts();
  }, []);

  return (
    <>
      <Head>
        <title>Stan It Care - Empowering Indian Artisans</title>
        <meta name="description" content="Connect with authentic Indian artisans and discover handcrafted products with stories." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header />

      <main>
        {/* Hero Section - Stunning Design */}
        <section className="relative min-h-screen bg-gradient-to-br from-orange-50 via-purple-50 to-pink-50 overflow-hidden">
          {/* Animated Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-10 w-64 h-64 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
            <div className="absolute top-40 right-10 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-1000"></div>
            <div className="absolute -bottom-8 left-20 w-64 h-64 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
          </div>

          <div className="relative max-w-7xl mx-auto container-padding section-spacing">
            <div className="grid-hero min-h-[80vh]">
              {/* Left Content */}
              <div className="text-center lg:text-left space-component">
                <motion.div
                  className="inline-block mb-4"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="bg-gradient-to-r from-orange-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    🎨 Powered by AI & Tradition
                  </span>
                </motion.div>

                <motion.h1
                  className="text-responsive-xl font-black text-gray-900 mb-6 leading-tight"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  Empowering
                  <br />
                  <span className="bg-gradient-to-r from-orange-600 via-red-500 to-purple-600 bg-clip-text text-transparent">
                    Indian Artisans
                  </span>
                  <br />
                  <span className="text-responsive-lg text-gray-700">with AI Magic ✨</span>
                </motion.h1>

                <motion.p
                  className="text-responsive-sm text-gray-600 mb-8 max-w-2xl leading-relaxed"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  Discover authentic handcrafted products enhanced by cutting-edge AI.
                  Every purchase supports traditional craftsmanship while embracing innovation.
                </motion.p>

                <motion.div
                  className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <Link
                    href="/products"
                    className="group relative bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold text-lg px-8 py-4 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      🛍️ Explore Products
                      <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </Link>
                  <Link
                    href="/studio"
                    className="group bg-white text-gray-800 font-bold text-lg px-8 py-4 rounded-full shadow-xl hover:shadow-2xl border-2 border-gray-200 hover:border-orange-300 transform hover:scale-105 transition-all duration-300"
                  >
                    <span className="flex items-center justify-center">
                      🚀 Try AI Studio
                      <svg className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </span>
                  </Link>
                </motion.div>

                {/* Stats */}
                <motion.div
                  className="flex flex-wrap gap-6 justify-center lg:justify-start"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-black text-orange-600">1000+</div>
                    <div className="text-gray-600 font-medium">Artisans</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-black text-purple-600">5000+</div>
                    <div className="text-gray-600 font-medium">Products</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-black text-pink-600">100%</div>
                    <div className="text-gray-600 font-medium">Authentic</div>
                  </div>
                </motion.div>
              </div>

              {/* Right Content - Interactive 3D-like Cards */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <div className="relative w-full h-80 lg:h-96">
                  {/* Floating Product Cards - Consistent sizing */}
                  <motion.div
                    className="absolute top-0 right-0 w-40 h-52 sm:w-44 sm:h-56 bg-white rounded-2xl shadow-2xl p-3 transform rotate-6 hover:rotate-3 transition-transform duration-300 cursor-pointer"
                    whileHover={{ scale: 1.05, rotate: 3 }}
                    animate={{
                      y: [0, -10, 0],
                      rotate: [6, 8, 6]
                    }}
                    transition={{
                      y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                      rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    }}
                  >
                    <div className="w-full aspect-square bg-gradient-to-br from-orange-200 to-pink-200 rounded-xl mb-2 flex items-center justify-center">
                      <span className="text-2xl sm:text-3xl">🏺</span>
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm mb-1">Ceramic Vase</h3>
                    <p className="text-gray-600 text-xs mb-2">Handcrafted pottery</p>
                    <div className="flex justify-between items-center">
                      <span className="font-black text-orange-600 text-sm">₹2,500</span>
                      <span className="text-yellow-500 text-xs">⭐ 4.9</span>
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute bottom-0 left-0 w-40 h-52 sm:w-44 sm:h-56 bg-white rounded-2xl shadow-2xl p-3 transform -rotate-6 hover:-rotate-3 transition-transform duration-300 cursor-pointer"
                    whileHover={{ scale: 1.05, rotate: -3 }}
                    animate={{
                      y: [0, 10, 0],
                      rotate: [-6, -8, -6]
                    }}
                    transition={{
                      y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
                      rotate: { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
                    }}
                  >
                    <div className="w-full aspect-square bg-gradient-to-br from-purple-200 to-blue-200 rounded-xl mb-2 flex items-center justify-center">
                      <span className="text-2xl sm:text-3xl">🧶</span>
                    </div>
                    <h3 className="font-bold text-gray-800 text-sm mb-1">Silk Saree</h3>
                    <p className="text-gray-600 text-xs mb-2">Traditional weaving</p>
                    <div className="flex justify-between items-center">
                      <span className="font-black text-purple-600 text-sm">₹15,000</span>
                      <span className="text-yellow-500 text-xs">⭐ 5.0</span>
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-60 sm:w-52 sm:h-64 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl p-4 z-10"
                    whileHover={{ scale: 1.05 }}
                    animate={{
                      y: [0, -5, 0],
                    }}
                    transition={{
                      y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" }
                    }}
                  >
                    <div className="w-full aspect-square bg-gradient-to-br from-green-200 to-yellow-200 rounded-xl mb-3 flex items-center justify-center">
                      <span className="text-3xl sm:text-4xl">🎨</span>
                    </div>
                    <h3 className="font-bold text-gray-800 mb-2">Madhubani Painting</h3>
                    <p className="text-gray-600 text-sm mb-3">Traditional folk art</p>
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-black text-green-600 text-lg">₹8,500</span>
                      <span className="text-yellow-500 text-sm">⭐ 4.8</span>
                    </div>
                    <div className="w-full bg-gradient-to-r from-green-500 to-yellow-500 text-white text-center py-2 rounded-full text-sm font-semibold">
                      AI Enhanced
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
            </div>
          </motion.div>
        </section>

        {/* Features Section - Revolutionary Design */}
        <section className="section-spacing bg-white relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-pattern"></div>
          </div>

          <div className="relative max-w-7xl mx-auto container-padding">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-block mb-4">
                <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-bold">
                  🚀 Revolutionary Features
                </span>
              </div>
              <h2 className="text-responsive-lg font-black text-gray-900 mb-6">
                Why Choose
                <span className="bg-gradient-to-r from-orange-600 to-purple-600 bg-clip-text text-transparent"> Stan It Care</span>?
              </h2>
              <p className="text-responsive-sm text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Connecting authentic craftsmanship with cutting-edge AI technology
              </p>
            </motion.div>

            <div className="grid-features">
              {/* Feature 1 - AI Enhanced */}
              <motion.div
                className="group relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="relative bg-gradient-to-br from-orange-50 to-red-50 card-padding rounded-2xl shadow-xl group-hover:shadow-2xl transition-all duration-300 overflow-hidden h-full">
                  {/* Animated background element */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-orange-200 to-red-200 rounded-full -translate-y-12 translate-x-12 group-hover:scale-150 transition-transform duration-500"></div>

                  <div className="relative z-10 space-component">
                    <motion.div
                      className="bg-gradient-to-br from-orange-500 to-red-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <span className="text-2xl">🎨</span>
                    </motion.div>
                    <h3 className="text-xl font-black text-gray-900 mb-4 text-center">
                      AI-Enhanced Craftsmanship
                    </h3>
                    <p className="text-gray-600 text-center leading-relaxed mb-4">
                      Every product is enhanced with AI-generated content, 3D previews, and
                      personalized recommendations while preserving traditional techniques.
                    </p>
                    <div className="flex justify-center">
                      <span className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-semibold">
                        🤖 AI Powered
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Feature 2 - Stories */}
              <motion.div
                className="group relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="relative bg-gradient-to-br from-purple-50 to-blue-50 card-padding rounded-2xl shadow-xl group-hover:shadow-2xl transition-all duration-300 overflow-hidden h-full">
                  {/* Animated background element */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-200 to-blue-200 rounded-full -translate-y-12 translate-x-12 group-hover:scale-150 transition-transform duration-500"></div>

                  <div className="relative z-10 space-component">
                    <motion.div
                      className="bg-gradient-to-br from-purple-500 to-blue-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <span className="text-2xl">📖</span>
                    </motion.div>
                    <h3 className="text-xl font-black text-gray-900 mb-4 text-center">
                      Stories That Inspire
                    </h3>
                    <p className="text-gray-600 text-center leading-relaxed mb-4">
                      Immerse yourself in the rich stories of artisans, their heritage,
                      and the cultural significance behind each masterpiece.
                    </p>
                    <div className="flex justify-center">
                      <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold">
                        ❤️ Heart & Soul
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Feature 3 - Modern Experience */}
              <motion.div
                className="group relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="relative bg-gradient-to-br from-green-50 to-teal-50 card-padding rounded-2xl shadow-xl group-hover:shadow-2xl transition-all duration-300 overflow-hidden h-full">
                  {/* Animated background element */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-green-200 to-teal-200 rounded-full -translate-y-12 translate-x-12 group-hover:scale-150 transition-transform duration-500"></div>

                  <div className="relative z-10 space-component">
                    <motion.div
                      className="bg-gradient-to-br from-green-500 to-teal-500 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <span className="text-2xl">🚀</span>
                    </motion.div>
                    <h3 className="text-xl font-black text-gray-900 mb-4 text-center">
                      Future-Ready Experience
                    </h3>
                    <p className="text-gray-600 text-center leading-relaxed mb-4">
                      Experience products through AR previews, virtual try-ons, and
                      AI-generated variations before making your purchase.
                    </p>
                    <div className="flex justify-center">
                      <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold">
                        🔮 Next-Gen
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Additional Features Row */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-yellow-50 hover:to-orange-50 transition-colors duration-300">
                <div className="text-3xl mb-3">⚡</div>
                <h4 className="font-bold text-gray-900 mb-2">Lightning Fast</h4>
                <p className="text-gray-600 text-sm">AI-powered instant search and recommendations</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 transition-colors duration-300">
                <div className="text-3xl mb-3">🔒</div>
                <h4 className="font-bold text-gray-900 mb-2">100% Secure</h4>
                <p className="text-gray-600 text-sm">Bank-grade security for all transactions</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-green-50 hover:to-teal-50 transition-colors duration-300">
                <div className="text-3xl mb-3">🌍</div>
                <h4 className="font-bold text-gray-900 mb-2">Global Reach</h4>
                <p className="text-gray-600 text-sm">Connecting artisans with worldwide customers</p>
              </div>
              <div className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-gradient-to-br hover:from-pink-50 hover:to-red-50 transition-colors duration-300">
                <div className="text-3xl mb-3">💝</div>
                <h4 className="font-bold text-gray-900 mb-2">Fair Trade</h4>
                <p className="text-gray-600 text-sm">Ensuring fair compensation for all artisans</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Featured Products Section - Next Level Design */}
        <section className="py-20 bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900 relative overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="inline-block mb-4">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-6 py-2 rounded-full text-sm font-bold">
                  ⭐ Premium Collection
                </span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6">
                Featured
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent"> Masterpieces</span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                Discover our curated collection of exceptional AI-enhanced handcrafted items
              </p>
            </motion.div>

            {featuredProducts.length > 0 && (
              <div className="grid-products mb-12">
                {featuredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    className="group relative"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10 }}
                  >
                    <Link href={`/products/${product.slug}`}>
                      <div className="relative bg-white rounded-2xl overflow-hidden shadow-2xl group-hover:shadow-3xl transition-all duration-500 transform group-hover:scale-105 h-full flex flex-col">
                        {/* Image Container */}
                        <div className="relative aspect-product w-full bg-gradient-to-br from-purple-200 via-pink-200 to-orange-200 flex items-center justify-center overflow-hidden">
                          {/* AI Badge */}
                          <div className="absolute top-3 right-3 z-10">
                            <span className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                              🤖 AI Enhanced
                            </span>
                          </div>

                          {/* Placeholder with gradient */}
                          <div className="absolute inset-0 bg-gradient-to-br from-purple-300 via-pink-300 to-orange-300 opacity-50"></div>
                          <motion.div
                            className="relative z-10 text-4xl sm:text-5xl"
                            animate={{
                              rotateY: [0, 360],
                              scale: [1, 1.1, 1]
                            }}
                            transition={{
                              duration: 6,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          >
                            {index === 0 ? '🏺' : index === 1 ? '🧶' : '🎨'}
                          </motion.div>

                          {/* Hover overlay */}
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                            <motion.div
                              className="text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                              whileHover={{ scale: 1.1 }}
                            >
                              <div className="bg-white bg-opacity-20 backdrop-blur-sm px-6 py-3 rounded-full">
                                👁️ Quick View
                              </div>
                            </motion.div>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="card-padding flex-1 flex flex-col">
                          {/* Rating */}
                          <div className="flex items-center mb-3">
                            <div className="flex text-yellow-500 text-sm">
                              ⭐⭐⭐⭐⭐
                            </div>
                            <span className="text-gray-600 text-sm ml-2">(4.9)</span>
                          </div>

                          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-300 flex-shrink-0">
                            {product.title}
                          </h3>
                          <p className="text-gray-600 text-sm mb-4 leading-relaxed flex-1">
                            {product.shortDescription}
                          </p>

                          {/* Price and Category */}
                          <div className="flex justify-between items-center mb-4">
                            <div className="flex-1">
                              <span className="text-2xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                ₹{product.price.toLocaleString()}
                              </span>
                              <div className="text-xs text-gray-500">Free Shipping</div>
                            </div>
                            <span className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
                              {product.category}
                            </span>
                          </div>

                          {/* Action Buttons */}
                          <div className="flex gap-3">
                            <button className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 px-4 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105">
                              🛒 Add to Cart
                            </button>
                            <button className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 px-4 rounded-xl transition-all duration-300">
                              ❤️
                            </button>
                          </div>
                        </div>

                        {/* Glow effect */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl"></div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Enhanced CTA */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <Link
                href="/products"
                className="group inline-flex items-center bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-black font-black text-lg px-12 py-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300"
              >
                <span className="mr-3">🎯 Explore All Masterpieces</span>
                <motion.div
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.div>
              </Link>

              <div className="mt-6 flex flex-wrap gap-4 justify-center">
                <span className="bg-white bg-opacity-10 text-white px-4 py-2 rounded-full text-sm">
                  🚚 Free Worldwide Shipping
                </span>
                <span className="bg-white bg-opacity-10 text-white px-4 py-2 rounded-full text-sm">
                  🔄 30-Day Returns
                </span>
                <span className="bg-white bg-opacity-10 text-white px-4 py-2 rounded-full text-sm">
                  ✅ Authenticity Guaranteed
                </span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Call to Action Section - Mind-Blowing Design */}
        <section className="relative py-20 overflow-hidden">
          {/* Animated Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600">
            <div className="absolute inset-0 bg-black bg-opacity-20"></div>
          </div>

          {/* Floating Elements */}
          <div className="absolute inset-0">
            <motion.div
              className="absolute top-20 left-10 w-20 h-20 bg-white bg-opacity-20 rounded-full"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 180, 360]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            ></motion.div>
            <motion.div
              className="absolute bottom-20 right-10 w-16 h-16 bg-yellow-400 bg-opacity-30 rounded-full"
              animate={{
                y: [0, 20, 0],
                x: [0, -10, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            ></motion.div>
            <motion.div
              className="absolute top-1/2 right-20 w-12 h-12 bg-green-400 bg-opacity-30 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                rotate: [0, -180, -360]
              }}
              transition={{
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            ></motion.div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <motion.div
                className="text-center lg:text-left"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="inline-block mb-6">
                  <span className="bg-white bg-opacity-20 text-white px-6 py-3 rounded-full text-sm font-bold backdrop-blur-sm">
                    🌟 Join the Revolution
                  </span>
                </div>

                <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                  Are You An
                  <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                    Artisan
                  </span>
                  ?
                </h2>
                <p className="text-xl md:text-2xl text-white text-opacity-90 mb-8 leading-relaxed">
                  Join our revolutionary platform and share your craft with the world using cutting-edge AI technology.
                  Transform your art into digital experiences that inspire millions.
                </p>

                {/* Benefits */}
                <div className="space-y-4 mb-8">
                  <motion.div
                    className="flex items-center text-white text-lg"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="bg-green-500 rounded-full w-6 h-6 flex items-center justify-center mr-4 flex-shrink-0">
                      ✓
                    </div>
                    <span>AI-powered marketing for your products</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center text-white text-lg"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <div className="bg-green-500 rounded-full w-6 h-6 flex items-center justify-center mr-4 flex-shrink-0">
                      ✓
                    </div>
                    <span>Global reach with zero commission first month</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center text-white text-lg"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <div className="bg-green-500 rounded-full w-6 h-6 flex items-center justify-center mr-4 flex-shrink-0">
                      ✓
                    </div>
                    <span>Professional tools and analytics dashboard</span>
                  </motion.div>
                </div>

                <motion.div
                  className="flex flex-col sm:flex-row gap-4"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <Link
                    href="/artisans/onboard"
                    className="group bg-white text-purple-600 hover:text-purple-700 font-black text-lg px-10 py-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
                  >
                    <span className="mr-3">🚀 Start Your Journey</span>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.div>
                  </Link>
                  <button className="group bg-transparent border-2 border-white text-white hover:bg-white hover:text-purple-600 font-bold text-lg px-10 py-4 rounded-full transition-all duration-300 transform hover:scale-105">
                    📞 Schedule Call
                  </button>
                </motion.div>
              </motion.div>

              {/* Right Content - Interactive 3D Elements */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                viewport={{ once: true }}
              >
                <div className="relative w-full h-96 lg:h-[500px]">
                  {/* Central Dashboard Preview */}
                  <motion.div
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-48 bg-white rounded-2xl shadow-2xl p-6 z-10"
                    whileHover={{ scale: 1.05 }}
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                    }}
                  >
                    <div className="mb-4">
                      <h3 className="font-bold text-gray-800 text-lg mb-2">Artisan Dashboard</h3>
                      <div className="flex items-center text-sm text-gray-600">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                        Live Analytics
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Sales Today</span>
                        <span className="font-bold text-green-600">₹15,240</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Orders</span>
                        <span className="font-bold text-blue-600">23</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <motion.div
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: "75%" }}
                          transition={{ duration: 2, delay: 1 }}
                        ></motion.div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Floating Success Stories */}
                  <motion.div
                    className="absolute top-0 right-0 w-48 h-32 bg-green-100 rounded-2xl shadow-xl p-4 transform rotate-12 hover:rotate-6 transition-transform duration-300"
                    whileHover={{ scale: 1.05 }}
                    animate={{
                      y: [0, -15, 0],
                      rotate: [12, 15, 12]
                    }}
                    transition={{
                      y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                      rotate: { duration: 5, repeat: Infinity, ease: "easeInOut" }
                    }}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">📈</div>
                      <div className="font-bold text-green-800 text-sm">300% Increase</div>
                      <div className="text-green-600 text-xs">in artisan income</div>
                    </div>
                  </motion.div>

                  <motion.div
                    className="absolute bottom-0 left-0 w-48 h-32 bg-blue-100 rounded-2xl shadow-xl p-4 transform -rotate-12 hover:-rotate-6 transition-transform duration-300"
                    whileHover={{ scale: 1.05 }}
                    animate={{
                      y: [0, 15, 0],
                      rotate: [-12, -15, -12]
                    }}
                    transition={{
                      y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" },
                      rotate: { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
                    }}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">🌍</div>
                      <div className="font-bold text-blue-800 text-sm">50+ Countries</div>
                      <div className="text-blue-600 text-xs">shipping worldwide</div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Bottom Stats */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-white border-opacity-20"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="text-center text-white">
                <motion.div
                  className="text-4xl font-black mb-2"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  1000+
                </motion.div>
                <div className="text-white text-opacity-80">Happy Artisans</div>
              </div>
              <div className="text-center text-white">
                <motion.div
                  className="text-4xl font-black mb-2"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                  viewport={{ once: true }}
                >
                  ₹10Cr+
                </motion.div>
                <div className="text-white text-opacity-80">Revenue Generated</div>
              </div>
              <div className="text-center text-white">
                <motion.div
                  className="text-4xl font-black mb-2"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  99.9%
                </motion.div>
                <div className="text-white text-opacity-80">Satisfaction Rate</div>
              </div>
              <div className="text-center text-white">
                <motion.div
                  className="text-4xl font-black mb-2"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 }}
                  viewport={{ once: true }}
                >
                  24/7
                </motion.div>
                <div className="text-white text-opacity-80">AI Support</div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}