import React from 'react';
import { motion } from 'framer-motion';
import { useWeb3 } from '../context/Web3Context';

const Profile = () => {
    const { account, user } = useWeb3();

    if (!account) {
        return (
            <div className="max-w-2xl mx-auto text-center py-20">
                <div className="text-6xl mb-4">🔒</div>
                <h2 className="text-3xl font-bold mb-4">Connect Your Wallet</h2>
                <p className="text-dark-300">Please connect your wallet to view your profile</p>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="max-w-2xl mx-auto text-center py-20">
                <div className="text-6xl mb-4">📝</div>
                <h2 className="text-3xl font-bold mb-4">Register Your Account</h2>
                <p className="text-dark-300">Please register to create your profile</p>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-dark-800 rounded-2xl p-8 border border-dark-700 mb-8"
            >
                <div className="flex items-center gap-6 mb-8">
                    <img
                        src={user.profileImage}
                        alt={user.username}
                        className="w-24 h-24 rounded-full border-4 border-primary-500"
                    />
                    <div>
                        <h1 className="text-3xl font-bold mb-2">{user.username}</h1>
                        <p className="text-dark-300 font-mono text-sm mb-2">{user.address}</p>
                        <p className="text-dark-400 text-sm">{user.email}</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-dark-900 rounded-xl p-4 border border-dark-700">
                        <p className="text-dark-400 text-sm mb-1">Total Contributed</p>
                        <p className="text-2xl font-bold text-primary-400">
                            {user.totalContributed} ETH
                        </p>
                    </div>
                    <div className="bg-dark-900 rounded-xl p-4 border border-dark-700">
                        <p className="text-dark-400 text-sm mb-1">Projects Created</p>
                        <p className="text-2xl font-bold">{user.projectsCreated}</p>
                    </div>
                    <div className="bg-dark-900 rounded-xl p-4 border border-dark-700">
                        <p className="text-dark-400 text-sm mb-1">Projects Backed</p>
                        <p className="text-2xl font-bold">{user.projectsBacked}</p>
                    </div>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-dark-800 rounded-2xl p-8 border border-dark-700"
            >
                <h2 className="text-2xl font-bold mb-4">Activity</h2>
                <div className="text-center py-12 text-dark-400">
                    <div className="text-5xl mb-2">📊</div>
                    <p>Your activity will appear here</p>
                </div>
            </motion.div>
        </div>
    );
};

export default Profile;
