import { FilterByOption } from '@/types/filter';

export const sortOptions = [
  { text: 'Name', value: 'firstName' },
  { text: 'Date', value: 'updatedAt' },
];

export const filterOptions = (type: string) => {
  const options: FilterByOption[] = [
    { text: 'All Leads', value: { leadTemperature: '' } },
  ];
  if (type === 'all_contacts') {
    options.push(
      { text: 'Hot Leads', value: { leadTemperature: 'Hot' } },
      { text: 'Warm Leads', value: { leadTemperature: 'Warm' } },
      { text: 'Cold Leads', value: { leadTemperature: 'Cold' } },
      { text: 'Not Interested', value: { interestLevel: 'Not Interested' } }
    );
  } else if (type === 'leads') {
    options.push(
      { text: 'Hot Leads', value: { leadTemperature: 'Hot' } },
      { text: 'Warm Leads', value: { leadTemperature: 'Warm' } },
      { text: 'Cold Leads', value: { leadTemperature: 'Cold' } }
    );
  } else if (type === 'prospects') {
    options.push({
      text: 'Not Interested',
      value: { interestLevel: 'Not Interested' },
    });
  } else if (type === 'clients') {
    options.push(
      { text: 'Hot Leads', value: { leadTemperature: 'Hot' } },
      { text: 'Warm Leads', value: { leadTemperature: 'Warm' } },
      { text: 'Cold Leads', value: { leadTemperature: 'Cold' } },
      { text: 'Not Interested', value: { interestLevel: 'Not Interested' } }
    );
  }

  return options;
};
