import React, { useState, useCallback, useEffect } from 'react';
import { GoogleOAuthProvider, useGoogleLogin, googleLogout } from '@react-oauth/google';
import KeywordInputForm from './components/KeywordInputForm';
import ResultsTable from './components/ResultsTable';
import DownloadButton from './components/DownloadButton';
import Loader from './components/Loader';
import { generateKeywordPlan } from './services/googleAdsService';
import type { KeywordPlannerResult, AuthState, UserProfile } from './types';
import GoogleIcon from './components/icons/GoogleIcon';

const CLIENT_ID = '326577720129-8usgk16b3m1a16sg7d0v0spacdnfgm6f.apps.googleusercontent.com';

const AppContent: React.FC = () => {
  const [user, setUser] = useState<AuthState | null>(null);
  const [keyword, setKeyword] = useState<string>('');
  const [planData, setPlanData] = useState<KeywordPlannerResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        localStorage.removeItem('user');
      }
    }
  }, []);

  const login = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: {
            'Authorization': `Bearer ${tokenResponse.access_token}`,
          },
        });
        if (!res.ok) {
          throw new Error(`Failed to fetch user profile: ${res.statusText}`);
        }
        const profile: UserProfile = await res.json();
        const authState: AuthState = {
          profile,
          accessToken: tokenResponse.access_token,
        };

        localStorage.setItem('user', JSON.stringify(authState));
        setUser(authState);
      } catch (err: any) {
        console.error('Login process failed:', err);
        setError(err.message || 'Failed to retrieve user profile after login.');
        googleLogout();
        localStorage.removeItem('user');
      }
    },
    onError: (error) => {
      console.error('Login Failed:', error);
      setError('Google login failed. Please try again.');
    },
    // This scope is essential for the Google Ads API
    scope: 'https://www.googleapis.com/auth/adwords',
  });

  const handleGeneratePlan = useCallback(async () => {
    if (!keyword.trim()) {
      setError('Please enter at least one keyword.');
      return;
    }

    setIsLoading(true);
    setPlanData(null);
    setError(null);

    try {
      const data = await generateKeywordPlan(keyword, user?.accessToken);
      setPlanData(data);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [keyword, user]);
  
  const handleLogout = () => {
    googleLogout();
    localStorage.removeItem('user');
    setUser(null);
    setPlanData(null);
    setError(null);
    setKeyword('');
  };

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
          Keyword Planner
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Get real-time keyword metrics directly from the Google Ads API.
        </p>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-500 max-w-2xl mx-auto">
          Please sign in with your Google account to continue.
        </p>
        <button
          onClick={() => login()}
          className="mt-8 flex items-center justify-center gap-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 ease-in-out border border-gray-200 dark:border-gray-700"
        >
          <GoogleIcon />
          Sign in with Google
        </button>
         {error && (
            <div className="mt-8 max-w-md mx-auto text-center bg-red-100 dark:bg-red-900/20 border border-red-400 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg" role="alert">
              <strong className="font-bold">Login Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
            Keyword Planner
          </h1>
          <div className="flex items-center gap-3">
             <span className="text-sm font-medium text-gray-700 dark:text-gray-300 hidden sm:block">{user.profile.name}</span>
             <img src={user.profile.picture} alt="User profile" className="w-10 h-10 rounded-full border-2 border-gray-200 dark:border-gray-700 shadow-sm" />
             <button
               onClick={handleLogout}
               className="bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-semibold py-2 px-4 rounded-lg transition-colors duration-300"
             >
               Logout
             </button>
          </div>
        </header>

        <main>
          <div className="max-w-2xl mx-auto mb-8">
            <KeywordInputForm
              keyword={keyword}
              setKeyword={setKeyword}
              onSubmit={handleGeneratePlan}
              isLoading={isLoading}
            />
          </div>

          {isLoading && <Loader />}

          {error && (
            <div className="max-w-4xl mx-auto mt-8 text-center bg-red-100 dark:bg-red-900/20 border border-red-400 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {planData && (
            <div className="mt-12">
              <div className="flex justify-end items-center mb-6">
                 <DownloadButton data={planData} filename={`${keyword.split(',')[0].trim().replace(/\s+/g, '_')}_keyword_plan.csv`} />
              </div>
            
              <div className="space-y-12">
                {planData.providedKeywords && planData.providedKeywords.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">Keywords You Provided</h2>
                    <ResultsTable data={planData.providedKeywords} />
                  </div>
                )}

                {planData.keywordIdeas && planData.keywordIdeas.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">Keyword Ideas</h2>
                    <ResultsTable data={planData.keywordIdeas} />
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};


const App: React.FC = () => (
  <GoogleOAuthProvider clientId={CLIENT_ID}>
    <AppContent />
  </GoogleOAuthProvider>
);


export default App;
