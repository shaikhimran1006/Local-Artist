import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';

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

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency,
    }).format(price);
  };

  const getRandomRating = () => {
    return (4.2 + Math.random() * 0.8).toFixed(1);
  };

  const getRandomReviews = () => {
    return Math.floor(Math.random() * 200) + 50;
  };

  return (
    <motion.div
      className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 h-full flex flex-col"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <Link href={`/products/${product.slug}`} className="flex-1 flex flex-col">
        {/* Image Container - Fixed aspect ratio */}
        <div className="relative aspect-product w-full overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
          {/* AI Enhancement Badge */}
          <div className="absolute top-3 left-3 z-20">
            <motion.span
              className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              🤖 AI Enhanced
            </motion.span>
          </div>

          {/* Stock Badge */}
          {product.stock < 5 && (
            <div className="absolute top-3 right-3 z-20">
              <motion.span
                className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-2 py-1 rounded-full text-xs font-bold shadow-lg"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🔥 Only {product.stock} left!
              </motion.span>
            </div>
          )}

          {/* Image */}
          <div className="relative w-full h-full">
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="text-5xl"
                  animate={{
                    rotateY: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {index % 3 === 0 ? '🏺' : index % 3 === 1 ? '🧶' : '🎨'}
                </motion.div>
              </div>
            )}

            <Image
              src={product.images[0] || '/images/placeholder.jpg'}
              alt={product.title}
              fill
              className={`object-cover transition-all duration-500 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              onLoadingComplete={() => setImageLoaded(true)}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

            {/* Quick Actions */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
              <motion.div
                className="flex gap-2"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <motion.button
                  className="bg-white bg-opacity-90 backdrop-blur-sm text-gray-800 p-2 rounded-full shadow-lg hover:bg-opacity-100 transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  👁️
                </motion.button>
                <motion.button
                  className="bg-white bg-opacity-90 backdrop-blur-sm text-gray-800 p-2 rounded-full shadow-lg hover:bg-opacity-100 transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsWishlisted(!isWishlisted);
                  }}
                >
                  {isWishlisted ? '❤️' : '🤍'}
                </motion.button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Content - Consistent padding and spacing */}
        <div className="card-padding flex-1 flex flex-col">
          {/* Rating */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center">
              <div className="flex text-yellow-500 text-sm mr-2">
                ⭐⭐⭐⭐⭐
              </div>
              <span className="text-gray-600 text-xs">
                {getRandomRating()} ({getRandomReviews()})
              </span>
            </div>
            <span className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-800 px-2 py-1 rounded-full text-xs font-semibold">
              {product.category}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors duration-300 line-clamp-2 flex-shrink-0">
            {product.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-2 flex-1">
            {product.shortDescription}
          </p>

          {/* Price and CTA */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1">
              <span className="text-xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {formatPrice(product.price, product.currency)}
              </span>
              <div className="text-xs text-gray-500">Free Shipping</div>
            </div>

            <motion.button
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-2 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex-shrink-0"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => e.preventDefault()}
            >
              🛒 Add
            </motion.button>
          </div>

          {/* AI Features */}
          <div className="pt-3 border-t border-gray-100">
            <div className="flex flex-wrap gap-1.5">
              <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                🔮 AR Preview
              </span>
              <span className="bg-green-50 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                🎨 AI Story
              </span>
              <span className="bg-purple-50 text-purple-700 px-2 py-1 rounded-full text-xs font-medium">
                📱 3D View
              </span>
            </div>
          </div>
        </div>
      </Link>

      {/* Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl pointer-events-none"></div>

      {/* Wishlist Button (Outside Link) */}
      <motion.button
        className="absolute top-3 right-3 z-30 bg-white bg-opacity-80 backdrop-blur-sm text-gray-600 hover:text-red-500 p-2 rounded-full shadow-lg transition-all duration-200"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={(e) => {
          e.preventDefault();
          setIsWishlisted(!isWishlisted);
        }}
      >
        <motion.div
          animate={{ scale: isWishlisted ? [1, 1.3, 1] : 1 }}
          transition={{ duration: 0.3 }}
        >
          {isWishlisted ? '❤️' : '🤍'}
        </motion.div>
      </motion.button>
    </motion.div>
  );
};

export default ProductCard;