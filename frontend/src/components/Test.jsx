import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { publicAPI } from '../services/api';
import { Button } from './ui/button';

const Test = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState('welcome'); // 'welcome', 'register', 'interview', 'completed'
  const [candidateId, setCandidateId] = useState(null);
  const [interviewData, setInterviewData] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Interview states
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState('');
  const [timeLeft, setTimeLeft] = useState(0);
  const [interviewIndex, setInterviewIndex] = useState(0);

  // Timer effect
  useEffect(() => {
    let timer;
    if (timeLeft > 0 && step === 'interview') {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    } else if (timeLeft === 0 && step === 'interview' && interviewData && !loading) {
      // Auto-submit when time runs out
      submitAnswer();
    }
    return () => clearTimeout(timer);
  }, [timeLeft, step, loading]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const submitFormData = new FormData();
    submitFormData.append('name', formData.name);
    submitFormData.append('email', formData.email);
    submitFormData.append('phone', formData.phone);
    submitFormData.append('file', file);

    try {
      const response = await publicAPI.addCandidate(submitFormData);
      if (response.data.candidate) {
        setCandidateId(response.data.candidate._id);
        setSuccess('Registration successful! Starting your interview...');
        setTimeout(() => {
          startInterview(response.data.candidate._id);
        }, 2000);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to register candidate');
    } finally {
      setLoading(false);
    }
  };

  const startInterview = async (id) => {
    setLoading(true);
    try {
      const response = await publicAPI.startInterview({
        candidateId: id,
        role: 'Full Stack Developer'
      });
      
      if (response.data.success) {
        setInterviewData(response.data);
        setInterviewIndex(response.data.interviewIndex);
        setCurrentQuestion(response.data.currentQuestion);
        setTimeLeft(response.data.question?.timeLimit || 60);
        setStep('interview');
      } else {
        throw new Error('Interview start failed');
      }
    } catch (err) {
      console.error('Start interview error:', err);
      setError(err.response?.data?.error || 'Failed to start interview');
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim() && timeLeft > 0) {
      setError('Please provide an answer');
      return;
    }

    setLoading(true);
    try {
      const response = await publicAPI.submitAnswer({
        candidateId,
        interviewIndex,
        questionIndex: currentQuestion,
        answer: answer || 'No answer provided (time expired)'
      });

      if (response.data.success) {
        if (response.data.completed) {
          setStep('completed');
        } else {
          setCurrentQuestion(response.data.currentQuestion);
          setAnswer('');
          setTimeLeft(response.data.question.timeLimit || 60);
          setInterviewData(prev => ({
            ...prev,
            question: response.data.question,
            currentQuestion: response.data.currentQuestion
          }));
        }
      }
    } catch (err) {
      setError('Failed to submit answer');
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimeColor = () => {
    if (timeLeft <= 10) return 'text-red-600';
    if (timeLeft <= 30) return 'text-yellow-600';
    return 'text-green-600';
  };

  // Welcome Step
  if (step === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="mb-6">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-indigo-100 mb-4">
              <svg className="h-8 w-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">InterPrep</h1>
            <p className="text-gray-600 mb-6">AI-Powered Interview Assistant</p>
            <div className="bg-blue-50 rounded-md p-4 mb-6 text-left">
              <h3 className="font-medium text-blue-900 mb-2">What to expect:</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Upload your resume (PDF format)</li>
                <li>• Answer 6 AI-generated questions</li>
                <li>• Get instant scoring and feedback</li>
                <li>• Complete process takes ~10 minutes</li>
              </ul>
            </div>
          </div>
          <Button
            onClick={() => setStep('register')}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            Start Interview Test
          </Button>
          <div className="mt-4 text-center">
            <Link to="/login" className="text-sm text-indigo-600 hover:text-indigo-500">
              Are you an interviewer? Login here
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Registration Step
  if (step === 'register') {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900">Register for Interview</h2>
            <p className="mt-2 text-sm text-gray-600">
              Upload your resume and basic information
            </p>
          </div>

          <div className="bg-white py-8 px-6 shadow rounded-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}
              {success && (
                <div className="bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded">
                  {success}
                </div>
              )}

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="file" className="block text-sm font-medium text-gray-700">
                  Resume (PDF)
                </label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                  <div className="space-y-1 text-center">
                    <svg
                      className="mx-auto h-12 w-12 text-gray-400"
                      stroke="currentColor"
                      fill="none"
                      viewBox="0 0 48 48"
                    >
                      <path
                        d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="flex text-sm text-gray-600">
                      <label
                        htmlFor="file"
                        className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500"
                      >
                        <span>Upload your resume</span>
                        <input
                          id="file"
                          name="file"
                          type="file"
                          className="sr-only"
                          accept=".pdf"
                          required
                          onChange={handleFileChange}
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PDF up to 5MB</p>
                    {file && (
                      <p className="text-sm text-green-600 mt-2">
                        Selected: {file.name}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <Button
                  type="button"
                  onClick={() => setStep('welcome')}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-700"
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white"
                  disabled={loading}
                >
                  {loading ? 'Registering...' : 'Start Interview'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Interview Step
  if (step === 'interview' && interviewData) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Interview Test</h1>
                <p className="text-sm text-gray-600">{formData.name}</p>
              </div>
              <div className="text-right">
                <div className="text-sm text-gray-500">
                  Question {currentQuestion + 1} of {interviewData.totalQuestions}
                </div>
                <div className={`text-2xl font-bold ${getTimeColor()}`}>
                  {formatTime(timeLeft)}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white border-b">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="py-2">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / interviewData.totalQuestions) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Question Section */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            {error && (
              <div className="mb-6 bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <div className="mb-6">
              <div className="flex items-center mb-4">
                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                  interviewData.question?.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                  interviewData.question?.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {interviewData.question?.difficulty?.toUpperCase() || 'EASY'}
                </span>
                <span className="ml-2 text-sm text-gray-600">
                  Time Limit: {interviewData.question?.timeLimit || 60}s
                </span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {interviewData.question?.questionText || 'Loading question...'}
              </h2>
            </div>

            <div className="mb-6">
              <label htmlFor="answer" className="block text-sm font-medium text-gray-700 mb-2">
                Your Answer
              </label>
              <textarea
                id="answer"
                rows={6}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Type your answer here..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
              />
            </div>

            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">
                {answer.length} characters
              </div>
              <Button
                onClick={submitAnswer}
                disabled={loading}
                className="bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                {loading ? 'Submitting...' : currentQuestion === interviewData.totalQuestions - 1 ? 'Finish Interview' : 'Next Question'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Completed Step
  if (step === 'completed') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
            <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Interview Completed!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for completing the interview test. Our team will review your responses and get back to you soon.
          </p>
          <div className="bg-blue-50 rounded-md p-4 mb-6">
            <p className="text-sm text-blue-800">
              <strong>What's next?</strong><br/>
              • Your responses have been scored by AI<br/>
              • Results are available to interviewers<br/>
              • You'll be contacted within 24-48 hours
            </p>
          </div>
          <Button
            onClick={() => {
              setStep('welcome');
              setFormData({ name: '', email: '', phone: '' });
              setFile(null);
              setCandidateId(null);
              setInterviewData(null);
              setCurrentQuestion(0);
              setAnswer('');
            }}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            Take Another Test
          </Button>
        </div>
      </div>
    );
  }

  return null;
};

export default Test;