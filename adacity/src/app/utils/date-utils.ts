export function getFormattedDateTime(date: Date): string {
    const options: Intl.DateTimeFormatOptions = {
      month: 'numeric',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    };
  
    return new Intl.DateTimeFormat('en-US', options).format(date);
  }
  
  export function  formatDateRange(dates: string[]): string {
    const options: Intl.DateTimeFormatOptions = { day: '2-digit', month: 'short', year: '2-digit' };
    const startDate = new Date(dates[0]);
    const endDate = new Date(dates[1]);
    const formattedStart = startDate.toLocaleDateString('en-GB', options);
    const formattedEnd = endDate.toLocaleDateString('en-GB', options);
    return `${formattedStart} - ${formattedEnd}`;
  }

  export function  formatDate(date: string | Date): string {
    const d = new Date(date);
    return `${d.getDate()} ${d.toLocaleString('default', {
      month: 'short',
    })} ${d.getFullYear()}`;
  }
