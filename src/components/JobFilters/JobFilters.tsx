import {
  Box,
  ActionIcon,
  Stack,
  Group,
  Text,
  TextInput,
  Pill,
} from "@mantine/core";
import { useState } from "react";
import { CityFilter } from "../CityFilter/CityFilter";
import { useSelector, useDispatch } from "react-redux";
import type { AppDispatch, RootState } from "../../store/index";
import {addSkill, removeSkill} from "../../store/jobsSlice" 

export const JobFilters = () => {
  const [skill, setSkill] = useState<string>("");

  const dispatch = useDispatch<AppDispatch>();

  const skills = useSelector((state: RootState) => state.jobs.filters.skills);

  const handleAddSkill = () => {
    if (!skill.trim()) return;

    dispatch(addSkill(skill.trim()));
    setSkill("");
  };
  const handleOnKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleAddSkill();
    }
  };

  const isLoading = useSelector(
    (state: RootState) => state.jobs.isLoading,
  );


  return (
    <Box w={317}>
      <Box bg="white" p={24} bdrs={12}>
        <Stack gap={12}>
          <Text>Ключевые навыки</Text>
          <Group>
            <TextInput
              placeholder="Введите навык"
              value={skill}
              onChange={(event) => setSkill(event.target.value)}
              onKeyDown={handleOnKeyDown}
              disabled={isLoading}
            />
            <ActionIcon disabled={isLoading} variant="filled" onClick={handleAddSkill}>
              +
            </ActionIcon>
          </Group>

          <Group gap={6} wrap="wrap">
            {skills.map((item) => (
              <Pill
                key={item}
                withRemoveButton
                onRemove={() => dispatch(removeSkill(item))}
                disabled={isLoading}
              >
                {item}
              </Pill>
            ))}
          </Group>
        </Stack>
      </Box>
      <Box bg="white" mt={10} p={24} bdrs={12}>
        <CityFilter />
      </Box>
    </Box>
  );
};
