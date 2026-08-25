import { Button, Card, Group, Stack, Text } from "@mantine/core";
import type { Job } from "../../types/jobs";
import { useNavigate } from "react-router-dom";
import styles from "../JobCard/JobCard.module.css";

type Props = {
  job: Job;
  showButton?: boolean;
};

const spaceLabels = {
  office: "Офис",
  remote: "Можно удаленно",
  hybrid: "Гибрид",
}

export const JobCard = ({ job, showButton = true }: Props) => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate(`/vacancies/${job.id}`)
  }
  return (
    <Card radius={12} w={659} bg="white" p={24}>
      <Stack gap={16}>
        <Stack gap={8}>
          <Text fw={600} fz={20} c="#364FC7">
            {job.name}
          </Text>

          <Group gap={16}>
            <Text fz={16}>{job.salary} ₽</Text>
            <Text fz={14} c="#0F0F1080">
              Опыт {job.experience}
            </Text>
          </Group>
        </Stack>
        <Stack gap={8}>
          <Text fz={14} c="#0F0F1080">
            {job.company_name}
          </Text>

          <Text
            className={`${styles.space} ${styles[job.space]}`} 
          >
            {spaceLabels[job.space]}
          </Text>

          <Text fz={16}>{job.city}</Text>
        </Stack>
        {showButton && (
          <Button onClick={handleClick} w={175} h={36} bg="black" fw={400} fz={14}>
            Смотреть вакансию
          </Button>
        )}
      </Stack>
    </Card>
  );
};
