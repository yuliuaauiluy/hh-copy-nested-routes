import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  JobsResponse,
  JobState,
  FetchJobsParams,
  Job,
  JobByIdResponse,
} from "../types/jobs";

const initialState: JobState = {
  jobs: [],
  selectedJob: null,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10,
    hasNextPage: false,
    hasPrevPage: false,
  },
  isLoading: false,
  error: null,

  filters: {
    search: "",
    city: "",
    skills: ["JavaScript", "React", "Redux", "Python"],
    page: 1,
  },
};

export const fetchJobs = createAsyncThunk<
  JobsResponse,
  FetchJobsParams,
  { rejectValue: string }
>(
  "jobs/fetchJobs",

  async ({ page, search, city, skills }, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `https://kata-jobs.onrender.com/api/jobs?page=${page}&search=${search}&city=${city}&skills=${skills.join(",")}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch vacancies");
      }

      const data: JobsResponse = await response.json();
      return data;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("Unknown error");
    }
  },
);

export const fetchJobById = createAsyncThunk<
  Job,
  string,
  { rejectValue: string }
>(
  "jobs/fetchJobById",

  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `https://kata-jobs.onrender.com/api/jobs/${id}`,
      );

      if (!response.ok) {
        throw new Error("Failed to fetch vacancy");
      }

      const data: JobByIdResponse = await response.json();
      return data.job;
    } catch (error) {
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("Unknown error");
    }
  },
);

export const jobsSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {
    setCity: (state, action: PayloadAction<string>) => {
      state.filters.city = action.payload;
    },
    setSkills: (state, action: PayloadAction<string[]>) => {
      state.filters.skills = action.payload;
    },
    addSkill: (state, action: PayloadAction<string>) => {
      state.filters.skills.push(action.payload);
    },
    removeSkill: (state, action: PayloadAction<string>) => {
      state.filters.skills = state.filters.skills.filter(
        (skill) => skill !== action.payload,
      );
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.filters.search = action.payload;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.filters.page = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs = action.payload.jobs;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Unknown error";
      })

      .addCase(fetchJobById.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchJobById.fulfilled, (state, action) => {
        state.isLoading = false;
        state.selectedJob = action.payload;
      })
      .addCase(fetchJobById.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Unknown error";
      });
  },
});

export default jobsSlice.reducer;
export const { setCity, setSkills, addSkill, removeSkill, setSearch, setPage } =
  jobsSlice.actions;
