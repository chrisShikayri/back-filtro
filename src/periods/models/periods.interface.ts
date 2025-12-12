export interface StatusPeriod {
  _id: string;
  status_name: string;
  description: string;
  color: string;
  background_color: string;
  created_at: Date;
  updated_at: Date;
}

export interface Period {
  _id?: string;
  restaurant_id: string;
  user_id: string;
  cdn_id: string;
  restaurant_name: string;
  cdn_restaurant_name: string;
  start_date: Date;
  final_date: Date | null;
  periodtype: string;
  status_Period?: StatusPeriod;
}
