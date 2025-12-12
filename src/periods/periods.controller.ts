import { Controller, Get, Post, Body, Param, Delete, Query, Patch } from '@nestjs/common';
import { PeriodsService } from './periods.service';
import { CreatePeriodDto, FilterPeriodsDto } from './dto/periods.dto';

@Controller('api/periods')
export class PeriodsController {
  constructor(private readonly periodsService: PeriodsService) {}

  @Post()
  create(@Body() dto: CreatePeriodDto) {
    return this.periodsService.create(dto);
  }

  // Obtener todos (con filtros opcionales)
  @Get()
  findAll(@Query() filters: FilterPeriodsDto) {
    return this.periodsService.findAll(filters);
  }

  // Obtener uno por ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.periodsService.findOne(id);
  }

  // Filtro avanzado
  @Get('filter/advanced')
  async filterPeriods(@Query() query: any) {
    return this.periodsService.filter(query);
  }

  // Actualizar
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateData: Partial<CreatePeriodDto>) {
    return this.periodsService.update(id, updateData);
  }

  // Eliminar
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.periodsService.delete(id);
  }
}
