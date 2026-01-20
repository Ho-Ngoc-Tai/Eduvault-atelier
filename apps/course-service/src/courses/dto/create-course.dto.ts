import { IsNotEmpty, IsString, IsNumber, IsEnum, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCourseDto {
  @ApiProperty({ example: 'Introduction to JavaScript', description: 'Course title' })
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty({ example: 'Learn the fundamentals of JavaScript programming', description: 'Course description' })
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty({ example: 'John Smith', description: 'Instructor name' })
  @IsNotEmpty()
  @IsString()
  instructor: string;

  @ApiProperty({ example: 20, description: 'Course duration in hours' })
  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  duration: number;

  @ApiProperty({ example: 'beginner', enum: ['beginner', 'intermediate', 'advanced'], description: 'Course difficulty level' })
  @IsNotEmpty()
  @IsEnum(['beginner', 'intermediate', 'advanced'])
  level: string;

  @ApiProperty({ example: 49.99, description: 'Course price in USD' })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  price: number;
}
