import { Title, Text, Stack, Group, TextInput, Button } from "@mantine/core";
import { setSearch } from "../../store/jobsSlice";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store/index";
import { SearchIcon } from "../Icons/SearchIcon";
import { useSearchParams } from "react-router-dom";
import { fetchJobs } from "../../store/jobsSlice";

export const JobSearch = () => {
  const dispatch = useDispatch<AppDispatch>();

  const [searchParams, setSearchParams] = useSearchParams();

  const isLoading = useSelector((state: RootState) => state.jobs.isLoading);
  const filters = useSelector((state: RootState) => state.jobs.filters);

  const searchValue = searchParams.get("search") ?? "";

  const handleChange = ({
    target: { value },
  }: React.ChangeEvent<HTMLInputElement>) => {
    setSearchParams((params) => {
      if (value) {
        params.set("search", value);
      } else {
        params.delete("search");
      }

      return params;
    });
  };

  const handleSearch = () => {
    dispatch(setSearch(searchValue));

    dispatch(
      fetchJobs({
        page: filters.page,
        city: filters.city,
        search: searchValue,
        skills: filters.skills,
      }),
    );
  };

  const handleOnKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") handleSearch();
  };
  return (
    <Group justify="space-between" align="center" pt={24}>
      <Stack gap={4}>
        <Title fw={700} fz={26} order={2}>
          Список вакансий
        </Title>

        <Text fw={500} fz={20} c="#0F0F1080">
          по профессии Frontend-разработчик
        </Text>
      </Stack>

      <Group gap={12}>
        <TextInput
          value={searchValue}
          placeholder="Должность или название компании"
          w={403}
          leftSection={<SearchIcon />}
          onChange={handleChange}
          onKeyDown={handleOnKeyDown}
        />

        <Button disabled={isLoading} onClick={handleSearch}>
          Найти
        </Button>
      </Group>
    </Group>
  );
};
