import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { candidateAPI } from '../services/api';
import { Button } from './ui/button';

const Dashboard = ({ onLogout }) => {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCandidates();
  }, []);

  const fetchCandidates = async () => {
    try {
      const response = await candidateAPI.getAllCandidates();
      if (response.data.success) {
        setCandidates(response.data.candidates);
      }
    } catch (err) {
      console.error('Error fetching candidates:', err);
      setError(`Failed to fetch candidates: ${err.response?.data?.error || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'applied':
        return 'bg-blue-100 text-blue-800';
      case 'interviewed':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'hired':
        return 'bg-purple-100 text-purple-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getLatestScore = (candidate) => {
    if (candidate.interviews && candidate.interviews.length > 0) {
      const latestInterview = candidate.interviews[candidate.interviews.length - 1];
      return latestInterview.finalScore || 'In Progress';
    }
    return 'Not Started';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">InterPrep Dashboard</h1>
              <p className="text-gray-600">AI-Powered Interview Assistant</p>
            </div>
            <div className="flex space-x-4">
              <Link to="/add-candidate">
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                  Add Candidate
                </Button>
              </Link>
              <Button
                onClick={onLogout}
                className="bg-gray-600 hover:bg-gray-700 text-white"
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          {error && (
            <div className="mb-4 bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">{candidates.length}</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Total Candidates
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {candidates.length}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {candidates.filter(c => c.status === 'interviewed').length}
                      </span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        In Progress
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {candidates.filter(c => c.status === 'interviewed').length}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {candidates.filter(c => c.status === 'completed').length}
                      </span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Completed
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {candidates.filter(c => c.status === 'completed').length}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {candidates.filter(c => c.status === 'hired').length}
                      </span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Hired
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {candidates.filter(c => c.status === 'hired').length}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Candidates Table */}
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                All Candidates
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                Manage and review candidate interviews
              </p>
            </div>
            {candidates.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">No candidates yet. Add your first candidate!</p>
                <Link to="/add-candidate">
                  <Button className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white">
                    Add Candidate
                  </Button>
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {candidates.map((candidate) => (
                  <li key={candidate._id}>
                    <div className="px-4 py-4 flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                            <span className="text-indigo-600 font-medium">
                              {candidate.name.charAt(0).toUpperCase()}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {candidate.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {candidate.email} • {candidate.phone}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(candidate.status)}`}>
                          {candidate.status}
                        </span>
                        <div className="text-sm text-gray-500">
                          Score: {getLatestScore(candidate)}
                        </div>
                        <div className="flex space-x-2">
                          {candidate.status === 'applied' && (
                            <Link to={`/interview/${candidate._id}`}>
                              <Button className="bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1">
                                Start Interview
                              </Button>
                            </Link>
                          )}
                          {candidate.interviews && candidate.interviews.length > 0 && (
                            <Link to={`/results/${candidate._id}/${candidate.interviews.length - 1}`}>
                              <Button className="bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1">
                                View Results
                              </Button>
                            </Link>
                          )}
                          <a
                            href={candidate.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-900 text-xs"
                          >
                            View Resume
                          </a>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;