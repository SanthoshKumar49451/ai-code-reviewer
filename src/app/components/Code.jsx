"use client"

import React, { useState } from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import { 
  Code2, 
  Send, 
  Sparkles, 
  FileCode, 
  CheckCircle, 
  AlertTriangle, 
  Lightbulb, 
  Zap,
  Loader2,
  Copy,
  Trash2
} from 'lucide-react';

const CodeReviewApp = () => {
  const [code, setCode] = useState('');
  const [review, setReview] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [hasReviewed, setHasReviewed] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!code.trim()) {
      toast.error('Please enter some code to review');
      return;
    }

    setIsLoading(true);
    setHasReviewed(false);

    const toastId = toast.loading('Analyzing your code...', {
      duration: Infinity,
    });

    try {
      const response = await axios.post('/api/ai', {
        code: code.trim()
      }, {
        timeout: 30000, // 30 second timeout
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (response.data.success) {
        setReview(response.data.data);
        setHasReviewed(true);
        toast.success('Code review completed successfully!', {
          id: toastId,
        });
      } else {
        throw new Error(response.data.error || 'Review failed');
      }
    } catch (error) {
      console.error('Review error:', error);
      
      if (error.code === 'ECONNABORTED') {
        toast.error('Request timed out. Please try again.', { id: toastId });
      } else if (error.response) {
        const errorMsg = error.response.data?.error || 'Server error occurred';
        toast.error(errorMsg, { id: toastId });
      } else if (error.request) {
        toast.error('Network error. Check your connection.', { id: toastId });
      } else {
        toast.error('An unexpected error occurred', { id: toastId });
      }
      
      setReview('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setCode('');
    setReview('');
    setHasReviewed(false);
    toast.success('Code cleared');
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success('Copied to clipboard!');
    } catch (err) {
      toast.error('Failed to copy to clipboard');
    }
  };

  const exampleCode = `function fetchData() {
    let data = fetch('/api/data').then(response => response.json());
    return data;
}

// Another example with issues
const processUsers = (users) => {
    var result = [];
    for (var i = 0; i < users.length; i++) {
        if (users[i].age >= 18) {
            result.push(users[i]);
        }
    }
    return result;
}`;

  const loadExample = () => {
    setCode(exampleCode);
    toast.success('Example code loaded');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">
      {/* React Hot Toast */}
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'rgba(30, 41, 59, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#fff',
            backdropFilter: 'blur(8px)',
          },
          success: {
            iconTheme: {
              primary: '#22c55e',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#fff',
            },
          },
          loading: {
            iconTheme: {
              primary: '#a855f7',
              secondary: '#fff',
            },
          },
        }}
      />

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 flex items-center justify-center">
          <div className="bg-slate-800 p-6 rounded-xl border border-white/10 flex items-center gap-3">
            <Loader2 className="w-6 h-6 text-purple-400 animate-spin" />
            <div>
              <p className="text-white font-semibold">Analyzing Code...</p>
              <p className="text-slate-300 text-sm">This may take a few seconds</p>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-sm bg-white/5 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500">
                <Code2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">AI Code Reviewer</h1>
                <p className="text-purple-200">Senior-level code analysis powered by AI</p>
              </div>
            </div>
            
            {/* Status indicator */}
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${isLoading ? 'bg-yellow-400 animate-pulse' : hasReviewed ? 'bg-green-400' : 'bg-slate-400'}`}></div>
              <span className="text-sm text-slate-300">
                {isLoading ? 'Analyzing...' : hasReviewed ? 'Review Complete' : 'Ready'}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8 h-full">
          {/* Code Input Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileCode className="w-5 h-5 text-purple-400" />
                <h2 className="text-xl font-semibold text-white">Your Code</h2>
                <span className="px-2 py-1 text-xs bg-purple-500/20 text-purple-300 rounded-md">
                  {code.length} chars
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleClear}
                  disabled={isLoading}
                  className="px-3 py-1.5 text-sm bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg border border-red-500/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative group">
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Paste your code here for review...

// Start typing or paste your code here
// The AI will analyze it for:
// • Best practices
// • Performance issues
// • Bug detection
// • Improvement suggestions"
                  className="w-full h-96 p-4 bg-slate-800/50 border border-white/10 rounded-xl text-white placeholder-slate-400 font-mono text-sm resize-none focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 backdrop-blur-sm transition-all duration-200 group-hover:border-white/20"
                  disabled={isLoading}
                />
                {code && (
                  <button
                    type="button"
                    onClick={() => copyToClipboard(code)}
                    className="absolute top-4 right-4 p-2 bg-slate-700/50 hover:bg-slate-700/70 text-slate-300 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={!code.trim() || isLoading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-slate-600 disabled:to-slate-600 text-white font-semibold rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing Code...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Review Code
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            {/* Features */}
            
          </div>

          {/* Review Results Section */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <h2 className="text-xl font-semibold text-white">AI Review</h2>
              </div>
              {hasReviewed && (
                <button
                  onClick={() => copyToClipboard(review)}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm bg-green-500/20 text-green-300 rounded-lg border border-green-500/30 hover:bg-green-500/30 transition-colors duration-200"
                >
                  <Copy className="w-3 h-3" />
                  Copy Review
                </button>
              )}
            </div>

            <div className="relative min-h-96">
              {!hasReviewed && !isLoading ? (
                <div className="h-96 flex items-center justify-center bg-slate-800/30 border border-dashed border-white/20 rounded-xl">
                  <div className="text-center">
                    <Code2 className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                    <p className="text-slate-400 mb-2">No review yet</p>
                    <p className="text-sm text-slate-500">Submit your code to see the AI analysis</p>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-800/50 border border-white/10 rounded-xl backdrop-blur-sm">
                  {isLoading ? (
                    <div className="h-96 flex items-center justify-center">
                      <div className="text-center">
                        <Loader2 className="w-8 h-8 text-purple-400 animate-spin mx-auto mb-4" />
                        <p className="text-white font-medium">Analyzing your code...</p>
                        <p className="text-slate-400 text-sm mt-1">This may take up to 30 seconds</p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 max-h-96 overflow-y-auto">
                      <pre className="whitespace-pre-wrap text-sm text-slate-200 font-mono leading-relaxed">
                        {review}
                      </pre>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Review Status */}
            {hasReviewed && (
              <div className="flex items-center justify-between p-4 bg-green-500/10 border border-green-500/20 rounded-xl">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-300 font-medium">Review Complete</span>
                </div>
                <span className="text-green-200 text-sm">
                  Analysis finished successfully
                </span>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default CodeReviewApp;