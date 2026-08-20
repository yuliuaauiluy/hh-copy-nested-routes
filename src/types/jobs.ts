export type Job = {
  id: number;
  company_name: string;
  name: string;
  city: string;
  salary: string;
  published_at: string;
  short_description: string;
  space: "office" | "remote" | "hybrid";
  skills: string;
  experience: string;
  description: string;
about_company: string;
};

export type Pagination = {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
};

export type JobState = {
  pagination: Pagination;
  jobs: Job[];
  selectedJob: Job | null;
  isLoading: boolean;
  error: string | null;

  filters: {
    search: string;
    city: string;
    skills: string[];
    page: number;
  };
};

export type JobsResponse = {
  success: boolean;
  pagination: Pagination;
  jobs: Job[];
};

export type JobByIdResponse = {
  success: boolean;
  job: Job;
};

export type FetchJobsParams = {
  search: string;
  city: string;
  skills: string[];
  page: number;
};
