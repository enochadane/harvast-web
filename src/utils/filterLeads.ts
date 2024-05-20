import { IClient } from '@/types/clients';
import { IAgent, ICustomer, ILocation } from '@/types/leads';

export const filterLeads = (
  leads: ICustomer[],
  filter: 'clients' | 'prospects'
): ICustomer[] => {
  if (filter === 'clients') {
    const clients = leads?.filter(
      (lead) => lead.client !== null && lead.location.signed
    );

    return clients;
  } else if (filter === 'prospects') {
    const prospects = leads?.filter(
      (lead) => lead.client === null && lead.location !== null
    );

    return prospects;
  }
  return leads;
};

export const mergeLeadsAndClients = (
  leads: ICustomer[],
  clients: IClient[]
): (
  | ICustomer
  | { client: IClient; location?: ILocation; agent?: IAgent }
)[] => {
  if ((!leads || leads.length === 0) && (!clients || clients?.length === 0)) {
    return [];
  }

  const leadContacts: ICustomer[] = leads?.map((lead) => ({ ...lead }));
  const clientContacts: {
    client: IClient;
    location?: ILocation;
    agent?: IAgent;
  }[] = clients?.map((client) => ({
    client,
    location: {} as ILocation,
    agent: {} as IAgent,
  }));
  const contacts: (
    | ICustomer
    | { client: IClient; location?: ILocation; agent?: IAgent }
  )[] = [...leadContacts, ...clientContacts];
  return contacts;
};
