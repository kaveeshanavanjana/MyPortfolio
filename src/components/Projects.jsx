import React, { useState } from 'react';
import SectionWrapper from './SectionWrapper';
import { projects } from '../data';
import { Github, Loader, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ImageGallery = ({ images, title }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextImage = (e) => {
        e.preventDefault();
        setCurrentIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = (e) => {
        e.preventDefault();
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    if (!images || images.length === 0) return null;

    if (images.length === 1) {
        return (
            <img
                src={images[0]}
                alt={title}
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
            />
        );
    }

    return (
        <div className="relative w-full h-full group overflow-hidden">
            <AnimatePresence initial={false} custom={currentIndex}>
                <motion.img
                    key={currentIndex}
                    src={images[currentIndex]}
                    alt={`${title} - image ${currentIndex + 1}`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                />
            </AnimatePresence>

            {/* Navigation Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10 bg-black/30 px-3 py-1.5 rounded-full backdrop-blur-sm">
                {images.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={(e) => {
                            e.preventDefault();
                            setCurrentIndex(idx);
                        }}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${currentIndex === idx ? 'bg-white w-4' : 'bg-white/50 hover:bg-white/80'
                            }`}
                        aria-label={`Go to image ${idx + 1}`}
                    />
                ))}
            </div>

            {/* Next/Prev Buttons - Reveal on hover */}
            <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm z-10"
                aria-label="Previous image"
            >
                <ChevronLeft size={20} />
            </button>
            <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm z-10"
                aria-label="Next image"
            >
                <ChevronRight size={20} />
            </button>
        </div>
    );
};

const Projects = () => {
    // Filter out loading mock projects and valid ones
    const activeProjects = projects.filter(p => !p.loading);

    return (
        <SectionWrapper id="projects">
            <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Featured Projects
                </h2>
                <p className="text-slate-600 dark:text-slate-400">
                    Showcasing my technical projects and experiments
                </p>
            </div>

            <div className="flex flex-col gap-12 max-w-5xl mx-auto">
                {activeProjects.map((project, index) => {
                    const isEven = index % 2 === 0;
                    // Coalesce images array or fallback to single image
                    const projectImages = project.images ? project.images : (project.image ? [project.image] : []);

                    return (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                            className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-xl border border-slate-100 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 group`}
                        >
                            {/* Image Section */}
                            <div className="w-full lg:w-1/2 h-[300px] lg:h-[450px] relative overflow-hidden bg-slate-100 dark:bg-slate-900 border-b lg:border-b-0 lg:border-r dark:border-slate-700">
                                <ImageGallery images={projectImages} title={project.title} />

                                {/* Overlay Gradient for seamless text visibility */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                            </div>

                            {/* Content Section */}
                            <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                                <h3 className="text-2xl lg:text-3xl font-bold text-slate-800 dark:text-white mb-4 leading-tight">
                                    {project.title}
                                </h3>

                                <p className="text-slate-600 dark:text-slate-300 mb-8 text-base/relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-8">
                                    {project.techStack?.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 text-xs font-semibold rounded-full bg-primary-50 dark:bg-primary-900/40 text-primary-600 dark:text-primary-300 border border-primary-100 dark:border-primary-800"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-4 mt-auto">
                                    {project.link && (
                                        <a
                                            href={project.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white text-sm font-medium rounded-xl transition-colors shadow-sm cursor-pointer"
                                        >
                                            <Github size={18} />
                                            View Code
                                        </a>
                                    )}
                                    {project.demoLink && (
                                        <a
                                            href={project.demoLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-xl transition-colors shadow-md shadow-primary-500/20 cursor-pointer"
                                        >
                                            <ExternalLink size={18} />
                                            Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </SectionWrapper>
    );
};

export default Projects;
