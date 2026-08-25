
import { JobSearch } from "../../components/JobSearch/JobSearch";
import { Container, Tabs, Box, Divider, Group } from "@mantine/core";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { JobFilters } from "../../components/JobFilters/JobFilters";


export const VacanciesLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentTab = location.pathname.includes("petersburg")
    ? "petersburg"
    : "moscow";

  const handleTabChange = (value: string | null) => {
    if (!value) return;
    navigate(`/vacancies/${value}`);
  };

  return (
    <>
      <Box bg="#F6F6F7" mih="100vh">
        <Container size={1024}>
          <JobSearch />
        </Container>

        <Divider color="#ccccd233" mt={24} />

        <Container size={1024}>
          <Group align="flex-start" gap={24} wrap="nowrap" mt={24}>
            <JobFilters />

            <Box w={659}>
              <Tabs value={currentTab} onChange={handleTabChange}>
                <Tabs.List>
                  <Tabs.Tab value="moscow">Москва</Tabs.Tab>

                  <Tabs.Tab value="petersburg">Санкт-Петербург</Tabs.Tab>
                </Tabs.List>
              </Tabs>

              <Outlet />
            </Box>
          </Group>
        </Container>
      </Box>
    </>
  );
};
