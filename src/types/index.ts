// Core data types
export interface User {
  id: string;
  username: string;
  name?: string; // Added to match backend
  password?: string; // Added for creation
  email: string;
  role: 'admin' | 'user';
  profileImage?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Diamond {
  id: string;
  name: string;
  description: string;
  startingPrice: number;
  base_price?: number; // Added to match backend
  currentBid: number;
  images?: string[]; // Added property
  imageUrl?: string;
  carat?: number; // Added property
  cut?: string; // Added property
  clarity?: string; // Added property
  color?: string; // Added property
  status: 'active' | 'closed' | 'pending';
  auctionEndTime: string;
  createdAt: string;
  updatedAt: string;
  active_bid_id?: string;
}

export interface Bid {
  id: string;
  diamondId: string;
  userId: string;
  amount: number;
  timestamp: string;
  status: 'active' | 'outbid' | 'winning' | 'pending' | 'draft' | 'closed';
  diamond?: Diamond; // Added for when diamond details are included
  // Added for result display in lists
  winningAmount?: number;
  winnerName?: string;
  isWinner?: boolean;
}

export interface AuctionResult {
  id: string;
  diamondId: string;
  winnerId: string;
  winningBid: number;
  endTime: string;
  diamond: Diamond;
  winner: User;
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form data types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface DiamondFormData {
  name: string;
  description: string;
  startingPrice: number;
  auctionEndTime: string;
  imageUrl?: string;
}

export interface BidFormData {
  diamondId: string;
  amount: number;
}

// Authentication types
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;
}

export interface AuthResponse {
  success: boolean;
  data: {
    user: User;
    token: string;
  };
  token?: string; // Added for top-level token access if needed
  message?: string;
}

export interface AuthError {
  message: string;
  code?: string;
  details?: any;
}

// JWT token payload interface
export interface JWTPayload {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  iat: number;
  exp: number;
}

// Navigation types
export type RootStackParamList = {
  Login: undefined;
  MainTabs: undefined;
};

export type MainTabParamList = {
  DiamondsTab: undefined;
  BidsTab: undefined;
  ResultsTab: undefined;
  ProfileTab: undefined;
};

export type DiamondStackParamList = {
  DiamondList: undefined;
  DiamondDetails: { diamondId: string };
  DiamondForm: { diamondId?: string };
};

export type BidStackParamList = {
  BidList: undefined;
  BidForm: { diamondId: string };
  BidHistory: undefined;
};

export type ResultStackParamList = {
  ResultList: undefined;
  ResultDetails: { result: any }; // Using 'any' for the complex result object temporarily
};

export type UserStackParamList = {
  UserList: undefined;
  UserDetails: { userId: string };
  Profile: undefined;
};