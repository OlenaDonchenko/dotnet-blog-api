export interface DailyReport {
  date: string;
  postCount: number;
}

export interface CategoryReport {
  categoryId: string;
  categoryName: string;
  postCount: number;
}

export interface Report {
  from: string;
  to: string;
  totalPosts: number;
  activeAuthors: number;
  categoriesUsed: number;
  dailyPosts: DailyReport[];
  categoryPosts: CategoryReport[];
}

export interface DailyStatistics {
  date: string;
  totalPosts: number;
  activeAuthors: number;
  topCategories: CategoryReport[];
}