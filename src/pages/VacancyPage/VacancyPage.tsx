import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchJobById } from "../../store/jobsSlice";
import type { AppDispatch, RootState } from "../../store/index";
import { JobCard } from "../../components/JobCard/JobCard";
import { Box, Loader, Stack, Text, Container } from "@mantine/core";
import styles from "./VacancyPage.module.css";
import { NotFoundPage } from "../NotFoundPage/NotFoundPage";

export const VacancyPage = () => {
  const { id } = useParams();

  const dispatch = useDispatch<AppDispatch>();

  const { selectedJob, isLoading, error } = useSelector(
    (state: RootState) => state.jobs,
  );

  useEffect(() => {
    if (!id) return;

    dispatch(fetchJobById(id));
  }, [dispatch, id]);

  if (!id || Number.isNaN(Number(id))) {
    return <NotFoundPage />;
  }

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <Text>{error}</Text>;
  }

  if (!selectedJob) {
    return null;
  }
  console.log(selectedJob);
  return (
    <Box className={styles.page}>
      <Container className={styles.container}>
        <Stack className={styles.content}>
          <JobCard job={selectedJob} showButton={false} />

          <Stack className={styles.description}>
            <Text className={styles.companyTitle}>Компания</Text>

            <Text className={styles.text}>{selectedJob.about_company}</Text>

            <Text className={styles.vacancyTitle}>О вакансии:</Text>

            <Text className={styles.text}>{selectedJob.description}</Text>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};
