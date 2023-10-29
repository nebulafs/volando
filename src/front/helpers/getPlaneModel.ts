import { selectPlaneModels } from '../features/planes/planesSlice';
import { useAppSelector } from '../store';

export const getPlaneModel = (id: string) => {
  const planeModels = useAppSelector(selectPlaneModels);
  if (!planeModels.list) {
    return null;
  }
  return planeModels.list.find((model) => model.id === id);
};

export const getPlaneName = (id: string) => {
  const planeModels = useAppSelector(selectPlaneModels);
  if (!planeModels.list) {
    return null;
  }
  const model = planeModels.list.find((model) => model.id === id);
  return model?.name;
};
