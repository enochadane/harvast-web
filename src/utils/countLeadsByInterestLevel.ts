import { ILead } from '@/types/leads';

export const countLeadsByInterest = (leads: ILead[]) => {
  const filteredLeads = leads.filter(
    (lead) =>
      lead.location.interestLevel === 'Interested' ||
      lead.location.interestLevel === 'NotInterested'
  );

  return filteredLeads.length;
};
