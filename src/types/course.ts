export interface CourseModule {
  id: number;
  course_id: number;
  title: string;
  description: string;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface Competency {
  id: number;
  course_id: number;
  description: string;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface DecisionInfo {
  id: number;
  course_id: number;
  title: string;
  content: string;
  type: 'target_audience' | 'payment_info' | 'payment_conditions';
  order: number;
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: number;
  name: string;
  description: string;
  type: string;
  main_category: string;
  duration_hours: number;
  modules_count: number;
  access_period_months: number;
  modality: string;
  price: string;
  enrollment_fee: string;
  max_installments: number;
  installment_value: string;
  featured: boolean;
  active: boolean;
  target_audience: string | null;
  payment_info: string | null;
  payment_conditions: string | null;
  instructor: string | null;
  level: string;
  category: string | null;
  owner: string;
  image: string | null;
  banner: string | null;
  created_at: string;
  updated_at: string;
  image_url: string | null;
  banner_url: string | null;
  modules: CourseModule[];
  competencies: Competency[];
  decision_infos: DecisionInfo[];
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface CoursesService {
  getAll: () => Promise<Course[]>;
  getFeatured: () => Promise<Course[]>;
  getById: (id: string | number) => Promise<Course>;
}