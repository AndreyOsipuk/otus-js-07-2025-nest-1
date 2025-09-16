import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMessageDto } from './dto/create-message.dto';

export type Message = {
    id: number
    title: string
    content: string
    author: string
    createdAt: Date
    updatedAt?: Date
}

@Injectable()
export class MessagesService {
    // constructor(private readonly pg: PostgresService) {}

    private messages: Message[] = [{
        id: 1,
        title: 'Hello world',
        content: 'I like nest js',
        author: 'Nest',
        createdAt: new Date()
    }]

    findAll() {
        return this.messages
    }

    findOne(id: number) {
        const message =  this.messages.find(message => message.id === id)
           if(!message) {
            throw new NotFoundException("Сообщение не найдено")
        }

        return message
    }

    create(message: CreateMessageDto): Message {
        const lastId = this.messages.at(-1)?.id || 1
        const newMessage = {
            ...message,
            id: lastId + 1,
            createdAt: new Date()
        }

        this.messages.push(newMessage)

        return newMessage
    }

    update(id: number, updateData: Partial<CreateMessageDto>): Message {
        const message = this.findOne(id)

        if(!message) {
            throw new NotFoundException("Сообщение не найдено")
        }
      
        Object.assign(message, {...updateData, updatedAt: new Date()})
    
        return message
    }

    delete(id: number) {
        const index = this.messages.findIndex(message => message.id === id)

        if(index === -1) {
            throw new NotFoundException("Сообщение не найдено")
        }

        this.messages.splice(index, 1)
    }
}
