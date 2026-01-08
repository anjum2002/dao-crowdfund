import React from 'react';
import { motion } from 'framer-motion';
import { useWeb3 } from '../context/Web3Context';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { account, user } = useWeb3();

    if (!account) {
        return (
            <div className="max-w-2xl mx-auto text-center py-20">
                <div className="text-6xl mb-4">🔒</div>
                <h2 className="text-3xl font-bold mb-4">Connect Your Wallet</h2>
                <p className="text-dark-300">Please connect your wallet to access dashboard</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
                    Dashboard
                </h1>
                <p className="text-dark-300 text-lg">
                    Manage your projects and contributions
                </p>
            </motion.div>

            {/* Quick Stats */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
                <StatCard
                    icon="💰"
                    label="Total Contributed"
                    value={user ? `${user.totalContributed} ETH` : '0 ETH'}
                    color="from-green-500 to-emerald-500"
                />
                <StatCard
                    icon="🎯"
                    label="Projects Created"
                    value={user ? user.projectsCreated : 0}
                    color="from-blue-500 to-cyan-500"
                />
                <StatCard
                    icon="🤝"
                    label="Projects Backed"
                    value={user ? user.projectsBacked : 0}
                    color="from-purple-500 to-pink-500"
                />
                <StatCard
                    icon="🏆"
                    label="DGOV Tokens"
                    value={user ? user.totalContributed * 1000 : 0}
                    color="from-orange-500 to-red-500"
                />
            </div>

            {/* Quick Actions */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-dark-800 rounded-2xl p-8 border border-dark-700 mb-8"
            >
                <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>
                <div className="grid md:grid-cols-3 gap-4">
                    <Link to="/create-project">
                        <motion.div
                            whileHover={{ scale: 1.05, y: -5 }}
                            className="bg-gradient-to-r from-primary-500 to-purple-500 rounded-xl p-6 text-center cursor-pointer"
                        >
                            <div className="text-4xl mb-2">➕</div>
                            <h3 className="font-bold">Create Project</h3>
                        </motion.div>
                    </Link>
                    <Link to="/projects">
                        <motion.div
                            whileHover={{ scale: 1.05, y: -5 }}
                            className="bg-dark-900 border border-dark-700 rounded-xl p-6 text-center cursor-pointer hover:border-primary-500"
                        >
                            <div className="text-4xl mb-2">🔍</div>
                            <h3 className="font-bold">Explore Projects</h3>
                        </motion.div>
                    </Link>
                    <Link to="/profile">
                        <motion.div
                            whileHover={{ scale: 1.05, y: -5 }}
                            className="bg-dark-900 border border-dark-700 rounded-xl p-6 text-center cursor-pointer hover:border-primary-500"
                        >
                            <div className="text-4xl mb-2">👤</div>
                            <h3 className="font-bold">View Profile</h3>
                        </motion.div>
                    </Link>
                </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-dark-800 rounded-2xl p-8 border border-dark-700"
            >
                <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
                <div className="text-center py-12 text-dark-400">
                    <div className="text-5xl mb-2">📈</div>
                    <p>Your recent activity will appear here</p>
                </div>
            </motion.div>
        </div>
    );
};

const StatCard = ({ icon, label, value, color }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.05 }}
        className="bg-dark-800 rounded-xl p-6 border border-dark-700"
    >
        <div className={`text-4xl mb-2 bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
            {icon}
        </div>
        <p className="text-dark-400 text-sm mb-1">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
    </motion.div>
);

export default Dashboard;
