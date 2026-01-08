import React, { createContext, useState, useContext, useEffect } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../config';
import { userAPI } from '../api';

const Web3Context = createContext();

export const useWeb3 = () => {
    const context = useContext(Web3Context);
    if (!context) {
        throw new Error('useWeb3 must be used within Web3Provider');
    }
    return context;
};

export const Web3Provider = ({ children }) => {
    const [account, setAccount] = useState(null);
    const [contract, setContract] = useState(null);
    const [provider, setProvider] = useState(null);
    const [signer, setSigner] = useState(null);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);

    const connectWallet = async () => {
        try {
            if (typeof window.ethereum === 'undefined') {
                throw new Error('Please install MetaMask!');
            }

            setLoading(true);
            const provider = new ethers.BrowserProvider(window.ethereum);
            const accounts = await provider.send("eth_requestAccounts", []);
            const signer = await provider.getSigner();
            const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

            setProvider(provider);
            setSigner(signer);
            setContract(contract);
            setAccount(accounts[0]);

            // Try to get user from backend
            try {
                const response = await userAPI.getUser(accounts[0]);
                setUser(response.data);
            } catch (error) {
                console.log('User not registered yet');
            }

            return { success: true, account: accounts[0] };
        } catch (error) {
            console.error('Error connecting wallet:', error);
            return { success: false, error: error.message };
        } finally {
            setLoading(false);
        }
    };

    const disconnectWallet = () => {
        setAccount(null);
        setContract(null);
        setProvider(null);
        setSigner(null);
        setUser(null);
    };

    const registerUser = async (username, email, profileImage) => {
        try {
            const response = await userAPI.register({
                address: account,
                username,
                email,
                profileImage
            });
            setUser(response.data.user);
            return { success: true, user: response.data.user };
        } catch (error) {
            console.error('Error registering user:', error);
            return { success: false, error: error.message };
        }
    };

    // Listen for account changes
    useEffect(() => {
        if (window.ethereum) {
            window.ethereum.on('accountsChanged', (accounts) => {
                if (accounts.length === 0) {
                    disconnectWallet();
                } else {
                    setAccount(accounts[0]);
                }
            });

            window.ethereum.on('chainChanged', () => {
                window.location.reload();
            });
        }

        return () => {
            if (window.ethereum) {
                window.ethereum.removeAllListeners();
            }
        };
    }, []);

    const value = {
        account,
        contract,
        provider,
        signer,
        user,
        loading,
        connectWallet,
        disconnectWallet,
        registerUser
    };

    return <Web3Context.Provider value={value}>{children}</Web3Context.Provider>;
};
