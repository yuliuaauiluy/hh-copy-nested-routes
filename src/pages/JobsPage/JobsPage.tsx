import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/index";
import { useEffect, useState } from "react";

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

  const filters = useSelector(
    (state: RootState) => state.jobs.filters,
  );

  const [searchParams] = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const skillsParam = searchParams.get("skills") ?? "";

  const [debouncedSearch, setDebouncedSearch] = useState(search);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [search]);

  useEffect(() => {
    const skills = skillsParam
      ? skillsParam.split(",")
      : ["JavaScript", "React", "Redux", "Python"];

    dispatch(setSearch(debouncedSearch));
    dispatch(setCity(city));
    dispatch(setSkills(skills));

    dispatch(
      fetchJobs({
        page: filters.page,
        city,
        search: debouncedSearch,
        skills,
      }),
    );
  }, [
    dispatch,
    filters.page,
    city,
    debouncedSearch,
    skillsParam,
  ]);

  return <JobList />;
};