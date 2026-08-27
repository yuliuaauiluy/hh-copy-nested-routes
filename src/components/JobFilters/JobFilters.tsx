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
import { useSelector, useDispatch } from "react-redux";
import type { AppDispatch, RootState } from "../../store/index";
import { addSkill, removeSkill } from "../../store/jobsSlice";
import { useSearchParams } from "react-router-dom";

export const JobFilters = () => {
  const [skill, setSkill] = useState<string>("");

  const dispatch = useDispatch<AppDispatch>();

  const skills = useSelector((state: RootState) => state.jobs.filters.skills);
  const [, setSearchParams] = useSearchParams();

  const handleAddSkill = () => {
    const newSkill = skill.trim();
    if (!newSkill) return;
    if (skills.includes(newSkill)) return;

    dispatch(addSkill(newSkill));

    setSearchParams((params) => {
      const newSkills = [...skills, newSkill];
      params.set("skills", newSkills.join(","));
      return params;
    });
    setSkill("");
  };

  const handleRemoveSkill = (item: string) => {
    dispatch(removeSkill(item));

    setSearchParams((params) => {
      const newSkills = skills.filter((skill) => skill !== item);

      if (newSkills.length > 0) {
        params.set("skills", newSkills.join(","));
      } else {
        params.delete("skills");
      }

      return params;
    });
  };

  const handleOnKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleAddSkill();
    }
  };

  const isLoading = useSelector((state: RootState) => state.jobs.isLoading);

  return (
    <Box w={317} mt={60}>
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
            <ActionIcon
              disabled={isLoading}
              variant="filled"
              onClick={handleAddSkill}
            >
              +
            </ActionIcon>
          </Group>

          <Group gap={6} wrap="wrap">
            {skills.map((item) => (
              <Pill
                key={item}
                withRemoveButton
                onRemove={() => handleRemoveSkill(item)}
                disabled={isLoading}
              >
                {item}
              </Pill>
            ))}
          </Group>
        </Stack>
      </Box>
    </Box>
  );
};
