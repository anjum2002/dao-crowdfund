import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWeb3 } from '../context/Web3Context';
import toast from 'react-hot-toast';

const Navbar = () => {
    const { account, user, connectWallet, disconnectWallet, registerUser } = useWeb3();
    const [showRegisterModal, setShowRegisterModal] = useState(false);
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');

    const handleConnect = async () => {
        const result = await connectWallet();
        if (result.success) {
            toast.success('Wallet connected!');
        } else {
            toast.error(result.error);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        const result = await registerUser(username, email);
        if (result.success) {
            toast.success('Registration successful!');
            setShowRegisterModal(false);
            setUsername('');
            setEmail('');
        } else {
            toast.error(result.error);
        }
    };

    return (
        <>
            <nav className="bg-dark-800/50 backdrop-blur-lg border-b border-dark-700 sticky top-0 z-50">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between h-16">
                        <Link to="/" className="flex items-center space-x-2">
                            <motion.div
                                whileHover={{ scale: 1.1, rotate: 180 }}
                                transition={{ duration: 0.3 }}
                                className="text-3xl"
                            >
                                🏛️
                            </motion.div>
                            <span className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
                                DAO Crowdfund
                            </span>
                        </Link>

                        <div className="hidden md:flex items-center space-x-8">
                            <NavLink to="/">Home</NavLink>
                            <NavLink to="/projects">Projects</NavLink>
                            <NavLink to="/create-project">Create</NavLink>
                            {account && <NavLink to="/dashboard">Dashboard</NavLink>}
                            {account && <NavLink to="/profile">Profile</NavLink>}
                        </div>

                        <div className="flex items-center space-x-4">
                            {account ? (
                                <>
                                    {!user && (
                                        <motion.button
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => setShowRegisterModal(true)}
                                            className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-semibold hover:shadow-glow transition-all"
                                        >
                                            Register
                                        </motion.button>
                                    )}
                                    <div className="flex items-center space-x-3 bg-dark-700 rounded-lg px-4 py-2">
                                        {user && (
                                            <img 
                                                src={user.profileImage} 
                                                alt="Profile" 
                                                className="w-8 h-8 rounded-full"
                                            />
                                        )}
                                        <div>
                                            {user && (
                                                <p className="text-xs text-dark-300">{user.username}</p>
                                            )}
                                            <p className="text-sm font-mono">
                                                {account.slice(0, 6)}...{account.slice(-4)}
                                            </p>
                                        </div>
                                    </div>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={disconnectWallet}
                                        className="px-4 py-2 bg-red-500/20 text-red-400 rounded-lg font-semibold hover:bg-red-500/30 transition-all"
                                    >
                                        Disconnect
                                    </motion.button>
                                </>
                            ) : (
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={handleConnect}
                                    className="px-6 py-2 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-glow transition-all"
                                >
                                    Connect Wallet
                                </motion.button>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Register Modal */}
            {showRegisterModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-dark-800 rounded-2xl p-8 max-w-md w-full border border-dark-700"
                    >
                        <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
                            Register Your Account
                        </h2>
                        <form onSubmit={handleRegister} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-dark-300 mb-2">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full px-4 py-2 bg-dark-900 border border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-dark-300 mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-2 bg-dark-900 border border-dark-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                    required
                                />
                            </div>
                            <div className="flex space-x-4 mt-6">
                                <button
                                    type="submit"
                                    className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-glow transition-all"
                                >
                                    Register
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowRegisterModal(false)}
                                    className="flex-1 px-6 py-3 bg-dark-700 text-dark-300 rounded-lg font-semibold hover:bg-dark-600 transition-all"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </>
    );
};

const NavLink = ({ to, children }) => (
    <Link to={to}>
        <motion.span
            whileHover={{ scale: 1.05 }}
            className="text-dark-300 hover:text-white transition-colors font-medium"
        >
            {children}
        </motion.span>
    </Link>
);

export default Navbar;
