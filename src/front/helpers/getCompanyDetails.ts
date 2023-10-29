import { selectAllCompanies } from '../features/companies/companiesSlice';
import { useAppSelector } from '../store';

export const getCompanyDetails = (id: string) => {
  const companies = useAppSelector(selectAllCompanies);
  if (!companies.list) {
    return null;
  }
  return companies.list.find((company) => company.id === id);
};
