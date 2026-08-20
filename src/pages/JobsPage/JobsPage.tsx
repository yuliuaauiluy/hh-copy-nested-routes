import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../store/index";
import { useEffect } from "react";

import {
  fetchJobs,
  setSearch,
  setCity,
  setSkills,
} from "../../store/jobsSlice";
import { Header } from "../../components/Header/Header";
import { JobList } from "../../components/JobList/JobList";
import { JobSearch } from "../../components/JobSearch/JobSearch";
import { JobFilters } from "../../components/JobFilters/JobFilters";

import { Container, Group, Box, Divider } from "@mantine/core";
import { useSearchParams } from "react-router-dom";

export const JobsPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const filters = useSelector((state: RootState) => state.jobs.filters);
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") ?? "";
  const city = searchParams.get("city") ?? "";
  const skillsParam = searchParams.get("skills") ?? "";

  useEffect(() => {
    dispatch(setSearch(search));
    dispatch(setCity(city));
    dispatch(setSkills(skillsParam ? skillsParam.split(",") : []));
  }, [dispatch, search, city, skillsParam]);

  useEffect(() => {
  setSearchParams({
    search: filters.search,
    city: filters.city,
    skills: filters.skills.join(","),
  });
}, [
  filters.search,
  filters.city,
  filters.skills,
  setSearchParams,
]);

  useEffect(() => {
    dispatch(
      fetchJobs({
        page: filters.page,
        city: filters.city,
        search: filters.search,
        skills: filters.skills,
      }),
    );
  }, [dispatch, filters.page, filters.city, filters.search, filters.skills]);

  return (
    <>
      <Header />
      <Box bg="#F6F6F7">
        <Container size={1024}>
          <JobSearch />
        </Container>

        <Divider color="#ccccd233" mt={24} />
        <Container size={1024}>
          <Group align="flex-start" gap={24} wrap="nowrap" mt={24}>
            <JobFilters />
            <JobList />
          </Group>
        </Container>
      </Box>
    </>
  );
};
