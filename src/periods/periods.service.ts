import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Period } from './models/periods.interface';
import { CreatePeriodDto, FilterPeriodsDto } from './dto/periods.dto';

@Injectable()
export class PeriodsService {
  constructor(
    @InjectModel('Period')
    private readonly periodModel: Model<Period>,
  ) {}

  // Crear periodo
  async create(data: CreatePeriodDto): Promise<Period> {
    const newPeriod = new this.periodModel(data);
    return newPeriod.save();
  }

  // Obtener todos con filtros y paginación
  async findAll(filters: FilterPeriodsDto = { page: 1, limit: 10 }) {
    const {
      searchTerm,
      dateFilter,
      customStartDate,
      customEndDate,
      page = 1,
      limit = 10,
    } = filters;

    let query: any = {};

    // Filtros por texto
    if (searchTerm) {
      query.$or = [
        { _id: { $regex: searchTerm, $options: 'i' } },
        { restaurant_id: { $regex: searchTerm, $options: 'i' } },
        { user_id: { $regex: searchTerm, $options: 'i' } },
        { cdn_id: { $regex: searchTerm, $options: 'i' } },
        { restaurant_name: { $regex: searchTerm, $options: 'i' } },
      ];
    }

    // Filtros por fecha
    if (dateFilter && dateFilter !== 'all') {
      const dateRange = this.getDateRange(dateFilter, customStartDate, customEndDate);
      if (dateRange) {
        query.start_date = { $gte: dateRange.start, $lte: dateRange.end };
      }
    }

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.periodModel.find(query).sort({ start_date: -1 }).skip(skip).limit(limit).exec(),
      this.periodModel.countDocuments(query),
    ]);

    return { data, total, page, totalPages: Math.ceil(total / limit) };
  }

  // Calcular rangos de fechas
  private getDateRange(dateFilter: string, customStartDate?: string, customEndDate?: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (dateFilter) {
      case 'today': {
        const end = new Date(today);
        end.setHours(23, 59, 59, 999);
        return { start: today, end };
      }
      case 'week': {
        const start = new Date(today);
        start.setDate(today.getDate() - today.getDay());
        const end = new Date(start);
        end.setDate(start.getDate() + 6);
        end.setHours(23, 59, 59, 999);
        return { start, end };
      }
      case 'month': {
        const start = new Date(today.getFullYear(), today.getMonth(), 1);
        const end = new Date(today.getFullYear(), today.getMonth() + 1, 0);
        end.setHours(23, 59, 59, 999);
        return { start, end };
      }
      case 'custom':
        if (customStartDate && customEndDate) {
          return {
            start: new Date(customStartDate),
            end: new Date(customEndDate + 'T23:59:59'),
          };
        }
        return null;

      default:
        return null;
    }
  }

  // Obtener 1
  async findOne(id: string): Promise<Period | null> {
    return this.periodModel.findById(id).exec();
  }

  // Actualizar
  async update(id: string, updateData: Partial<CreatePeriodDto>): Promise<Period | null> {
    return this.periodModel.findByIdAndUpdate(id, updateData, { new: true }).exec();
  }

  // Borrar
  async delete(id: string): Promise<Period | null> {
    return this.periodModel.findByIdAndDelete(id).exec();
  }

  // Filtro avanzado
  async filter(filters: any): Promise<Period[]> {
    const query: any = {};

    if (filters.restaurant_id) query.restaurant_id = filters.restaurant_id;
    if (filters.user_id) query.user_id = filters.user_id;
    if (filters.cdn_id) query.cdn_id = filters.cdn_id;
    if (filters.periodtype) query.periodtype = filters.periodtype;

    if (filters.status_name) {
      query['status_Period.status_name'] = filters.status_name;
    }

    if (filters.start_date_from || filters.start_date_to) {
      query.start_date = {};
      if (filters.start_date_from) query.start_date.$gte = new Date(filters.start_date_from);
      if (filters.start_date_to) query.start_date.$lte = new Date(filters.start_date_to);
    }

    return this.periodModel.find(query).exec();
  }
}
