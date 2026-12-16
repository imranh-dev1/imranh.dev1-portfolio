import { Controller, Get } from '@nestjs/common';

@Controller('content')
export class ContentController {
  @Get('stats')
  getStats() {
    return {
      success: true,
      data: [
        { value: '30+', label: 'Client websites shipped' },
        { value: '2', label: 'Roles, agency + freelance' },
        { value: '10+', label: 'Technologies used daily' },
        { value: '100%', label: 'Remote collaboration' },
      ],
    };
  }
}
