import { Type } from "@google/genai";

export interface Member {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  address: string;
  lga: string;
  dob: string;
  occupation: string;
  marital_status: string;
  year_joined: number;
  status: 'Active' | 'Inactive' | 'Suspended' | 'Deceased' | 'Out of Country';
  role: string;
  points: number;
  image_url?: string;
  dob_month?: string;
  dob_year?: string;
  dob_day?: string;
  home_town?: string;
  home_town_address?: string;
  current_address?: string;
  nok_name?: string;
  nok_address?: string;
  nok_phone?: string;
  created_at: string;
}

export interface AttendanceRecord {
  id: number;
  member_id: string;
  meeting_date: string;
  status: 'Present' | 'Absent' | 'Excused';
  excuse_reason?: string;
  points_awarded: number;
}

export interface FinanceRecord {
  id: number;
  member_id?: string;
  type: 'Income' | 'Expense';
  transaction_type: 'Purchase' | 'Sales' | 'Pay';
  pay_to?: string;
  pay_for?: string;
  category: string;
  amount: number;
  description: string;
  date: string;
  recorded_by: string;
  receipt_url?: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  status: 'Proposed' | 'Ongoing' | 'Completed' | 'On Hold';
  budget: number;
  created_by: string;
}

export interface Task {
  id: number;
  title: string;
  assigned_to: string;
  due_date: string;
  status: 'Pending' | 'Ongoing' | 'Completed' | 'Overdue';
}

export interface WelfareRequest {
  id: number;
  member_id: string;
  member_name?: string;
  type: string;
  amount: number;
  status: 'Pending' | 'Approved' | 'Completed' | 'Rejected';
  request_date: string;
  description: string;
}

export interface DashboardStats {
  totalMembers: number;
  activeProjects: number;
  totalBalance: number;
  pendingTasks: number;
}

export interface Candidate {
  id: number;
  election_id: number;
  member_id: string;
  full_name: string;
  image_url?: string;
  position: string;
  manifesto: string;
  vote_count: number;
}

export interface Election {
  id: number;
  title: string;
  status: 'Upcoming' | 'Active' | 'Completed';
  date: string;
  candidates: Candidate[];
  total_votes: number;
}
