import { BadRequestException, PipeTransform } from '@nestjs/common';
import type { ZodType } from 'zod';

export class ZodValidationPipe implements PipeTransform {
  constructor(private readonly schema?: ZodType) {}

  transform(value: unknown) {
    if (!this.schema || typeof this.schema.safeParse !== 'function') {
      return value;
    }
    const result = this.schema.safeParse(value);
    if (!result.success) {
      const message = result.error.issues
        .map((issue) => {
          const path = issue.path.join('.') || 'value';
          return `${path}: ${issue.message}`;
        })
        .join('; ');
      throw new BadRequestException({
        success: false,
        statusCode: 400,
        message: message || 'Validation failed',
        error: 'Bad Request',
      });
    }
    return result.data;
  }
}
