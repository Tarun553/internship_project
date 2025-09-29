import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { interviewAPI } from '../services/api';
import { Button } from './ui/button';

const InterviewResults = () => {
  const { candidateId, interviewIndex } = useParams();
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchInterviewResults();
  }, [candidateId, interviewIndex]);

  const fetchInterviewResults = async () => {
    try {
      const response = await interviewAPI.getInterviewStatus(candidateId, interviewIndex);
      if (response.data.success) {
        setInterview(response.data.interview);
      }
    } catch (err) {
      setError('Failed to fetch interview results');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-600';
    if (score >= 6) return 'text-yellow-600';
    if (score >= 4) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score) => {
    if (score >= 8) return 'bg-green-100';
    if (score >= 6) return 'bg-yellow-100';
    if (score >= 4) return 'bg-orange-100';
    return 'bg-red-100';
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'hard':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getOverallRating = (score) => {
    if (score >= 8) return 'Excellent';
    if (score >= 6) return 'Good';
    if (score >= 4) return 'Average';
    return 'Needs Improvement';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading interview results...</div>
      </div>
    );
  }

  if (error || !interview) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-lg mb-4">{error || 'Interview not found'}</div>
          <Link to="/dashboard">
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Interview Results</h1>
              <p className="text-gray-600">
                Interview completed on {new Date(interview.completedAt).toLocaleDateString()}
              </p>
            </div>
            <Link to="/dashboard">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overall Score Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="text-center">
            <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full ${getScoreBgColor(interview.finalScore)} mb-4`}>
              <span className={`text-3xl font-bold ${getScoreColor(interview.finalScore)}`}>
                {interview.finalScore}/10
              </span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {getOverallRating(interview.finalScore)}
            </h2>
            <p className="text-gray-600 mb-6">Overall Interview Performance</p>
            
            {/* Score breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {interview.questions.filter(q => q.difficulty === 'easy' && q.answer).length}/2
                </div>
                <div className="text-sm text-gray-600">Easy Questions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600">
                  {interview.questions.filter(q => q.difficulty === 'medium' && q.answer).length}/2
                </div>
                <div className="text-sm text-gray-600">Medium Questions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {interview.questions.filter(q => q.difficulty === 'hard' && q.answer).length}/2
                </div>
                <div className="text-sm text-gray-600">Hard Questions</div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Summary */}
        {interview.summary && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">AI Assessment Summary</h3>
            
            {/* Overall Score */}
            {interview.summary.overallScore && (
              <div className="mb-6">
                <div className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                  <span className="text-lg font-semibold text-gray-700">Overall Score</span>
                  <span className={`text-2xl font-bold ${getScoreColor(interview.summary.overallScore)}`}>
                    {interview.summary.overallScore}/10
                  </span>
                </div>
              </div>
            )}

            {/* Strengths */}
            {interview.summary.strengths && interview.summary.strengths.length > 0 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-green-700 mb-3">Strengths</h4>
                <ul className="bg-green-50 border-l-4 border-green-400 p-4 space-y-2">
                  {interview.summary.strengths.map((strength, index) => (
                    <li key={index} className="text-green-800 flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Weaknesses */}
            {interview.summary.weaknesses && interview.summary.weaknesses.length > 0 && (
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-red-700 mb-3">Areas for Improvement</h4>
                <ul className="bg-red-50 border-l-4 border-red-400 p-4 space-y-2">
                  {interview.summary.weaknesses.map((weakness, index) => (
                    <li key={index} className="text-red-800 flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      {weakness}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Recommendation */}
            {interview.summary.recommendation && (
              <div className="bg-blue-50 border-l-4 border-blue-400 p-4">
                <h4 className="text-lg font-semibold text-blue-700 mb-2">Recommendation</h4>
                <p className="text-blue-800 leading-relaxed">{interview.summary.recommendation}</p>
              </div>
            )}
          </div>
        )}

        {/* Detailed Question Results */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Question-by-Question Analysis</h3>
          <div className="space-y-6">
            {interview.questions.map((question, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <span className="text-sm font-medium text-gray-600 mr-2">
                        Question {index + 1}
                      </span>
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(question.difficulty)}`}>
                        {question.difficulty.toUpperCase()}
                      </span>
                    </div>
                    <h4 className="text-lg font-medium text-gray-900 mb-2">
                      {question.questionText}
                    </h4>
                  </div>
                  {question.answer && (
                    <div className="text-right">
                      <div className={`text-2xl font-bold ${getScoreColor(question.answer.score)}`}>
                        {question.answer.score}/10
                      </div>
                      <div className="text-xs text-gray-500">Score</div>
                    </div>
                  )}
                </div>
                
                {question.answer ? (
                  <div>
                    <h5 className="text-sm font-medium text-gray-700 mb-2">Answer:</h5>
                    <div className="bg-gray-50 rounded-md p-4 mb-2">
                      <p className="text-gray-700">{question.answer.text}</p>
                    </div>
                    <div className="text-xs text-gray-500">
                      Submitted: {new Date(question.answer.submittedAt).toLocaleString()}
                    </div>
                  </div>
                ) : (
                  <div className="bg-red-50 border border-red-200 rounded-md p-4">
                    <p className="text-red-700 text-sm">No answer provided</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-center space-x-4">
          <Link to="/dashboard">
            <Button className="bg-gray-600 hover:bg-gray-700 text-white">
              Back to Dashboard
            </Button>
          </Link>
          <Button
            onClick={() => window.print()}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Print Results
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InterviewResults;