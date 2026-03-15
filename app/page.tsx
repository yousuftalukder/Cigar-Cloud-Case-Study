'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useTheme } from 'next-themes'
import { ThemeToggle } from '@/components/ThemeToggle'
import { LanguageToggle } from '@/components/LanguageToggle'
import { ScrollAnimation } from '@/components/ScrollAnimation'
import { useLanguage } from '@/contexts/LanguageContext'
import { motion } from 'framer-motion'

export default function CigarCloudCaseStudy() {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors duration-300">
      <ThemeToggle />
      <LanguageToggle />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50/50 via-purple-50/50 to-pink-50/50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 dark:from-blue-500/10 dark:via-purple-500/10 dark:to-pink-500/10"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <ScrollAnimation direction="fade" delay={0.2}>
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="relative z-20">
                <motion.h1 
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 gradient-text text-center lg:text-left"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  {t.hero.title}
                </motion.h1>
                <ScrollAnimation direction="left" delay={0.4}>
                  <p className="text-xl sm:text-2xl text-gray-700 dark:text-gray-300 mb-8 font-medium text-center lg:text-left">
                    {t.hero.subtitle}
                  </p>
                </ScrollAnimation>
                
                <ScrollAnimation direction="up" delay={0.5}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8">
                    <motion.div 
                      className="p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl card-glow-blue light-up transition-all duration-300"
                      whileHover={{ scale: 1.02, y: -2 }}
                    >
                      <h3 className="text-sm font-semibold gradient-text-blue mb-2">{t.hero.purpose}</h3>
                      <p className="text-gray-800 dark:text-gray-200">{t.hero.purposeValue}</p>
                    </motion.div>
                    <motion.div 
                      className="p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl card-glow-purple light-up transition-all duration-300"
                      whileHover={{ scale: 1.02, y: -2 }}
                    >
                      <h3 className="text-sm font-semibold gradient-text-purple mb-2">{t.hero.platform}</h3>
                      <p className="text-gray-800 dark:text-gray-200">{t.hero.platformValue}</p>
                    </motion.div>
                    <motion.div 
                      className="p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl card-glow-green light-up transition-all duration-300"
                      whileHover={{ scale: 1.02, y: -2 }}
                    >
                      <h3 className="text-sm font-semibold gradient-text-green mb-2">{t.hero.appType}</h3>
                      <p className="text-gray-800 dark:text-gray-200">{t.hero.appTypeValue}</p>
                    </motion.div>
                    <motion.div 
                      className="p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl card-glow-amber light-up transition-all duration-300"
                      whileHover={{ scale: 1.02, y: -2 }}
                    >
                      <h3 className="text-sm font-semibold gradient-text-amber mb-2">{t.hero.deadline}</h3>
                      <p className="text-gray-800 dark:text-gray-200">{t.hero.deadlineValue}</p>
                    </motion.div>
                  </div>
                </ScrollAnimation>
              </div>
              
              <ScrollAnimation direction="right" delay={0.6}>
                <div className="relative w-full h-[500px] sm:h-[600px] lg:h-[700px] flex items-center justify-center lg:justify-end">
                  <motion.div 
                    className="relative w-full h-full max-w-2xl"
                    whileHover={{ 
                      rotate: -5,
                      scale: 1.05
                    }}
                    transition={{ 
                      type: "spring",
                      stiffness: 300,
                      damping: 20
                    }}
                  >
                    <Image
                      src="/assets/hero.png"
                      alt="Cigar Cloud App Hero Screens"
                      fill
                      className="object-contain object-right"
                      priority
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                      unoptimized
                      style={{ mixBlendMode: 'normal' }}
                    />
                  </motion.div>
                </div>
              </ScrollAnimation>
            </div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Project Overview */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation direction="up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6 gradient-text text-center">
              {t.projectOverview.title}
            </h2>
          </ScrollAnimation>
          <ScrollAnimation direction="up" delay={0.2}>
            <p className="text-base sm:text-lg lg:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-4 text-center">
              {t.projectOverview.description1}
            </p>
          </ScrollAnimation>
          <ScrollAnimation direction="up" delay={0.3}>
            <p className="text-base sm:text-lg lg:text-xl text-gray-700 dark:text-gray-300 leading-relaxed text-center">
              {t.projectOverview.description2}
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 via-blue-50/20 to-purple-50/20 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            <ScrollAnimation direction="left">
              <motion.div 
                className="p-6 sm:p-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl card-glow-blue light-up transition-all duration-300"
                whileHover={{ scale: 1.02, y: -4 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6 gradient-text-blue text-center">
                  {t.problemSolution.problemTitle}
                </h2>
                <div className="space-y-4">
                  <motion.p 
                    className="text-gray-700 dark:text-gray-300 leading-relaxed"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {t.problemSolution.problem1}
                  </motion.p>
                  <motion.p 
                    className="text-gray-700 dark:text-gray-300 leading-relaxed"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {t.problemSolution.problem2}
                  </motion.p>
                  <motion.p 
                    className="text-gray-700 dark:text-gray-300 leading-relaxed"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {t.problemSolution.problem3}
                  </motion.p>
                </div>
              </motion.div>
            </ScrollAnimation>
            
            <ScrollAnimation direction="right">
              <motion.div 
                className="p-6 sm:p-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl card-glow-purple light-up transition-all duration-300"
                whileHover={{ scale: 1.02, y: -4 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6 gradient-text-purple text-center">
                  {t.problemSolution.solutionTitle}
                </h2>
                <div className="space-y-4">
                  <motion.p 
                    className="text-gray-700 dark:text-gray-300 leading-relaxed"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {t.problemSolution.solution1}
                  </motion.p>
                  <motion.p 
                    className="text-gray-700 dark:text-gray-300 leading-relaxed"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {t.problemSolution.solution2}
                  </motion.p>
                  <motion.p 
                    className="text-gray-700 dark:text-gray-300 leading-relaxed"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {t.problemSolution.solution3}
                  </motion.p>
                </div>
              </motion.div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Design Process */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-white via-gray-50 to-white dark:from-black dark:via-gray-950 dark:to-black relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <ScrollAnimation direction="up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-12 text-center gradient-text">
              {t.designProcess.title}
            </h2>
          </ScrollAnimation>
          
          <div className="relative w-full overflow-x-auto overflow-y-visible py-16 sm:py-20 min-h-[320px] sm:min-h-[260px]">
            {/* Wavy Line SVG - increased depth */}
            <svg 
              className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
              viewBox="0 0 1200 240"
              preserveAspectRatio="xMidYMid meet"
              style={{ height: '100%', width: '100%' }}
            >
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#fb923c" />
                </linearGradient>
              </defs>
              {/* Wavy path with increased depth - deeper valleys and higher peaks */}
              <path
                d="M 0 150 Q 120 50 240 150 Q 360 230 480 150 Q 600 50 720 150 Q 840 230 960 150 Q 1080 50 1200 150"
                stroke="url(#lineGradient)"
                strokeWidth="3"
                fill="none"
                className="dark:stroke-amber-500"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Steps Container - positioned exactly as in image */}
            <div className="relative flex flex-col sm:flex-row items-center justify-between w-full max-w-6xl mx-auto gap-8 sm:gap-0 z-10 px-4 sm:px-0">
              {/* Start Arrow */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:translate-x-0 sm:relative sm:translate-y-0 sm:mr-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gray-900 dark:text-white">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>

              {[
                { 
                  number: '01', 
                  title: t.designProcess.step1,
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="stroke-amber-500">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8 7h8M8 11h8M8 15h4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )
                },
                { 
                  number: '02', 
                  title: t.designProcess.step2,
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="stroke-amber-500">
                      <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 7v10M7 12h10" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )
                },
                { 
                  number: '03', 
                  title: t.designProcess.step3,
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="stroke-amber-500">
                      <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M9 9h6M9 12h6M9 15h4" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )
                },
                { 
                  number: '04', 
                  title: t.designProcess.step4,
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="stroke-amber-500">
                      <path d="M12 19l7-7 3 3-7 7-3-3z" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M2 2l7.586 7.586" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )
                },
                { 
                  number: '05', 
                  title: t.designProcess.step5,
                  icon: (
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="stroke-amber-500">
                      <rect x="2" y="4" width="20" height="14" rx="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M8 20h8M12 18v2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M6 8h12" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )
                }
              ].map((step, index) => (
                <ScrollAnimation key={step.number} direction="up" delay={index * 0.1}>
                  <motion.div 
                    className="relative flex flex-col items-center z-10 flex-1 group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {/* Icon above number with glowing square */}
                    <div className="mb-2 flex items-center justify-center">
                      <div className="icon-square bg-blue-500/20 dark:bg-blue-500/30 group-hover:bg-blue-500/40 transition-all duration-300 group-hover:shadow-glow-blue">
                        <div className="text-blue-400 group-hover:text-blue-300 transition-colors">
                          {step.icon}
                        </div>
                      </div>
                    </div>
                    
                    {/* Large gradient number */}
                    <div className="text-5xl sm:text-6xl lg:text-7xl font-bold gradient-text-blue mb-2 leading-none group-hover:scale-110 transition-transform duration-300">
                      {step.number}
                    </div>
                    
                    {/* Text title */}
                    <h3 className="text-gray-900 dark:text-white text-xs sm:text-sm font-medium text-center max-w-[100px] sm:max-w-[140px] leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-200 transition-colors">
                      {step.title}
                    </h3>
                  </motion.div>
                </ScrollAnimation>
              ))}

              {/* End Arrow */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-0 sm:relative sm:translate-y-0 sm:ml-2">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-gray-900 dark:text-white">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* User Persona */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-blue-50/50 via-purple-50/50 to-pink-50/50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation direction="up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-12 gradient-text text-center">
              {t.userPersona.title}
            </h2>
          </ScrollAnimation>
          <ScrollAnimation direction="fade" delay={0.2}>
            <motion.div 
              className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden card-glow-blue light-up transition-all duration-300"
              whileHover={{ scale: 1.01 }}
            >
              <div className="grid md:grid-cols-3 gap-0">
                {/* Profile Section */}
                <div className="bg-gradient-to-br from-amber-600 via-amber-700 to-orange-600 dark:from-amber-800 dark:via-amber-900 dark:to-orange-800 p-6 sm:p-8 text-white flex flex-col items-center">
                  <motion.div 
                    className="w-24 h-24 sm:w-32 sm:h-32 bg-white rounded-full mb-6 overflow-hidden shadow-xl relative"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Image
                      src="/assets/clark.png"
                      alt="Manwell Clark"
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">{t.userPersona.name}</h3>
                  <p className="text-amber-100 mb-6 text-sm sm:text-base">{t.userPersona.age}</p>
                  
                  <div className="w-full space-y-3 text-xs sm:text-sm">
                    {[
                      { label: t.userPersona.dateOfBirth, value: '01-01-1980' },
                      { label: t.userPersona.education, value: 'MBA' },
                      { label: t.userPersona.hometown, value: 'Dallas, USA' },
                      { label: t.userPersona.maritalStatus, value: 'Married' },
                      { label: t.userPersona.profession, value: 'Air Force' }
                    ].map((item, index) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <p className="text-amber-200 text-xs">{item.label}</p>
                        <p className="font-medium">{item.value}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                {/* Details Section */}
                <div className="md:col-span-2 p-6 sm:p-8">
                  <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-4 gradient-text">{t.userPersona.socialMedia}</h4>
                      <div className="space-y-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                        <p>{t.userPersona.contentPreferences}</p>
                        <p>{t.userPersona.facebookPosts}</p>
                        <p>{t.userPersona.instagramPosts}</p>
                        <p>{t.userPersona.linkedinPosts}</p>
                      </div>
                      <div className="mt-4 space-y-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                        <p>{t.userPersona.activeChannels}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-4 gradient-text">{t.userPersona.hobbies}</h4>
                      <div className="space-y-2 text-xs sm:text-sm text-gray-700 dark:text-gray-300">
                        <p>{t.userPersona.itWeb}</p>
                        <p>{t.userPersona.projectManagement}</p>
                        <p>{t.userPersona.football}</p>
                        <p>{t.userPersona.outing}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4 sm:space-y-6">
                    {[
                      { title: t.userPersona.goals, text: t.userPersona.goalsText },
                      { title: t.userPersona.challenges, text: t.userPersona.challengesText },
                      { title: t.userPersona.solutions, text: t.userPersona.solutionsText }
                    ].map((section, index) => (
                      <motion.div
                        key={section.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 }}
                      >
                        <h4 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-3 gradient-text">{section.title}</h4>
                        <p className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm leading-relaxed">{section.text}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Information Architecture */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 via-blue-50/20 to-purple-50/20 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation direction="up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-12 gradient-text text-center">
              {t.informationArchitecture.title}
            </h2>
          </ScrollAnimation>
          <ScrollAnimation direction="fade" delay={0.2}>
            <motion.div 
              className="bg-white dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl p-8 sm:p-12 shadow-lg min-h-[600px] flex items-center justify-center card-glow-purple light-up transition-all duration-300"
              whileHover={{ scale: 1.01 }}
            >
              <div className="relative w-full max-w-5xl mx-auto">
                {/* Tree Structure */}
                <div className="relative flex flex-col items-center" style={{ minHeight: '500px' }}>
                  {/* SVG for connecting lines - positioned absolutely */}
                  <svg 
                    className="absolute top-0 left-0 w-full h-full pointer-events-none z-0"
                    style={{ height: '100%', width: '100%' }}
                  >
                    {/* Line from Onboard to Sign In (left branch) */}
                    <line 
                      x1="50%" 
                      y1="60" 
                      x2="25%" 
                      y2="140" 
                      stroke="#6b7280" 
                      strokeWidth="2"
                      className="dark:stroke-gray-400"
                    />
                    {/* Line from Onboard to Sign Up (right branch) */}
                    <line 
                      x1="50%" 
                      y1="60" 
                      x2="75%" 
                      y2="140" 
                      stroke="#6b7280" 
                      strokeWidth="2"
                      className="dark:stroke-gray-400"
                    />
                    {/* Vertical line from Sign In to children */}
                    <line 
                      x1="25%" 
                      y1="180" 
                      x2="25%" 
                      y2="500" 
                      stroke="#6b7280" 
                      strokeWidth="1.5"
                      className="dark:stroke-gray-400"
                    />
                    {/* Vertical line from Sign Up to children */}
                    <line 
                      x1="75%" 
                      y1="180" 
                      x2="75%" 
                      y2="380" 
                      stroke="#6b7280" 
                      strokeWidth="1.5"
                      className="dark:stroke-gray-400"
                    />
                  </svg>

                  {/* Central Node - Onboard */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                    className="px-6 sm:px-8 py-3 sm:py-4 bg-blue-600 dark:bg-blue-700 text-white rounded-lg font-semibold text-sm sm:text-base shadow-lg mb-8 z-10 relative"
                  >
                    {t.userFlow.onboard}
                  </motion.div>

                  {/* Branches Container */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-start justify-center gap-8 sm:gap-16 w-full relative z-10">
                    {/* Left Branch - Sign In */}
                    <div className="flex-1 flex flex-col items-center sm:items-center">
                      {/* Sign In Node */}
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="relative mb-6"
                      >
                        <div className="px-5 sm:px-6 py-2.5 sm:py-3 bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-medium text-xs sm:text-sm shadow-md">
                          {t.userFlow.signIn}
                        </div>
                      </motion.div>

                      {/* Sign In Children */}
                      <div className="space-y-3 w-full max-w-[200px]">
                        {[
                          t.userFlow.feed,
                          t.userFlow.profile,
                          t.userFlow.groupPage,
                          t.userFlow.notifications,
                          t.userFlow.messages,
                          t.userFlow.voiceVideoCall,
                          t.userFlow.friendList,
                          t.userFlow.settings,
                        ].map((item, index) => (
                          <motion.div
                            key={item}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + index * 0.05 }}
                            className="relative pl-6"
                          >
                            {/* Connecting Line */}
                            <svg 
                              className="absolute left-0 top-0 w-4 h-full"
                              style={{ height: '100%' }}
                            >
                              <line x1="0" y1="0" x2="0" y2="100%" stroke="#6b7280" strokeWidth="1.5" className="dark:stroke-gray-400" />
                              <line x1="0" y1="50%" x2="16" y2="50%" stroke="#6b7280" strokeWidth="1.5" className="dark:stroke-gray-400" />
                            </svg>
                            <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg text-xs font-medium shadow-sm border border-gray-200 dark:border-gray-700">
                              {item}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Right Branch - Sign Up */}
                    <div className="flex-1 flex flex-col items-center sm:items-center">
                      {/* Sign Up Node */}
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="relative mb-6"
                      >
                        <div className="px-5 sm:px-6 py-2.5 sm:py-3 bg-gray-300 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg font-medium text-xs sm:text-sm shadow-md">
                          {t.userFlow.signUp}
                        </div>
                      </motion.div>

                      {/* Sign Up Children */}
                      <div className="space-y-3 w-full max-w-[200px]">
                        {[
                          t.userFlow.signUpForm,
                          t.userFlow.signUpSocial,
                          t.userFlow.verifyOTP,
                          t.userFlow.redirectSignIn,
                        ].map((item, index) => (
                          <motion.div
                            key={item}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + index * 0.05 }}
                            className="relative pr-6"
                          >
                            {/* Connecting Line */}
                            <svg 
                              className="absolute right-0 top-0 w-4 h-full"
                              style={{ height: '100%' }}
                            >
                              <line x1="100%" y1="0" x2="100%" y2="100%" stroke="#6b7280" strokeWidth="1.5" className="dark:stroke-gray-400" />
                              <line x1="100%" y1="50%" x2="calc(100% - 16px)" y2="50%" stroke="#6b7280" strokeWidth="1.5" className="dark:stroke-gray-400" />
                            </svg>
                            <div className="px-4 py-2 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg text-xs font-medium shadow-sm border border-gray-200 dark:border-gray-700">
                              {item}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </ScrollAnimation>
        </div>
      </section>

      {/* User Flow */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 relative overflow-visible">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation direction="up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-12 gradient-text text-center">
              {t.userFlow.title}
            </h2>
          </ScrollAnimation>
          <ScrollAnimation direction="fade" delay={0.2}>
            <motion.div 
              className={`relative rounded-2xl p-6 sm:p-12 overflow-visible min-h-[700px] backdrop-blur-sm card-glow-green light-up transition-all duration-300 ${mounted && theme === 'dark' ? 'bg-gray-900/90' : 'bg-white/90'}`}
              whileHover={{ scale: 1.005 }}
            >
              {/* User Flow Graph Image */}
              <div className="relative z-0 pt-32 sm:pt-40 md:pt-48 lg:pt-20">
                <div className="relative w-full max-w-5xl mx-auto flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="relative w-full"
                  >
                    {mounted && (
                      <Image
                        src={theme === 'dark' ? '/assets/flow-dark.png' : '/assets/flow.png'}
                        alt="User Flow Diagram"
                        width={1200}
                        height={800}
                        className="w-full h-auto object-contain rounded-lg"
                        unoptimized
                      />
                    )}
                  </motion.div>
                </div>
              </div>

              {/* Phone Screen at Top Left - iPhone style - Overlay on image */}
              <div className="absolute -top-20 sm:-top-24 md:-top-28 lg:-top-32 left-8 sm:left-12 md:left-16 w-46 sm:w-56 md:w-68 lg:w-80 h-auto z-20 opacity-60 dark:opacity-40">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 18 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
                  className="relative"
                >
                  {/* iPhone Frame with notch */}
                  <div className="relative bg-black rounded-[2rem] p-1.5 shadow-2xl">
                    {/* Notch */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 sm:w-24 md:w-28 h-5 sm:h-6 md:h-7 bg-black rounded-b-2xl z-30"></div>
                    <div className="bg-white rounded-[1.75rem] overflow-hidden relative">
                      <Image
                        src="/assets/home.png"
                        alt="Cigar Cloud App"
                        width={280}
                        height={560}
                        className="w-full h-auto object-cover"
                        unoptimized
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Color and Fonts */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation direction="up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-12 gradient-text text-center">
              {t.colorFonts.title}
            </h2>
          </ScrollAnimation>
          
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12">
            {/* Colors */}
            <ScrollAnimation direction="left">
              <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-8 sm:p-12">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-10 text-center">{t.colorFonts.colors}</h3>
                <div className="flex flex-row justify-center items-start gap-8 sm:gap-12">
                  {[
                    { color: '#FEE2B8', name: '#FEE2B8' },
                    { color: '#A08456', name: '#A08456' },
                    { color: '#393D46', name: '#393D46' },
                    { color: '#FFFFFF', name: '#FFFFFF', border: true }
                  ].map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex flex-col items-center"
                    >
                      <div 
                        className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full ${item.border ? 'border-2 border-gray-500' : ''}`}
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <p className="text-center mt-4 text-sm sm:text-base font-mono text-gray-900 dark:text-white whitespace-nowrap">{item.name}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
            
            {/* Fonts */}
            <ScrollAnimation direction="right">
              <div className="bg-white dark:bg-[#1A1A1A] rounded-2xl p-8 sm:p-12 relative overflow-hidden">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-10 text-center">{t.colorFonts.font}</h3>
                <div className="relative flex flex-col items-center justify-center min-h-[350px] sm:min-h-[400px]">
                  {/* Faded watermark text behind */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <h2 
                      className="text-8xl sm:text-9xl lg:text-[12rem] font-bold text-gray-900/10 dark:text-white/10 select-none leading-none"
                      style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif', letterSpacing: '-0.02em' }}
                    >
                      Helvetica Neue
                    </h2>
                  </div>
                  
                  {/* Main text in foreground */}
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white relative z-10 text-center mb-8"
                    style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif' }}
                  >
                    Helvetica Neue
                  </motion.h2>
                  
                  {/* Description text */}
                  <motion.p 
                    className="text-sm sm:text-base text-gray-900 dark:text-white leading-relaxed text-center max-w-md relative z-10"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    style={{ fontFamily: 'Helvetica Neue, Arial, sans-serif' }}
                  >
                    {t.colorFonts.fontDescription}
                  </motion.p>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Final UI - Social Media */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 via-blue-50/20 to-purple-50/20 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto">
          <ScrollAnimation direction="up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 gradient-text text-center">
              {t.finalUI.title}
            </h2>
            <h3 className="text-xl sm:text-2xl font-bold gradient-text-purple mb-8 text-center">
              {t.finalUI.socialMedia}
            </h3>
          </ScrollAnimation>
          
          <ScrollAnimation direction="fade" delay={0.2}>
            <motion.div 
              className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl p-4 sm:p-8 shadow-lg mb-6 card-glow-blue light-up transition-all duration-300"
              whileHover={{ scale: 1.01 }}
            >
              <div className="relative w-full h-96 sm:h-[600px] lg:h-[800px] rounded-xl overflow-hidden">
                <Image
                  src="/assets/gui.png"
                  alt="Social Media Screens"
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>
          </ScrollAnimation>
          
          {/* Two Column Lists */}
          <ScrollAnimation direction="up" delay={0.3}>
            <motion.div 
              className="bg-white dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 lg:p-12 shadow-lg card-glow-purple light-up transition-all duration-300"
              whileHover={{ scale: 1.01 }}
            >
              <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                {/* Social Media Screens */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <h4 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
                    {t.finalUI.socialMedia}
                  </h4>
                  <ul className="space-y-2 text-gray-900 dark:text-white">
                    {t.finalUI.screens.map((screen, index) => (
                      <motion.li
                        key={screen}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + index * 0.03 }}
                        className="text-sm sm:text-base"
                      >
                        • {screen}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
                
                {/* E-Commerce Screens */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <h4 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-4">
                    {t.finalUI.ecommerce}
                  </h4>
                  <ul className="space-y-2 text-gray-900 dark:text-white">
                    {t.finalUI.ecommerceScreens.map((screen, index) => (
                      <motion.li
                        key={screen}
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + index * 0.03 }}
                        className="text-sm sm:text-base"
                      >
                        • {screen}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </ScrollAnimation>
        </div>
      </section>

      {/* Footer */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 dark:from-black dark:via-gray-950 dark:to-black text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <ScrollAnimation direction="up">
            <motion.h2 
              className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 gradient-text"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {t.footer.thankYou}
            </motion.h2>
          </ScrollAnimation>
          <ScrollAnimation direction="up" delay={0.2}>
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed max-w-4xl mx-auto text-gray-300">
              {t.footer.description}
            </p>
          </ScrollAnimation>
        </div>
      </section>
    </div>
  )
}
