'use client';

import Link from 'next/link';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function Home() {
  const categories = [
    { name: 'Appetizers', icon: '🥗', description: 'Start your meal right' },
    { name: 'Main Courses', icon: '🍖', description: 'Hearty and delicious' },
    { name: 'Desserts', icon: '🍰', description: 'Sweet endings' },
    { name: 'Beverages', icon: '🥤', description: 'Refreshing drinks' },
  ];

  const slides = [
    { id: 1, src: '/image1.jpg', alt: 'Delicious Pizza' },
    { id: 2, src: '/image2.jpg', alt: 'Authentic Indian Thali' },
    { id: 3, src: '/image3.jpg', alt: 'South Indian Specialties' },
  ];

  return (
    <Layout>
      {/* Hero Section with Carousel */}
      <section className="relative py-20 bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Carousel */}
          <Carousel className="w-full h-[60vh] mb-12 rounded-3xl overflow-hidden shadow-2xl">
            <CarouselContent>
              {slides.map((slide) => (
                <CarouselItem key={slide.id} className="w-full h-[60vh]">
                  <div className="relative w-full h-full">
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      priority={slide.id === 1}
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-3xl md:text-5xl font-bold text-white drop-shadow-2xl text-center"
                      >
                        {slide.alt}
                      </motion.h2>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 bg-orange-500/80 hover:bg-orange-600 text-white rounded-full shadow-lg dark:bg-orange-400/80 dark:hover:bg-orange-500" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 bg-orange-500/80 hover:bg-orange-600 text-white rounded-full shadow-lg dark:bg-orange-400/80 dark:hover:bg-orange-500" />
          </Carousel>

          {/* Hero Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-gray-900 dark:text-white">
              Welcome to <span className="text-orange-600 dark:text-orange-400">Foodie Hub</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-gray-600 dark:text-gray-300">
              A modern, delightful ordering experience with chef-crafted dishes
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/menu"
                className="inline-block px-8 py-4 rounded-xl text-lg font-semibold bg-orange-600 text-white shadow-lg hover:bg-orange-700 transition dark:bg-orange-500 dark:hover:bg-orange-600"
              >
                View Our Menu
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gradient-to-r from-orange-50 via-white to-orange-50 dark:from-gray-800 dark:via-gray-900 dark:to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Our Menu Categories
            </h2>
            <p className="text-lg max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
              Discover our diverse selection of culinary delights
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="p-6 rounded-2xl text-center bg-white border border-orange-100 shadow-md hover:shadow-lg transition dark:bg-gray-800 dark:border-gray-700"
              >
                <div className="text-5xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {category.name}
                </h3>
                <p className="text-gray-500 dark:text-gray-400">{category.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-orange-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Why Choose Us?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🍽️',
                title: 'Fresh Ingredients',
                desc: 'We use only the freshest, highest quality ingredients in all our dishes.',
              },
              {
                icon: '👨‍🍳',
                title: 'Expert Chefs',
                desc: 'Our experienced chefs bring years of culinary expertise to every dish.',
              },
              {
                icon: '⚡',
                title: 'Fast Service',
                desc: 'Quick and efficient service to ensure you have a great dining experience.',
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white border border-orange-100 shadow-md hover:shadow-lg transition dark:bg-gray-800 dark:border-gray-700"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-b from-white to-orange-50 dark:from-gray-900 dark:to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white">
              Ready to Order?
            </h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto text-gray-600 dark:text-gray-400">
              Browse our menu and place your order for a delicious meal
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/menu"
                className="inline-block px-8 py-4 rounded-xl text-lg font-semibold bg-orange-600 text-white shadow-lg hover:bg-orange-700 transition dark:bg-orange-500 dark:hover:bg-orange-600"
              >
                Order Now
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
