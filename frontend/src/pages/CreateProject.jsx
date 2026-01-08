import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useWeb3 } from '../context/Web3Context';
import { projectAPI } from '../api';
import toast from 'react-hot-toast';

const CreateProject = () => {
    const navigate = useNavigate();
    const { account, user } = useWeb3();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        goalAmount: '',
        category: 'technology',
        imageUrl: ''
    });

    const categories = ['technology', 'art', 'gaming', 'defi', 'nft', 'social'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!account) {
            toast.error('Please connect your wallet');
            return;
        }

        if (!user) {
            toast.error('Please register first');
            return;
        }

        setLoading(true);

        try {
            // Here you would deploy the crowdfund contract
            // For now, we'll use a mock contract address
            const mockContractAddress = `0x${Math.random().toString(16).substr(2, 40)}`;

            const response = await projectAPI.create({
                ...formData,
                creator: account,
                contractAddress: mockContractAddress
            });

            toast.success('Project created successfully!');
            navigate(`/project/${response.data.project.id}`);
        } catch (error) {
            toast.error('Failed to create project');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    if (!account) {
        return (
            <div className="max-w-2xl mx-auto text-center py-20">
                <div className="text-6xl mb-4">🔒</div>
                <h2 className="text-3xl font-bold mb-4">Connect Your Wallet</h2>
                <p className="text-dark-300">Please connect your wallet to create a project</p>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="max-w-2xl mx-auto text-center py-20">
                <div className="text-6xl mb-4">📝</div>
                <h2 className="text-3xl font-bold mb-4">Register First</h2>
                <p className="text-dark-300">Please register your account before creating a project</p>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
                    Create New Project
                </h1>
                <p className="text-dark-300 text-lg">
                    Launch your crowdfunding campaign with built-in DAO governance
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-dark-800 rounded-2xl p-8 border border-dark-700"
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Project Name */}
                    <div>
                        <label className="block text-sm font-medium text-dark-300 mb-2">
                            Project Name *
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                            placeholder="My Awesome Project"
                            required
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-dark-300 mb-2">
                            Description *
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="5"
                            className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none"
                            placeholder="Describe your project in detail..."
                            required
                        />
                    </div>

                    {/* Goal Amount */}
                    <div>
                        <label className="block text-sm font-medium text-dark-300 mb-2">
                            Funding Goal (ETH) *
                        </label>
                        <input
                            type="number"
                            name="goalAmount"
                            value={formData.goalAmount}
                            onChange={handleChange}
                            step="0.1"
                            min="0.1"
                            className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                            placeholder="10"
                            required
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium text-dark-300 mb-2">
                            Category *
                        </label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none capitalize"
                            required
                        >
                            {categories.map((cat) => (
                                <option key={cat} value={cat} className="capitalize">
                                    {cat}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Image URL */}
                    <div>
                        <label className="block text-sm font-medium text-dark-300 mb-2">
                            Image URL (optional)
                        </label>
                        <input
                            type="url"
                            name="imageUrl"
                            value={formData.imageUrl}
                            onChange={handleChange}
                            className="w-full px-4 py-3 bg-dark-900 border border-dark-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                            placeholder="https://example.com/image.jpg"
                        />
                        <p className="text-xs text-dark-400 mt-2">
                            If left empty, a random image will be generated
                        </p>
                    </div>

                    {/* Submit Button */}
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={loading}
                        className="w-full px-6 py-4 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-xl font-bold text-lg hover:shadow-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Creating Project...' : 'Create Project'}
                    </motion.button>
                </form>

                {/* Info Box */}
                <div className="mt-8 p-4 bg-primary-500/10 border border-primary-500/20 rounded-xl">
                    <h3 className="font-semibold text-primary-400 mb-2">What happens next?</h3>
                    <ul className="space-y-2 text-sm text-dark-300">
                        <li>✅ Your project will be deployed with a new crowdfund contract</li>
                        <li>✅ A governance token will be created for your project</li>
                        <li>✅ Contributors will receive governance tokens (1 ETH = 1000 tokens)</li>
                        <li>✅ Token holders can vote on fund utilization proposals</li>
                    </ul>
                </div>
            </motion.div>
        </div>
    );
};

export default CreateProject;
