import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Course, CourseDocument } from './course.entity';
import { CreateCourseDto } from './dto/create-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CoursesService {
  constructor(
    @InjectModel(Course.name) private courseModel: Model<CourseDocument>,
  ) {}

  async create(createCourseDto: CreateCourseDto) {
    const newCourse = new this.courseModel(createCourseDto);
    const savedCourse = await newCourse.save();

    return {
      message: 'Course created successfully',
      course: savedCourse,
    };
  }

  async findAll() {
    const courses = await this.courseModel.find({ isActive: true });
    return {
      message: 'Courses retrieved successfully',
      count: courses.length,
      courses,
    };
  }

  async findById(id: string) {
    const course = await this.courseModel.findById(id);

    if (!course) {
      throw new NotFoundException('Course not found');
    }

    return {
      message: 'Course retrieved successfully',
      course,
    };
  }

  async update(id: string, updateCourseDto: UpdateCourseDto) {
    const updatedCourse = await this.courseModel.findByIdAndUpdate(
      id,
      updateCourseDto,
      { new: true },
    );

    if (!updatedCourse) {
      throw new NotFoundException('Course not found');
    }

    return {
      message: 'Course updated successfully',
      course: updatedCourse,
    };
  }

  async delete(id: string) {
    const deletedCourse = await this.courseModel.findByIdAndDelete(id);

    if (!deletedCourse) {
      throw new NotFoundException('Course not found');
    }

    return {
      message: 'Course deleted successfully',
      course: deletedCourse,
    };
  }

  async findByLevel(level: string) {
    const courses = await this.courseModel.find({ level, isActive: true });
    return {
      message: `${level} courses retrieved successfully`,
      count: courses.length,
      courses,
    };
  }
}
