export type Platform = 'Instagram' | 'TikTok' | 'Snapchat' | 'YouTube' | 'Twitter';
export type InfluencerSize = 'Nano' | 'Micro' | 'Mid' | 'Macro' | 'Mega';
export type Niche = 'Beauty' | 'Fashion' | 'Fragrance' | 'Food' | 'Lifestyle' | 'Travel' | 'Tech' | 'Fitness' | 'Gaming' | 'Parenting' | 'Other';
export type Country = 'Saudi Arabia' | 'UAE' | 'Kuwait' | 'Bahrain' | 'Qatar' | 'Oman' | 'Egypt' | 'Jordan' | 'Lebanon' | 'Morocco' | 'Other GCC';
export type CampaignStatus = 'Draft' | 'Active' | 'Completed' | 'Paused';
export type InfluencerCampaignStatus = 'Brief Sent' | 'Price Submitted' | 'Negotiating' | 'Agreement Accepted' | 'In Production' | 'Content Submitted' | 'Revision Requested' | 'Approved by Client' | 'Payment Ready' | 'Completed';
export type ListStatus = 'Draft' | 'Ready' | 'Used in Campaign' | 'Needs Review' | 'Empty';
export type AddStatus = 'Draft' | 'Shortlisted' | 'Ready to Invite';
export type PaymentStatus = 'Pending' | 'Ready' | 'Paid' | 'Overdue';
export type ManagementMode = 'You Manage' | 'Boom Manages';
export type UserRole = 'Admin' | 'Operations' | 'Brand User' | 'Finance';
export type Visibility = 'Private' | 'Team' | 'Brand';
export type DataQuality = 'Complete' | 'Partial' | 'Estimated' | 'Missing';
export type SortOption = 'Best Match' | 'Followers High' | 'Followers Low' | 'Engagement High' | 'Price Low' | 'Recently Updated';
export type ViewMode = 'grid' | 'table';

export interface Influencer {
  id: string;
  name: string;
  username: string;
  avatar: string;
  platform: Platform;
  country: Country;
  city?: string;
  niche: Niche;
  followers: number;
  engagement: number;
  estPriceLow: number;
  estPriceHigh: number;
  audienceTopCountry?: string;
  audienceTopPercentage?: number;
  gender?: string;
  language?: string[];
  tags: string[];
  dataQuality: DataQuality;
  isSaved: boolean;
  previouslyWorked: boolean;
  lastUpdated: string;
  bio?: string;
}

export interface SavedList {
  id: string;
  name: string;
  description: string;
  status: ListStatus;
  createdBy: string;
  createdByAvatar: string;
  createdDate: string;
  lastUpdated: string;
  visibility: Visibility;
  brand?: string;
  campaignGoal?: string;
  niche?: Niche;
  countries: Country[];
  platforms: Platform[];
  tags: string[];
  influencerIds: string[];
  usedInCampaigns: number;
  notes?: string;
}

export interface Campaign {
  id: string;
  name: string;
  brand: string;
  brandLogo?: string;
  status: CampaignStatus;
  managementMode: ManagementMode;
  budget: number;
  startDate: string;
  endDate: string;
  brief: string;
  progress: number;
  influencerIds: string[];
  influencerStatuses: Record<string, InfluencerCampaignStatus>;
  payments: Payment[];
}

export interface Payment {
  id: string;
  campaignId: string;
  influencerId: string;
  amount: number;
  status: PaymentStatus;
  milestone: string;
  dueDate: string;
  paidDate?: string;
  reference?: string;
}

export interface Activity {
  id: string;
  actor: string;
  actorAvatar: string;
  action: string;
  target: string;
  timestamp: string;
  type: 'add' | 'message' | 'payment' | 'approval' | 'sync';
}

export interface Alert {
  id: string;
  message: string;
  severity: 'urgent' | 'warning' | 'info';
  action?: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'error' | 'info';
  read: boolean;
  timestamp: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  status: 'online' | 'away' | 'offline';
}
