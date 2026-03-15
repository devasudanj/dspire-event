import { addDays, format } from 'date-fns';

export function formatDisplayDate(value: string) {
  return format(new Date(value), 'EEE, d MMM');
}

export function getNextDateOptions(days = 10) {
  return Array.from({ length: days }, (_, index) => {
    const date = addDays(new Date(), index + 1);
    return {
      value: format(date, 'yyyy-MM-dd'),
      label: format(date, 'EEE, d MMM'),
    };
  });
}
