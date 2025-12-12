export class CreatePeriodDto {
  restaurant_id: string;
  user_id: string;
  cdn_id: string;
  restaurant_name: string;
  cdn_restaurant_name: string;
  start_date: Date;
  final_date?: Date | null;
  periodtype: string;
}

export class FilterPeriodsDto {
  searchTerm?: string;
  dateFilter?: 'all' | 'today' | 'week' | 'month' | 'custom';
  customStartDate?: string;
  customEndDate?: string;
  page?: number;
  limit?: number;
}
