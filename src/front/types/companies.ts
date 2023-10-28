export type Company = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  systemOwned: boolean;
  active: boolean;
  creatorId: string | null;
  ceoId: string | null;
  name: string;
  description: string | null;
  logo: string | null;
  headerImage: string | null;
  locationIcao: string;
};

export type AdminCompanyForm = {
  id?: string;
  name: string;
  description: string | null;
  logo: string | null;
  headerImage: string | null;
  locationIcao: string;
  baseList?: string;
};

/**
 * Model CompanyBase
 *
 */
export type CompanyBase = {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  active: boolean;
  companyId: string;
  headerImage: string | null;
  locationIcao: string;
};
