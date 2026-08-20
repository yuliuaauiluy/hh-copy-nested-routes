import { Box, Group, Text, Image, ThemeIcon } from "@mantine/core";
import logoHH from "../../assets/image 2.png";
import { UserProfileIcon } from "../Icons/UserProfileIcon";
import styles from "./Header.module.css";

export const Header = () => {
  return (
    <Box
      bg="white"
      h={60}
      pos="sticky"
      top={0}
      style={{ zIndex: 10 }}
      className={styles.boxHeader}
    >
      <Group my={15}>
        <Group w={116} h={30} mx={20} gap={10}>
          <Image src={logoHH} w={30} alt="" />
          <Text fz={16} fw={500}>
            .FrontEnd
          </Text>
        </Group>
        <Box display="flex" ml={479} w={212}>
          <Group w={100} h={22} gap={8} mr={24}>
            <Text fz={14} fw={500}>
              Вакансии FE
            </Text>
            <ThemeIcon size={6} radius="xl" color="#4263EB" />
          </Group>

          <Group w={88} h={24} gap={4}>
            <UserProfileIcon/>
            <Text c="#0F0F1080" fz={14} fw={500}>
              Обо мне
            </Text>
          </Group>
        </Box>
      </Group>
    </Box>
  );
};
