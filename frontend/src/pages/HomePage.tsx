import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Clock,
  Users,
  Brain,
  Shield,
  Zap,
  Globe,
  ArrowRight,
  Star,
  Calendar,
  BarChart3,
  UserPlus,
} from "lucide-react";
import { motion } from "framer-motion";

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const floatAnimation = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const pulseAnimation = {
  animate: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const HomePage: React.FC = () => {
  const { t } = useTranslation();

  const features = [
    {
      icon: Brain,
      title: t("home.features.items.0.title"),
      description: t("home.features.items.0.description"),
      color: "text-primary-600 bg-primary-100",
    },
    {
      icon: Clock,
      title: t("home.features.items.1.title"),
      description: t("home.features.items.1.description"),
      color: "text-secondary-600 bg-secondary-100",
    },
    {
      icon: Users,
      title: t("home.features.items.2.title"),
      description: t("home.features.items.2.description"),
      color: "text-accent-600 bg-accent-100",
    },
    {
      icon: Globe,
      title: t("home.features.items.3.title"),
      description: t("home.features.items.3.description"),
      color: "text-success-600 bg-success-100",
    },
    {
      icon: Shield,
      title: t("home.features.items.4.title"),
      description: t("home.features.items.4.description"),
      color: "text-error-600 bg-error-100",
    },
    {
      icon: Zap,
      title: t("home.features.items.5.title"),
      description: t("home.features.items.5.description"),
      color: "text-warning-600 bg-warning-100",
    },
  ];

  const stats = [
    { number: "50,000+", label: t("home.stats.items.0.label"), icon: Calendar },
    { number: "95%", label: t("home.stats.items.1.label"), icon: Star },
    { number: "30min", label: t("home.stats.items.2.label"), icon: Clock },
    { number: "24/7", label: t("home.stats.items.3.label"), icon: BarChart3 },
  ];

  const testimonials = [
    {
      name: t("home.testimonials.items.0.name"),
      role: t("home.testimonials.items.0.role"),
      content: t("home.testimonials.items.0.content"),
      rating: 5,
    },
    {
      name: t("home.testimonials.items.1.name"),
      role: t("home.testimonials.items.1.role"),
      content: t("home.testimonials.items.1.content"),
      rating: 5,
    },
    {
      name: t("home.testimonials.items.2.name"),
      role: t("home.testimonials.items.2.role"),
      content: t("home.testimonials.items.2.content"),
      rating: 5,
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        
        {/* Animated background elements */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-white/10 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-0 right-0 w-48 h-48 rounded-full bg-secondary-300/20 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <motion.h1 
                className="text-4xl lg:text-6xl font-bold mb-6 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                {t("home.hero.titleTop")}
                <span className="block text-secondary-200">{t("home.hero.titleBottom")}</span>
              </motion.h1>
              <motion.p 
                className="text-xl lg:text-2xl mb-8 text-primary-100 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                {t("home.hero.subtitle")}
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                <Link
                  to={t("home.routes.register")}
                  className="btn-secondary text-lg px-8 py-4 hover:scale-105 transform transition-all duration-200 flex items-center justify-center"
                >
                  {t("home.hero.getStarted")}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to={t("home.routes.about")}
                  className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4 flex items-center justify-center"
                >
                  {t("home.hero.learnMore")}
                </Link>
              </motion.div>
            </div>

            <motion.div 
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <div className="backdrop-blur-lg rounded-2xl p-8">
                <div className="space-y-4">
                  {/* A1 Section - Main Hero Image/Illustration */}
                  <motion.div
                    className="relative"
                    variants={floatAnimation}
                    initial="initial"
                    animate="animate"
                  >
                    <img
                      src="/assets/hero-image.svg"
                      alt={t("home.hero.imageAlt")}
                      className="w-full h-auto rounded-xl"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextElementSibling.style.display = 'flex';
                      }}
                    />
                    {/* Fallback if image doesn't exist */}
                    <div className="w-full h-64 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center hidden">
                      <div className="text-center text-white p-4">
                        <Brain className="h-16 w-16 mx-auto mb-4" />
                        <h3 className="text-xl font-bold">Smart Queue System</h3>
                        <p className="mt-2">AI-Powered Appointment Management</p>
                      </div>
                    </div>
                  </motion.div>
                  
                  {/* B1 Section - Additional visual elements */}
                  <motion.div 
                    className="flex justify-center space-x-4 mt-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    {[1, 2, 3].map((i) => (
                      <motion.div
                        key={i}
                        className="w-3 h-3 rounded-full bg-white/30"
                        animate={{
                          scale: [1, 1.5, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.3,
                        }}
                      />
                    ))}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-8"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div key={index} className="text-center" variants={item}>
                  <motion.div 
                    className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mb-4 mx-auto"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Icon className="h-6 w-6 text-primary-600" />
                  </motion.div>
                  <motion.div 
                    className="text-3xl font-bold text-gray-900 mb-2"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t("home.features.title")}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t("home.features.subtitle")}
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  className="bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100"
                  variants={item}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <motion.div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-6 ${feature.color}`}
                    whileHover={{ 
                      scale: 1.1,
                      rotate: 5,
                      transition: { type: "spring", stiffness: 300 }
                    }}
                  >
                    <Icon className="h-6 w-6" />
                  </motion.div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* C1 Section - How It Works with Enhanced Animation */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t("home.howItWorks.title")}
            </h2>
            <p className="text-xl text-gray-600">
              {t("home.howItWorks.subtitle")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="text-center relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                whileHover={{ y: -5 }}
              >
                {/* Connecting line between steps */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-16 left-2/3 w-full h-0.5 bg-gray-200 -z-10"></div>
                )}
                
                <motion.div 
                  className={`${i === 0 ? "bg-primary-100" : i === 1 ? "bg-secondary-100" : "bg-success-100"} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6 relative`}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <span className={`text-2xl font-bold ${i === 0 ? "text-primary-600" : i === 1 ? "text-secondary-600" : "text-success-600"}`}>
                    {i + 1}
                  </span>
                </motion.div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {t(`home.howItWorks.steps.${i}.title`)}
                </h3>
                <p className="text-gray-600">
                  {t(`home.howItWorks.steps.${i}.description`)}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t("home.testimonials.title")}
            </h2>
            <p className="text-xl text-gray-600">
              {t("home.testimonials.subtitle")}
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-8 shadow-sm border border-gray-100"
                variants={item}
                whileHover={{ y: -5 }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.2 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    </motion.div>
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonial.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            className="text-3xl lg:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {t("home.cta.title")}
          </motion.h2>
          <motion.p
            className="text-xl mb-8 text-primary-100 max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {t("home.cta.subtitle")}
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to={t("home.routes.register")}
                className="btn-secondary text-lg px-8 py-4 inline-flex items-center justify-center"
              >
                <UserPlus className="mr-2 h-5 w-5" />
                {t("home.cta.createAccount")}
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to={t("home.routes.contact")}
                className="btn-outline border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4 inline-flex items-center justify-center"
              >
                {t("home.cta.contactSales")}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;