'use client';

import Link from 'next/link';
import Layout from '@/components/Layout';
import { motion, useScroll, useSpring } from 'framer-motion';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function Home() {
  const { scrollYProgress } = useScroll();
  useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const categories = [
    { name: 'Appetizers', icon: '🥗', description: 'Start your meal right', color: 'from-green-400 to-emerald-500' },
    { name: 'Main Courses', icon: '🍖', description: 'Hearty and delicious', color: 'from-red-400 to-orange-500' },
    { name: 'Desserts', icon: '🍰', description: 'Sweet endings', color: 'from-pink-400 to-rose-500' },
    { name: 'Beverages', icon: '🥤', description: 'Refreshing drinks', color: 'from-blue-400 to-cyan-500' },
  ];

  const slides = [
    { id: 1, src: '/image1.jpg', alt: 'Delicious Pizza' },
    { id: 2, src: '/image2.jpg', alt: 'Authentic Indian Thali' },
    { id: 3, src: '/image3.jpg', alt: 'South Indian Specialties' },
  ];

  // Animation variants with proper TypeScript types
  const containerVariants = {
    hidden: { opacity: 0 as const },
    visible: {
      opacity: 1 as const,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0 as const, y: 50, scale: 0.9 as const },
    visible: (i: number) => ({
      opacity: 1 as const,
      y: 0,
      scale: 1 as const,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 15,
        delay: i * 0.1,
      }
    })
  };

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut" as const
      }
    }
  };

  return (
    <Layout>
      {/* Hero Section with Carousel */}
      <section className="relative py-20 bg-gradient-to-b from-orange-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-hidden">
        {/* Animated background elements */}
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-orange-200 rounded-full blur-3xl opacity-30 dark:bg-orange-900"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
            y: [0, -20, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-40 h-40 bg-yellow-200 rounded-full blur-3xl opacity-30 dark:bg-yellow-900"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
            y: [0, 20, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Carousel with enhanced animations */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Carousel className="w-full h-[60vh] mb-12 rounded-3xl overflow-hidden shadow-2xl">
              <CarouselContent>
                {slides.map((slide, index) => (
                  <CarouselItem key={slide.id} className="w-full h-[60vh]">
                    <motion.div
                      className="relative w-full h-full"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        priority={slide.id === 1}
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-center justify-center">
                        <motion.div
                          initial={{ opacity: 0, y: 50 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.8, delay: 0.3 }}
                          className="text-center"
                        >
                          <motion.h2
                            className="text-3xl md:text-6xl font-bold text-white drop-shadow-2xl mb-4"
                            animate={{ scale: [1, 1.02, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            {slide.alt}
                          </motion.h2>
                          <motion.div
                            className="w-24 h-1 bg-orange-500 mx-auto rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: 96 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 bg-orange-500/80 hover:bg-orange-600 text-white rounded-full shadow-lg dark:bg-orange-400/80 dark:hover:bg-orange-500 transition-all hover:scale-110" />
              <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 bg-orange-500/80 hover:bg-orange-600 text-white rounded-full shadow-lg dark:bg-orange-400/80 dark:hover:bg-orange-500 transition-all hover:scale-110" />
            </Carousel>
          </motion.div>

          {/* Hero Text with enhanced animations */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center"
          >
            <motion.h1
              className="text-4xl md:text-6xl font-extrabold mb-6 text-gray-900 dark:text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Welcome to{' '}
              <motion.span
                className="text-orange-600 dark:text-orange-400 inline-block"
                animate={{ 
                  textShadow: [
                    "0 0 20px rgba(251, 146, 60, 0.3)",
                    "0 0 30px rgba(251, 146, 60, 0.5)",
                    "0 0 20px rgba(251, 146, 60, 0.3)"
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Foodie Hub
              </motion.span>
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl mb-8 max-w-3xl mx-auto text-gray-600 dark:text-gray-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              A modern, delightful ordering experience with chef-crafted dishes
            </motion.p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              <Link
                href="/menu"
                className="inline-block px-8 py-4 rounded-xl text-lg font-semibold bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg hover:shadow-xl transition-all relative overflow-hidden group"
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-orange-500 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity"
                />
                <span className="relative z-10">View Our Menu</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Categories Section with stagger animation */}
      <section className="py-16 bg-gradient-to-r from-orange-50 via-white to-orange-50 dark:from-gray-800 dark:via-gray-900 dark:to-gray-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.h2
              className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Our Menu Categories
            </motion.h2>
            <motion.p
              className="text-lg max-w-2xl mx-auto text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Discover our diverse selection of culinary delights
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                custom={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.08,
                  rotate: [0, -2, 2, 0],
                  transition: { duration: 0.3 }
                }}
                className="relative p-8 rounded-2xl text-center bg-white border border-orange-100 shadow-lg hover:shadow-2xl transition-all cursor-pointer dark:bg-gray-800 dark:border-gray-700 group overflow-hidden"
              >
                {/* Gradient overlay on hover */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  initial={{ scale: 0, borderRadius: "50%" }}
                  whileHover={{ scale: 2 }}
                  transition={{ duration: 0.5 }}
                />
                
                <motion.div
                  className="text-6xl mb-4 inline-block"
                  animate={floatingVariants.animate}
                  transition={{ delay: index * 0.2, ...floatingVariants.animate.transition }}
                >
                  {category.icon}
                </motion.div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white relative z-10">
                  {category.name}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 relative z-10">
                  {category.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section with parallax effect */}
      <section className="py-16 bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-black relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.h2
              className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Why Choose Us?
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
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
                custom={i}
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  transition: { type: "spring", stiffness: 300 }
                }}
                className="text-center p-8 rounded-2xl bg-white border border-orange-100 shadow-lg hover:shadow-2xl transition-all dark:bg-gray-800 dark:border-gray-700 relative overflow-hidden group"
              >
                <motion.div
                  className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-orange-600"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.2 }}
                  style={{ transformOrigin: "left" }}
                />
                <motion.div
                  className="text-6xl mb-4 inline-block"
                  whileHover={{ 
                    rotate: [0, -10, 10, -10, 0],
                    scale: [1, 1.1, 1.1, 1.1, 1]
                  }}
                  transition={{ duration: 0.5 }}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section with magnetic button effect */}
      <section className="py-20 bg-gradient-to-b from-white via-orange-50 to-orange-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
        {/* Animated particles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-orange-400 rounded-full opacity-20"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + i * 10}%`
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2
              className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: "spring" }}
            >
              Ready to Order?
            </motion.h2>
            <motion.p
              className="text-lg mb-8 max-w-2xl mx-auto text-gray-600 dark:text-gray-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Browse our menu and place your order for a delicious meal
            </motion.p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link
                href="/menu"
                className="inline-block px-10 py-5 rounded-2xl text-lg font-bold bg-gradient-to-r from-orange-600 via-orange-500 to-orange-600 text-white shadow-2xl hover:shadow-orange-500/50 transition-all duration-500 relative group overflow-hidden"
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "0%" }}
                  transition={{ duration: 0.5 }}
                />
                <span className="relative z-10 flex items-center gap-2">
                  Order Now
                  <motion.span
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}