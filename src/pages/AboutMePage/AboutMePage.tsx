import { Box, Container, Stack, Title, Text } from "@mantine/core";
import styles from "../../pages/AboutMePage/AboutMePage.module.css"

export const AboutMePage = () => {
  return (
    <>
      <Box className={styles.page}>
        <Container className={styles.container}>
          <Stack className={styles.description}>
            <Title order={2} className={styles.title}>Мурашко Юлия</Title>
            <Text className={styles.text}>
              Привет! Я - Frontend-разработчик. Пишу приложения на React +
              TypeScript + Redux Toolkit
            </Text>
          </Stack>
        </Container>
      </Box>
    </>
  );
};
