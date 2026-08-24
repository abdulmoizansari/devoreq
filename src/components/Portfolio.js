'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, Filter } from 'lucide-react';

const Portfolio = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'publishing', label: 'Publishing Platforms' },
    { id: 'business', label: 'Business Solutions' },
    { id: 'education', label: 'Education & Services' }
  ];

  const projects = [
    {
      id: 1,
      title: "Federal Book Publisher",
      category: "publishing",
      image: "/dedral.png",
      description: "Professional book publishing and ghostwriting services platform. Comprehensive services including biography writing, memoir writing, fiction writing, and global publishing distribution.",
      technologies: ["Next.js", "React", "Node.js", "SEO", "Content Management"],
      liveUrl: "https://federalbookpublishers.com/",
      githubUrl: null,
      featured: false
    },
    {
      id: 2,
      title: "PMC Journal Publishing",
      category: "publishing",
      image: "/pmc.png",
      description: "Academic publishing services platform helping researchers publish their work. Services include manuscript writing, journal selection, and peer review support.",
      technologies: ["Next.js", "React", "Node.js", "Academic Publishing", "Research Tools"],
      liveUrl: "https://pmcjournalpublishing.com/",
      githubUrl: null,
      featured: true
    },
    {
      id: 3,
      title: "Ilaktra Business Platform",
      category: "business",
      image: "/ilaktra.png",
      description: "One-stop business platform connecting buyers and sellers across multiple industries. Comprehensive business solutions and supplier network.",
      technologies: ["Next.js", "React", "MongoDB", "Business Platform", "E-commerce"],
      liveUrl: "https://www.ilaktra.com/",
      githubUrl: null,
      featured: true
    },
    {
      id: 4,
      title: "Al Farhan Academy",
      category: "education",
      image: "/alfarhan.png",
      description: "Educational platform providing comprehensive learning solutions and academic support for students and professionals.",
      technologies: ["Next.js", "React", "Education Platform", "Learning Management", "UI/UX"],
      liveUrl: "https://www.alfarhanacademy.com/",
      githubUrl: null,
      featured: true
    },
    {
      id: 5,
      title: "Ben Trading Mobile Shop",
      category: "business",
      image: "/ben.png",
      description: "Mobile phone and electronics retail shop based in the Netherlands, offering a wide range of smartphones, accessories, and mobile services.",
      technologies: ["E-commerce", "Mobile Retail", "Online Store", "Payment Systems"],
      liveUrl: "https://bentrading.nl/",
      githubUrl: null,
      featured: false
    },
    {
      id: 6,
      title: "Hello Fried Chicken",
      category: "web",
      image: "/hello.png",
      description: "Restaurant website and online ordering platform for Hello Fried Chicken, featuring menu, locations, and seamless online ordering experience.",
      technologies: ["Next.js", "Vercel", "Restaurant Platform", "Online Ordering"],
      liveUrl: "https://hellofriedchicken.vercel.app/",
      githubUrl: null,
      featured: false
    },
    {
      id: 7,
      title: "Khairiat MS Services",
      category: "business",
      image: "/khairi.png",
      description: "Professional services platform offering comprehensive business solutions and consulting services across multiple domains.",
      technologies: ["Business Services", "Consulting Platform", "Professional Services", "Client Management"],
      liveUrl: "https://khairiatmservices.com/",
      githubUrl: null,
      featured: false
    },
    {
      id: 8,
      title: "Esteem Links",
      category: "business",
      image: "/esteem.png",
      description: "Digital marketing and link building services platform helping businesses improve their online presence and SEO rankings.",
      technologies: ["Digital Marketing", "SEO", "Link Building", "Analytics"],
      liveUrl: "https://esteemlinks.com/",
      githubUrl: null,
      featured: false
    },
    {
      id: 9,
      title: "Admin Panel Dashboard",
      category: "web",
      image: "/admin.png",
      description: "Modern admin panel dashboard with comprehensive management tools and analytics for business operations.",
      technologies: ["React", "Admin Dashboard", "Analytics", "Management Tools"],
      liveUrl: "https://admin-panel-iota-liard.vercel.app/",
      featured: false
    },
    {
      id: 10,
      title: "Data Finance Platform",
      category: "business",
      image: "/data.png",
      description: "Financial data analysis and management platform providing insights and tools for financial decision-making.",
      technologies: ["Finance Platform", "Data Analysis", "Financial Tools", "Analytics"],
      liveUrl: "https://data-finance-htdg.vercel.app/",
      githubUrl: null,
      featured: false
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-6"
          >
            <Filter size={16} />
            <span>Our Portfolio</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Our{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Work
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-gray-300 max-w-3xl mx-auto"
          >
            Explore our diverse portfolio of successful projects that showcase our expertise 
            and commitment to delivering exceptional digital solutions.
          </motion.p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700'
              }`}
            >
              {filter.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
            >
              {/* Project Image */}
              <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-semibold rounded-full">
                    Featured
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-blue-500/10 text-blue-400 text-xs rounded-full border border-blue-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center space-x-3">
                  {project.liveUrl && (
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.liveUrl}
                      className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
                    >
                      <ExternalLink size={16} />
                      <span>Live Demo</span>
                    </motion.a>
                  )}
                  
                  {project.githubUrl && (
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={project.githubUrl}
                      className="flex items-center space-x-2 px-4 py-2 border border-gray-600 text-gray-300 text-sm font-medium rounded-lg hover:border-blue-500 hover:text-blue-400 transition-all duration-300"
                    >
                      <Github size={16} />
                      <span>Code</span>
                    </motion.a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-2xl hover:shadow-blue-500/25"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
