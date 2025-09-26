import type { KeywordPlannerResult, KeywordPlan } from '../types';

/**
 * ===================================================================================
 * IMPORTANT: BACKEND IMPLEMENTATION REQUIRED
 * ===================================================================================
 *
 * The Google Ads API cannot be safely called directly from the browser. Doing so
 * would expose sensitive credentials like your Developer Token and client secrets.
 *
 * This function (`generateKeywordPlan`) is a FRONTEND PLACEHOLDER. It simulates
 * the response you would get from a real backend.
 *
 * To make this work with real-time data, you must build a backend service that:
 *
 * 1.  **Receives the Request:** Create an API endpoint (e.g., `/api/generate-plan`)
 *     that accepts the user's keywords and their OAuth 2.0 access token (which
 *     this frontend gets after login).
 *
 * 2.  **Handles Authentication:**
 *     -   Securely store your Google Ads Developer Token, OAuth Client ID, and Client Secret
 *         on the server.
 *     -   Use the official Google Ads API client library for your backend language
 *         (e.g., `google-ads-api` for Node.js).
 *     -   Authenticate the client library using your stored credentials and the user's
 *         access/refresh token.
 *
 * 3.  **Calls the Google Ads API:**
 *     -   Use the `KeywordPlanIdeaService` to generate keyword ideas.
 *     -   Set up the request with the user's keywords, target locations (US, UK, CA, AU),
 *         and language (English).
 *
 * 4.  **Parses the Response:**
 *     -   The Google Ads API returns a complex, structured response. You will need to
 *         parse this response and format it into the `KeywordPlannerResult` JSON
 *         structure that the frontend expects.
 *
 * 5.  **Returns Data to Frontend:**
 *     -   Send the formatted JSON data back to this frontend application.
 *
 * This placeholder function returns mock data to allow the UI to function correctly.
 * Replace the mock data generation with a `fetch` call to your real backend endpoint.
 *
 * ===================================================================================
 */

export const generateKeywordPlan = async (
  baseKeywords: string,
  accessToken: string | undefined // The token you would send to your backend
): Promise<KeywordPlannerResult> => {
  console.log('Making a MOCK API call with keywords:', baseKeywords);
  console.log('A real implementation would send this access token to a secure backend:', accessToken);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // --- MOCK DATA GENERATION ---
  // In a real application, this entire object would come from your backend,
  // which gets the data from the actual Google Ads API.

  const providedKeywordsList = baseKeywords.split(',').map(k => k.trim()).filter(Boolean);

  // FIX: Explicitly type mock data arrays to prevent type widening on 'competition.level'.
  const mockProvidedKeywords: KeywordPlan[] = providedKeywordsList.map((keyword, index) => ({
    keyword: keyword,
    avgMonthlySearches: index % 2 === 0 ? '10K - 100K' : '1K - 10K',
    competition: {
      level: index % 2 === 0 ? 'High' : 'Medium',
      index: index % 2 === 0 ? 85 : 55,
    },
    lowBid: index % 2 === 0 ? 1.52 : 0.78,
    highBid: index % 2 === 0 ? 4.88 : 2.45,
  }));
  
  // FIX: Explicitly type mock data arrays to prevent type widening on 'competition.level'.
  const mockKeywordIdeas: KeywordPlan[] = [
    { keyword: `${providedKeywordsList[0]} strategies`, avgMonthlySearches: '1K - 10K', competition: { level: 'Medium', index: 62 }, lowBid: 1.2, highBid: 3.5 },
    { keyword: `best ${providedKeywordsList[0]} tools`, avgMonthlySearches: '10K - 100K', competition: { level: 'High', index: 91 }, lowBid: 2.5, highBid: 7.8 },
    { keyword: `${providedKeywordsList[0]} for small business`, avgMonthlySearches: '100 - 1K', competition: { level: 'Medium', index: 48 }, lowBid: 0.9, highBid: 2.9 },
    { keyword: `learn ${providedKeywordsList[0]} online`, avgMonthlySearches: '1K - 10K', competition: { level: 'Low', index: 25 }, lowBid: 0.5, highBid: 1.8 },
    { keyword: `${providedKeywordsList[0]} jobs`, avgMonthlySearches: '10K - 100K', competition: { level: 'High', index: 78 }, lowBid: 1.8, highBid: 5.2 },
    // Add more mock ideas if needed
  ];

  if (Math.random() < 0.05) { // Simulate a 5% chance of error for testing
      throw new Error("This is a mock error. In a real app, this could be a network issue or an API error from the backend.");
  }

  return {
    providedKeywords: mockProvidedKeywords,
    keywordIdeas: mockKeywordIdeas,
  };
};
