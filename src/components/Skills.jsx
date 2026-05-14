import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import { skills } from '../data';

const Skills = () => {
    const [activeCategory, setActiveCategory] = useState('All');

    // Extract unique categories
    const categories = useMemo(() => {
        const cats = new Set(skills.map(s => s.category));
        return ['All', ...Array.from(cats)];
    }, []);

    // Filtered skills
    const filteredSkills = useMemo(() => {
        return activeCategory === 'All'
            ? skills
            : skills.filter(skill => skill.category === activeCategory);
    }, [activeCategory]);

    return (
        <SectionWrapper id="skills">
            <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Technical Skills
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-8">
                    A categorized overview of my technical expertise
                </p>

                {/* Category Filter Buttons */}
                <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300
                                ${activeCategory === category
                                    ? 'bg-primary-600 text-white shadow-md shadow-primary-500/30 ring-2 ring-primary-600 ring-offset-2 ring-offset-slate-50 dark:ring-offset-slate-900 border-primary-600'
                                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 max-w-5xl mx-auto mt-8">
                <AnimatePresence mode="wait">
                    {filteredSkills.map((skill) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.2 }}
                            key={skill.name}
                            className="flex flex-col items-center justify-center p-6 gap-4 bg-white dark:bg-slate-800 rounded-3xl border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-lg hover:border-primary-200 dark:hover:border-primary-800/60 transition-all group cursor-pointer"
                        >
                            <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-900 flex items-center justify-center text-slate-600 dark:text-slate-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 group-hover:bg-primary-50 dark:group-hover:bg-primary-900/30 transition-colors shadow-inner">
                                <skill.icon size={28} strokeWidth={1.5} />
                            </div>
                            <span className="text-sm font-medium text-slate-700 dark:text-slate-300 text-center tracking-tight leading-snug">
                                {skill.name}
                            </span>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </SectionWrapper>
    );
};

export default Skills;
