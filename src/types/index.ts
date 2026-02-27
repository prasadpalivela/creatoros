export type Plan = 'free' | 'pro' | 'enterprise';
export type Platform = 'youtube' | 'tiktok' | 'instagram' | 'twitter';
export type ToolType = 'script' | 'hooks' | 'competitor' | 'growth';

export interface CreatorProfile {
  id: string;
  user_id: string;
  full_name: string;
  niche: string;
  platform: Platform;
  followers: number;
  content_goal: string;
  posting_frequency: string;
  plan: Plan;
  daily_generations: number;
  last_generation_date: string;
  role: 'user' | 'admin';
  created_at: string;
}

export interface Generation {
  id: string;
  user_id: string;
  tool_type: ToolType;
  input_text: string;
  output_text: string;
  tokens_used: number;
  created_at: string;
  is_favorite: boolean;
}

export interface User {
  id: string;
  email: string;
  created_at: string;
}

export interface AIRequest {
  tool_type: ToolType;
  input: {
    topic?: string;
    duration?: string;
    style?: string;
    platform?: Platform;
    hook_text?: string;
    target_audience?: string;
    competitor_handle?: string;
    analysis_depth?: string;
    current_followers?: number;
    target_followers?: number;
    niche?: string;
    timeframe?: string;
  };
}

export interface AIResponse {
  success: boolean;
  output?: string;
  tokens_used?: number;
  error?: string;
  quota_exceeded?: boolean;
}
