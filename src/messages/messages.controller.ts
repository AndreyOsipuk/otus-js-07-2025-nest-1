import { Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { MessagesService } from './messages.service';
import { CreateMessageDto } from './dto/create-message.dto';

@Controller('messages')
export class MessagesController {
    constructor(private readonly messageService: MessagesService) {}

    @Get()
    findAll() {
        return this.messageService.findAll()
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.messageService.findOne(id)
    }

    @Post()
    create(@Body() dto: CreateMessageDto) {
        return this.messageService.create(dto)
    }

    @Patch(":id")
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: Partial<CreateMessageDto>
    ) {
        return this.messageService.update(id, dto)
    }

    @Delete(":id")
    @HttpCode(204)
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.messageService.delete(id)
    }
}
