// App configuration constants
export const API_CONFIG = {
  // Use environment variable if available, otherwise fallback to localhost
  // Note: For Android Emulator use 'http://10.0.2.2:3000/api'
  // For physical device use your computer's local IP
  BASE_URL: process.env.EXPO_PUBLIC_API_URL || 'http://192.168.2.26:5000/api',
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
};

export const STORAGE_KEYS = {
  JWT_TOKEN: 'jwt_token',
  USER_DATA: 'user_data',
};

export const ROUTES = {
  // Auth routes
  LOGIN: 'Login',

  // Main app routes
  MAIN_TABS: 'MainTabs',
  DIAMONDS_TAB: 'DiamondsTab',
  BIDS_TAB: 'BidsTab',
  RESULTS_TAB: 'ResultsTab',
  PROFILE_TAB: 'ProfileTab',

  // Diamond routes
  DIAMOND_LIST: 'DiamondList',
  DIAMOND_DETAILS: 'DiamondDetails',
  DIAMOND_FORM: 'DiamondForm',

  // Bid routes
  BID_LIST: 'BidList',
  BID_FORM: 'BidForm',
  BID_HISTORY: 'BidHistory',

  // Result routes
  RESULT_LIST: 'ResultList',
  RESULT_DETAILS: 'ResultDetails',

  // User routes
  USER_LIST: 'UserList',
  USER_DETAILS: 'UserDetails',
  PROFILE: 'Profile',
};

export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
} as const;