import React, { useState } from 'react';
import config from '../constants.js';

const LandingPage = ({ onLogin }) => {
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password');

  const handleDemoLogin = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
          Newton vs. Lagrange
        </h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8">
          Explore, debate, and vote on the groundbreaking contributions of two of history's greatest mathematical minds.
        </p>
        <div className="bg-gray-800 p-8 rounded-xl shadow-2xl w-full max-w-md mx-auto">
            <h2 class="text-2xl font-bold mb-6">Try the Demo</h2>
            <form onSubmit={handleDemoLogin} className="space-y-4">
                 <div>
                    <label htmlFor="email" class="block text-sm font-medium text-gray-400 text-left">Email</label>
                    <input 
                        type="email" 
                        id="email"
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" 
                    />
                </div>
                <div>
                    <label htmlFor="password" class="block text-sm font-medium text-gray-400 text-left">Password</label>
                    <input 
                        type="password" 
                        id="password"
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)}
                        className="mt-1 block w-full bg-gray-700 border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500" 
                    />
                </div>
                <button 
                    type="submit"
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition duration-150 ease-in-out"
                >
                    Login as Demo User
                </button>
            </form>
            <div className="mt-6 text-center">
                <a 
                    href={`${config.BACKEND_URL}/admin`} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-indigo-400 hover:text-indigo-300"
                >
                    Access the Admin Panel
                </a>
            </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
