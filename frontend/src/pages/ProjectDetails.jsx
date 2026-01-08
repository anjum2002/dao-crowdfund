import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { projectAPI, contributionAPI } from '../api';
import { useWeb3 } from '../context/Web3Context';
import toast from 'react-hot-toast';

const ProjectDetails = () => {
    const { id } = useParams();
    const { account, contract } = useWeb3();
    const [project, setProject] = useState(null);
    const [contributions, setContributions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [contributionAmount, setContributionAmount] = useState('');

    useEffect(() => {
        loadProjectDetails();
    }, [id]);

    const loadProjectDetails = async () => {
        try {
            setLoading(true);
            const [projectRes, contributionsRes] = await Promise.all([
                projectAPI.getById(id),
                contributionAPI.getByProject(id)
            ]);
            setProject(projectRes.data);
            setContributions(contributionsRes.data);
        } catch (error) {
            toast.error('Failed to load project details');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleContribute = async (e) => {
        e.preventDefault();
        
        if (!account) {
            toast.error('Please connect your wallet');
            return;
        }

        try {
            // Mock contribution (in production, this would interact with the smart contract)
            await contributionAPI.add({
                projectId: parseInt(id),
                contributor: account,
                amount: parseFloat(contributionAmount),
                txHash: `0x${Math.random().toString(16).substr(2, 64)}`
            });

            // Update project stats
            await projectAPI.update(id, {
                currentAmount: project.currentAmount + parseFloat(contributionAmount),
                contributors: project.contributors + 1
            });

            toast.success('Contribution successful! 🎉');
            setContributionAmount('');
            loadProjectDetails();
        } catch (error) {
            toast.error('Contribution failed');
            console.error(error);
        }
    };

    if (loading) {
        return (
            <div className="text-center py-20">
                <div className="inline-block w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="text-center py-20">
                <div className="text-6xl mb-4">❌</div>
                <h2 className="text-3xl font-bold mb-4">Project Not Found</h2>
            </div>
        );
    }

    const progress = project.goalAmount > 0
        ? Math.min((project.currentAmount / project.goalAmount) * 100, 100)
        : 0;

    return (
        <div className="max-w-6xl mx-auto">
            {/* Project Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Project Image */}
                    <div className="rounded-2xl overflow-hidden h-[400px] bg-gradient-to-br from-primary-500/20 to-purple-500/20">
                        <img
                            src={project.imageUrl}
                            alt={project.name}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Project Info */}
                    <div>
                        <span className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-sm font-semibold capitalize inline-block mb-4">
                            {project.category}
                        </span>
                        <h1 className="text-4xl font-bold mb-4">{project.name}</h1>
                        <p className="text-dark-300 mb-6">{project.description}</p>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4 mb-6">
                            <div className="bg-dark-800 rounded-xl p-4 border border-dark-700">
                                <p className="text-dark-400 text-sm mb-1">Raised</p>
                                <p className="text-2xl font-bold text-primary-400">
                                    {project.currentAmount} ETH
                                </p>
                            </div>
                            <div className="bg-dark-800 rounded-xl p-4 border border-dark-700">
                                <p className="text-dark-400 text-sm mb-1">Goal</p>
                                <p className="text-2xl font-bold">{project.goalAmount} ETH</p>
                            </div>
                            <div className="bg-dark-800 rounded-xl p-4 border border-dark-700">
                                <p className="text-dark-400 text-sm mb-1">Contributors</p>
                                <p className="text-2xl font-bold">{project.contributors}</p>
                            </div>
                            <div className="bg-dark-800 rounded-xl p-4 border border-dark-700">
                                <p className="text-dark-400 text-sm mb-1">Status</p>
                                <p className={`text-2xl font-bold ${project.isActive ? 'text-green-400' : 'text-red-400'}`}>
                                    {project.isActive ? 'Active' : 'Closed'}
                                </p>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-6">
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-dark-400">Progress</span>
                                <span className="text-primary-400 font-semibold">
                                    {progress.toFixed(1)}%
                                </span>
                            </div>
                            <div className="h-3 bg-dark-900 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-primary-500 to-purple-500"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>

                        {/* Contribution Form */}
                        {project.isActive && (
                            <form onSubmit={handleContribute} className="bg-dark-800 rounded-xl p-6 border border-dark-700">
                                <h3 className="font-bold mb-4">Contribute to this Project</h3>
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        step="0.001"
                                        min="0.001"
                                        placeholder="Amount in ETH"
                                        value={contributionAmount}
                                        onChange={(e) => setContributionAmount(e.target.value)}
                                        className="flex-1 px-4 py-3 bg-dark-900 border border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                        required
                                    />
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        type="submit"
                                        className="px-6 py-3 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-glow transition-all"
                                    >
                                        Contribute
                                    </motion.button>
                                </div>
                                <p className="text-xs text-dark-400 mt-2">
                                    You'll receive 1000 DGOV tokens per 1 ETH contributed
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </motion.div>

            {/* Recent Contributions */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-dark-800 rounded-2xl p-8 border border-dark-700"
            >
                <h2 className="text-2xl font-bold mb-6">Recent Contributions</h2>
                {contributions.length === 0 ? (
                    <div className="text-center py-8 text-dark-400">
                        No contributions yet. Be the first!
                    </div>
                ) : (
                    <div className="space-y-4">
                        {contributions.slice(0, 10).map((contribution, index) => (
                            <motion.div
                                key={contribution.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.05 }}
                                className="flex items-center justify-between p-4 bg-dark-900 rounded-lg border border-dark-700"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full flex items-center justify-center text-xl">
                                        👤
                                    </div>
                                    <div>
                                        <p className="font-mono text-sm">
                                            {contribution.contributor.slice(0, 6)}...{contribution.contributor.slice(-4)}
                                        </p>
                                        <p className="text-xs text-dark-400">
                                            {new Date(contribution.timestamp).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-primary-400">
                                        {contribution.amount} ETH
                                    </p>
                                    <p className="text-xs text-dark-400">
                                        {contribution.amount * 1000} DGOV
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default ProjectDetails;
