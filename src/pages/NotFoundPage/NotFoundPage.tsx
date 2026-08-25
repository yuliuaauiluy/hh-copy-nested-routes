import {
  Container,
  Box,
  Stack,
  Text,
  Group,
  Button,
  Image,
  Title,
} from "@mantine/core";
import styles from "./NotFoundPage.module.css";
import notFoundPageImg from "../../assets/notFoundPageImg.png";
import { useNavigate } from "react-router-dom";

export const NotFoundPage = () => {
  const navigate = useNavigate();

const handleClick = () => {
    navigate("/vacancies")
}

  return (
    <Box className={styles.page}>
      <Container className={styles.container}>
        <Stack className={styles.content}>
          <Group   wrap="nowrap">
            <Stack className={styles.description}>
              <Title className={styles.title}>
                Упс! Такой страницы не существует
              </Title>

              <Text className={styles.text}>Давайте перейдем к началу.</Text>
            </Stack>

            <Button onClick= {handleClick} className={styles.button}>На главную</Button>
          </Group>

          <Image className={styles.notFoundPageImg} src={notFoundPageImg} />
        </Stack>
      </Container>
    </Box>
  );
};
