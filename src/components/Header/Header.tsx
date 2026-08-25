import { Box, Group, Text, Image, ThemeIcon } from "@mantine/core";
import logoHH from "../../assets/logoHH.png";
import { UserProfileIcon } from "../Icons/UserProfileIcon";
import styles from "./Header.module.css";
import { Link, useMatch } from "react-router-dom";

export const Header = () => {
  const vacanciesMatch = useMatch("/vacancies/*");
  const aboutMatch = useMatch("/about");
  return (
    <Box
      bg="white"
      h={60}
      pos="sticky"
      top={0}
      style={{ zIndex: 10 }}
      className={styles.boxHeader}
    >
      <Group h="100%" align="center">
        <Group w={116} h={30} mx={20} gap={10}>
          <Image src={logoHH} w={30} alt="" />
          <Text fz={16} fw={500}>
            .FrontEnd
          </Text>
        </Group>
        <Box display="flex" ml={479}>
          <Link
            to="/vacancies"
            className={vacanciesMatch ? styles.activeLink : styles.link}
          >
            <Group h={22} gap={8} mr={24} wrap="nowrap">
              <Text fz={14} fw={500}>
                Вакансии FE
              </Text>

              {vacanciesMatch && (
                <ThemeIcon size={6} radius="xl" color="#4263EB" />
              )}
            </Group>
          </Link>
          <Link
            to="/about"
            className={aboutMatch ? styles.activeLink : styles.link}
          >
            <Group gap={4} wrap="nowrap">
              <UserProfileIcon />

              <Text fz={14} fw={500}>
                Обо мне
              </Text>

              {aboutMatch && <ThemeIcon size={6} radius="xl" color="#4263EB" />}
            </Group>
          </Link>
        </Box>
      </Group>
    </Box>
  );
};
