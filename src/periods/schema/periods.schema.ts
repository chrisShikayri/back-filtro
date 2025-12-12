import { Schema } from 'mongoose';

export const PeriodSchema = new Schema({
  _id: String,
  restaurant_id: String,
  user_id: String,
  cdn_id: String,

  restaurant_name: String,
  cdn_restaurant_name: String,

  start_date: Date,
  final_date: Date,
  periodtype: String,

  status_Period: {
    _id: String,
    status_name: String,
    description: String,
    color: String,
    background_color: String,
    created_at: Date,
    updated_at: Date
  }
});
