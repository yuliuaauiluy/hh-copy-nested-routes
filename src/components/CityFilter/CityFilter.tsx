import { Select } from "@mantine/core";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../store/index";
import { setCity} from "../../store/jobsSlice";
import { MapPinIcon } from "../../components/Icons/MapPinIcon";

export const CityFilter = () => {

  const city = useSelector((state: RootState) => state.jobs.filters.city);
  const dispatch = useDispatch<AppDispatch>();
   const isLoading = useSelector(
    (state: RootState) => state.jobs.isLoading,
  );


  return (
    <Select disabled={isLoading}
    leftSection={<MapPinIcon/>}
      value={city}
      onChange={(value) => {dispatch(setCity(value ?? ""))}}
      data={[
        { value: "", label: "Все города" },
        { value: "Москва", label: "Москва" },
        { value: "Санкт-Петербург", label: "Санкт-Петербург" },
      ]}
    />
  );
};
