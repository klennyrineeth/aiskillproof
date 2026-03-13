import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};

export type Skill = {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  created_at: string;
};

export type Test = {
  id: string;
  user_id: string;
  skill_id: string;
  questions: Question[];
  status: 'in_progress' | 'completed' | 'evaluated';
  created_at: string;
  completed_at: string | null;
};

export type Question = {
  question: string;
  type: 'text' | 'code' | 'multiple_choice';
  options?: string[];
};

export type Response = {
  id: string;
  test_id: string;
  question_index: number;
  question: string;
  answer: string;
  evaluation: {
    feedback: string;
    strengths: string[];
    improvements: string[];
  } | null;
  score: number | null;
  created_at: string;
};

export type Certificate = {
  id: string;
  user_id: string;
  skill_id: string;
  test_id: string;
  verification_id: string;
  score: number;
  skill_level: 'Beginner' | 'Intermediate' | 'Advanced';
  issued_at: string;
};
