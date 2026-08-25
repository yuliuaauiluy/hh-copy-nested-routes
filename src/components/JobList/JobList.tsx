import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store/index";
import {
  Box,
  Pagination,
  SimpleGrid,
  Group,
  Loader,
  Center, Text
} from "@mantine/core";
import { JobCard } from "../JobCard/JobCard";
import { setPage } from "../../store/jobsSlice";

export const JobList = () => {
  const { jobs, error, isLoading, pagination } = useSelector(
    (state: RootState) => state.jobs,
  );
  const page = useSelector((state: RootState) => state.jobs.filters.page);

  const dispatch = useDispatch<AppDispatch>();

  return (
    <Box w={659} mb={82} mt={24}>
      {isLoading && (
        <Center h="100vh">
          <Loader mb={300} />
        </Center>
      )}

      {!isLoading && !error && jobs.length > 0 && (
        <>
          <SimpleGrid cols={1} verticalSpacing={16}>
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </SimpleGrid>

          <Group justify="center" mt={24}>
            <Pagination
              value={page}
              total={pagination.totalPages}
              onChange={(page) => dispatch(setPage(page))}
            />
          </Group>
        </>
      )}

      {!isLoading && !error && jobs.length === 0 && (
        <Box h="100vh">
        <Text>Вакансии не найдены</Text>
        </Box>
      )}
    </Box>
  );
};
