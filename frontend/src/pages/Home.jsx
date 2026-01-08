import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useWeb3 } from '../context/Web3Context';

const Home = () => {
    const { account, connectWallet } = useWeb3();

    return (
        <div className="max-w-7xl mx-auto">
            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center py-20"
            >
                <motion.h1
                    className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                    animate={{ backgroundPosition: ['0%', '100%'] }}
                    transition={{ duration: 5, repeat: Infinity, repeatType: 'reverse' }}
                >
                    DAO Crowdfund
                </motion.h1>
                <p className="text-xl md:text-2xl text-dark-300 mb-12 max-w-3xl mx-auto">
                    Decentralized crowdfunding with transparent DAO governance. 
                    Fund projects, earn governance tokens, and vote on fund utilization.
                </p>

                <div className="flex flex-wrap justify-center gap-4">
                    {account ? (
                        <>
                            <Link to="/projects">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-xl font-bold text-lg hover:shadow-glow transition-all"
                                >
                                    Explore Projects
                                </motion.button>
                            </Link>
                            <Link to="/create-project">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-8 py-4 bg-dark-700 text-white rounded-xl font-bold text-lg border border-dark-600 hover:border-primary-500 transition-all"
                                >
                                    Create Project
                                </motion.button>
                            </Link>
                        </>
                    ) : (
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={connectWallet}
                            className="px-8 py-4 bg-gradient-to-r from-primary-500 to-purple-500 text-white rounded-xl font-bold text-lg hover:shadow-glow transition-all"
                        >
                            Connect Wallet to Start
                        </motion.button>
                    )}
                </div>
            </motion.div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-8 py-16">
                <FeatureCard
                    icon="🎫"
                    title="Earn Governance Tokens"
                    description="Receive governance tokens based on your contribution. 1 ETH = 1000 DGOV tokens"
                    delay={0.1}
                />
                <FeatureCard
                    icon="🗳️"
                    title="Democratic Voting"
                    description="Vote on proposals with weighted voting power based on your governance tokens"
                    delay={0.2}
                />
                <FeatureCard
                    icon="🔒"
                    title="Trustless & Transparent"
                    description="All transactions on-chain. Funds released only with majority approval"
                    delay={0.3}
                />
                <FeatureCard
                    icon="💼"
                    title="Create Projects"
                    description="Launch your own crowdfunding campaign with built-in DAO governance"
                    delay={0.4}
                />
                <FeatureCard
                    icon="📊"
                    title="Real-time Analytics"
                    description="Track contributions, votes, and proposal status in real-time"
                    delay={0.5}
                />
                <FeatureCard
                    icon="⚡"
                    title="Fast & Secure"
                    description="Built on Ethereum/Polygon for speed, security, and low fees"
                    delay={0.6}
                />
            </div>

            {/* Stats Section */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="bg-gradient-to-r from-primary-500/10 to-purple-500/10 rounded-3xl p-12 my-16 border border-primary-500/20"
            >
                <div className="grid md:grid-cols-4 gap-8 text-center">
                    <StatItem number="$2.5M+" label="Total Funded" />
                    <StatItem number="150+" label="Active Projects" />
                    <StatItem number="5K+" label="Contributors" />
                    <StatItem number="98%" label="Success Rate" />
                </div>
            </motion.div>

            {/* How It Works */}
            <div className="py-16">
                <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-transparent">
                    How It Works
                </h2>
                <div className="grid md:grid-cols-4 gap-6">
                    <StepCard
                        number="1"
                        title="Connect Wallet"
                        description="Connect your MetaMask wallet to get started"
                    />
                    <StepCard
                        number="2"
                        title="Contribute ETH"
                        description="Support projects and receive governance tokens"
                    />
                    <StepCard
                        number="3"
                        title="Vote on Proposals"
                        description="Use your tokens to vote on fund utilization"
                    />
                    <StepCard
                        number="4"
                        title="Execute & Track"
                        description="Approved proposals execute automatically"
                    />
                </div>
            </div>
        </div>
    );
};

const FeatureCard = ({ icon, title, description, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        whileHover={{ y: -5 }}
        className="bg-dark-800/50 backdrop-blur-lg rounded-2xl p-6 border border-dark-700 hover:border-primary-500/50 transition-all"
    >
        <div className="text-5xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold mb-2 text-white">{title}</h3>
        <p className="text-dark-300">{description}</p>
    </motion.div>
);

const StatItem = ({ number, label }) => (
    <div>
        <div className="text-4xl font-bold text-primary-400 mb-2">{number}</div>
        <div className="text-dark-300">{label}</div>
    </div>
);

const StepCard = ({ number, title, description }) => (
    <motion.div
        whileHover={{ scale: 1.05 }}
        className="bg-dark-800 rounded-xl p-6 border border-dark-700 text-center"
    >
        <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-purple-500 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
            {number}
        </div>
        <h3 className="text-lg font-bold mb-2">{title}</h3>
        <p className="text-dark-300 text-sm">{description}</p>
    </motion.div>
);

export default Home;
