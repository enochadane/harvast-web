import { ICustomer } from '@/types/leads';

export const countLeadsByInterest = (leads: ICustomer[]) => {
  const filteredLeads = leads.filter(
    (lead) =>
      lead.location.interestLevel === 'Interested' ||
      lead.location.interestLevel === 'NotInterested'
  );

  return filteredLeads.length;
};
