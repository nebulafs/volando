import { CompanyBase } from './companies';

export type Assignment = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  originIcao: string;
  destinationIcao: string;
  distance: number;
  bearing: number;
  pax: number;
  cargo: number;
  commodity: string | null;
  fee: number;
  expires: Date;
  userId: string | null;
  status: string;
  companyBaseId: string | null;
  planeModelId: string | null;
  issuer: CompanyBase;
  minimumRank: number | null;
};
