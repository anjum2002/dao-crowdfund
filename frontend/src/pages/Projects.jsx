import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projectAPI } from '../api';
import toast from 'react-hot-toast';

const Projects = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [category, setCategory] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');

    const categories = ['all', 'technology', 'art', 'gaming', 'defi', 'nft', 'social'];

    useEffect(() => {
        loadProjects();
    }, [category, searchTerm]);

    const loadProjects = async () => {
        try {
            setLoading(true);
            const response = await projectAPI.getAll({ category, search: searchTerm });
            setProjects(response.data);
        } catch (error) {
            toast.error('Failed to load projects');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
                    Explore Projects
                </h1>
                <p className="text-dark-300 text-lg">
                    Discover and support innovative projects powered by DAO governance
                </p>
            </motion.div>

            {/* Search and Filter */}
            <div className="flex flex-wrap gap-4 mb-8">
                <input
                    type="text"
                    placeholder="Search projects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 min-w-[300px] px-4 py-3 bg-dark-800 border border-dark-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                />
                
                <div className="flex gap-2 flex-wrap">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setCategory(cat)}
                            className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
                                category === cat
                                    ? 'bg-gradient-to-r from-primary-500 to-purple-500 text-white'
                                    : 'bg-dark-800 text-dark-300 hover:text-white hover:border-primary-500'
                            } border border-dark-600`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Projects Grid */}
            {loading ? (
                <div className="text-center py-20">
                    <div className="inline-block w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="mt-4 text-dark-300">Loading projects...</p>
                </div>
            ) : projects.length === 0 ? (
                <div className="text-center py-20 bg-dark-800/50 rounded-3xl border border-dark-700">
                    <div className="text-6xl mb-4">📦</div>
                    <h3 className="text-2xl font-bold mb-2">No projects found</h3>
                    <p className="text-dark-300 mb-6">Be the first to create a project!</p>
                    <Link to="/create-project">
                        <button className="px-6 py-3 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-glow transition-all">
                            Create Project
                        </button>
                    </Link>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            )}
        </div>
    );
};

const ProjectCard = ({ project, index }) => {
    const progress = project.goalAmount > 0
        ? Math.min((project.currentAmount / project.goalAmount) * 100, 100)
        : 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
        >
            <Link to={`/project/${project.id}`}>
                <div className="bg-dark-800 rounded-2xl overflow-hidden border border-dark-700 hover:border-primary-500/50 transition-all h-full flex flex-col">
                    {/* Project Image */}
                    <div className="h-48 bg-gradient-to-br from-primary-500/20 to-purple-500/20 relative overflow-hidden">
                        <img
                            src={project.imageUrl}
                            alt={project.name}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-4 right-4">
                            <span className="px-3 py-1 bg-dark-900/80 backdrop-blur-sm rounded-full text-xs font-semibold text-primary-400 border border-primary-500/50 capitalize">
                                {project.category}
                            </span>
                        </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-6 flex-1 flex flex-col">
                        <h3 className="text-xl font-bold mb-2 text-white line-clamp-1">
                            {project.name}
                        </h3>
                        <p className="text-dark-300 text-sm mb-4 line-clamp-2 flex-1">
                            {project.description}
                        </p>

                        {/* Progress Bar */}
                        <div className="mb-4">
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-dark-400">Progress</span>
                                <span className="text-primary-400 font-semibold">
                                    {progress.toFixed(1)}%
                                </span>
                            </div>
                            <div className="h-2 bg-dark-900 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-primary-500 to-purple-500 transition-all duration-300"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-dark-700">
                            <div>
                                <p className="text-xs text-dark-400 mb-1">Raised</p>
                                <p className="font-bold text-primary-400">
                                    {project.currentAmount} ETH
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-dark-400 mb-1">Goal</p>
                                <p className="font-bold text-white">
                                    {project.goalAmount} ETH
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between text-xs text-dark-400">
                            <span>👥 {project.contributors} backers</span>
                            <span className={project.isActive ? 'text-green-400' : 'text-red-400'}>
                                {project.isActive ? '● Active' : '● Closed'}
                            </span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default Projects;
