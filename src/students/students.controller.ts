import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { StudentsService } from './students.service';
import { Student } from './student.entity';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  createStudent(@Body() student: Partial<Student>) {
    return this.studentsService.create(student);
  }
  @Get()
  async findAll() {
    return await this.studentsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: number) {
    return await this.studentsService.findOne(id);
  }
  @Put(':id')
  async updateStudent(@Param('id') id: number, @Body() body: Partial<Student>) {
    return await this.studentsService.updatestudent(id, body);
  }
  @Delete(':id')
  async deleteStudent(@Param('id') id: number) {
    return this.studentsService.deleteStudent(id);
  }
}
