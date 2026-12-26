import { createClient } from '@supabase/supabase-js';
import type { StudentData } from '../types/studentData';

interface Database {
  public: {
    Tables: {
      student_data: {
        Row: {
          user_id: string;
          data: StudentData;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          data: StudentData;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          data?: StudentData;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey
  ? createClient<Database>(supabaseUrl, supabaseAnonKey)
  : null;
export const supabaseConfigured = supabase !== null;
