import React, { useEffect, useState, useCallback } from 'react';
import config from '../constants.js';
import { ArrowUpIcon, UserCircleIcon, TrashIcon } from '@heroicons/react/24/solid';

const DashboardPage = ({ user, onLogout, manifest }) => {
  const [figures, setFigures] = useState([]);
  const [argsByFigure, setArgsByFigure] = useState({});
  const [newArgument, setNewArgument] = useState({ title: '', content: '', figure: '' });

  const fetchData = useCallback(async () => {
    try {
      const figuresResponse = await manifest.from('Figure').find();
      setFigures(figuresResponse.data);

      const argsResponse = await manifest.from('Argument').find({ 
        include: ['author', 'figure'],
        sort: { votes: 'desc' }
      });

      const groupedArgs = argsResponse.data.reduce((acc, arg) => {
        const figureId = arg.figure.id;
        if (!acc[figureId]) {
          acc[figureId] = [];
        }
        acc[figureId].push(arg);
        return acc;
      }, {});
      setArgsByFigure(groupedArgs);

    } catch (error) {
      console.error("Failed to fetch data:", error);
    }
  }, [manifest]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleCreateArgument = async (e) => {
    e.preventDefault();
    if (!newArgument.title || !newArgument.content || !newArgument.figure) {
      alert('Please fill all fields.');
      return;
    }
    try {
      await manifest.from('Argument').create({ ...newArgument, author: user.id });
      setNewArgument({ title: '', content: '', figure: '' });
      fetchData(); // Refresh data
    } catch (error) {
      console.error('Failed to create argument:', error);
      alert('Could not create argument.');
    }
  };

  const handleVote = async (argument) => {
    try {
      await manifest.from('Argument').update(argument.id, { votes: argument.votes + 1 });
      fetchData(); // Refresh data
    } catch (error) {
      console.error('Failed to vote:', error);
    }
  };

  const handleDelete = async (argumentId) => {
    if (window.confirm('Are you sure you want to delete this argument?')) {
        try {
            await manifest.from('Argument').delete(argumentId);
            fetchData(); // Refresh data
        } catch (error) {
            console.error('Failed to delete argument:', error);
            alert('You can only delete your own arguments.');
        }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <header className="max-w-7xl mx-auto flex justify-between items-center mb-8 pb-4 border-b border-gray-300">
        <div>
            <h1 className="text-3xl font-bold text-gray-900">Newton vs. Lagrange</h1>
            <p className="text-gray-600">Welcome, {user.name}!</p>
        </div>
        <div className="flex items-center space-x-4">
            <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-indigo-600 hover:text-indigo-800">Admin Panel</a>
            <button onClick={onLogout} className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors">Logout</button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Post a New Argument</h2>
          <form onSubmit={handleCreateArgument} className="space-y-4">
            <input type="text" placeholder="Argument Title" value={newArgument.title} onChange={e => setNewArgument({...newArgument, title: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500" required />
            <textarea placeholder="Your argument content..." value={newArgument.content} onChange={e => setNewArgument({...newArgument, content: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md h-24 focus:ring-indigo-500 focus:border-indigo-500" required />
            <select value={newArgument.figure} onChange={e => setNewArgument({...newArgument, figure: e.target.value})} className="w-full p-2 border border-gray-300 rounded-md bg-white focus:ring-indigo-500 focus:border-indigo-500" required>
              <option value="">Select a Figure</option>
              {figures.map(fig => <option key={fig.id} value={fig.id}>{fig.name}</option>)}
            </select>
            <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">Submit Argument</button>
          </form>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {figures.map(figure => (
            <div key={figure.id} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center space-x-4 mb-6">
                {figure.portrait?.url && <img src={figure.portrait.url} alt={figure.name} className="w-20 h-20 rounded-full object-cover" />}
                <div>
                    <h2 className="text-2xl font-bold text-gray-900">{figure.name}</h2>
                    <p className="text-gray-600 text-sm italic">{figure.bio}</p>
                </div>
              </div>
              <div className="space-y-4">
                {(argsByFigure[figure.id] || []).map(arg => (
                  <div key={arg.id} className="bg-gray-50 p-4 rounded-lg border border-gray-200 flex justify-between items-start">
                    <div className="flex-grow">
                      <h3 className="font-semibold text-gray-800">{arg.title}</h3>
                      <p className="text-gray-700 text-sm mt-1">{arg.content}</p>
                      <div className="text-xs text-gray-500 mt-3 flex items-center">
                        <UserCircleIcon className="w-4 h-4 mr-1" /> {arg.author?.name || 'Anonymous'}
                        {arg.author?.id === user.id && (
                            <button onClick={() => handleDelete(arg.id)} className="ml-4 text-red-500 hover:text-red-700">
                                <TrashIcon className="w-4 h-4"/>
                            </button>
                        )}
                      </div>
                    </div>
                    <button onClick={() => handleVote(arg)} className="ml-4 flex-shrink-0 flex flex-col items-center justify-center bg-gray-200 hover:bg-indigo-100 text-gray-700 hover:text-indigo-700 rounded-md p-2 transition-colors">
                      <ArrowUpIcon className="w-5 h-5" />
                      <span className="font-bold text-sm">{arg.votes}</span>
                    </button>
                  </div>
                ))}
                {(argsByFigure[figure.id] || []).length === 0 && <p className="text-sm text-gray-500">No arguments yet. Be the first!</p>}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
