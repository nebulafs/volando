import { Company } from '../types/companies';
import { base } from './base';

export const getCompanyById = async (id: string) =>
  await base.get<Company>(`/companies/v1/company/${id}`);

export const getCompanyByBaseId = async (id: string) =>
  await base.get<Company>(`/companies/v1/company/base/${id}`);
