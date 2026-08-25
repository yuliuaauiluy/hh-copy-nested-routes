import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/index";
import { useEffect } from "react";

import {
  fetchJobs,
  setSearch,
  setCity,
  setSkills,
} from "../../store/jobsSlice";
import { JobList } from "../../components/JobList/JobList";


import { useSearchParams } from "react-router-dom";

type Props = {
  city: string;
};

export const JobsPage = ({ city }: Props) => {
  const dispatch = useDispatch<AppDispatch>();
  const filters = useSelector((state: RootState) => state.jobs.filters);
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const skillsParam = searchParams.get("skills") ?? "";

  useEffect(() => {
    dispatch(setSearch(search));
    dispatch(setCity(city));
    if (skillsParam) {
      dispatch(setSkills(skillsParam.split(",")));
    }
  }, [dispatch, search, city, skillsParam]);

  useEffect(() => {
    setSearchParams({
      search: filters.search,
      skills: filters.skills.join(","),
    });
  }, [filters.search, filters.skills, setSearchParams]);

  useEffect(() => {
    dispatch(
      fetchJobs({
        page: filters.page,
        city,
        search: filters.search,
        skills: filters.skills,
      }),
    );
  }, [dispatch, filters.page, city, filters.search, filters.skills]);

  return (
    <>
      <JobList />
    </>
  );
};
