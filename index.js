// ПЛОХО
// class EmailService {
//     sendEmail(message) {
//         console.log(`Отправляем email: ${message}`)
//     }
// }

// class NotificationService {
//     constructor() {
//         this.emailSerivce = new EmailService()
//     }

//     sendNotification(message) {
//         this.emailSerivce.sendEmail(message)
//     }
// }

// const notification = new NotificationService()

// notification.sendNotification('Hello!')

// ХОРОШО

class MessageService {
    send(message) {
        throw new Error("Метод должен быть реализован!")
    }
}

class EmailService extends MessageService {
    send(message) {
        console.log(`Отправляем email`)
    }
}

class SMSService extends MessageService {
    send(message) {
        console.log('Отправляем sms')
    }
}


class NotificationService {
    constructor(messageService) {
        this.messageService = messageService
    }

    sendNotification(message) {
        this.messageService.send(message)
    }

    setMessageService(messageService) {
        this.messageService = messageService
    }
}

const emailSerivce = new EmailService()
const SMSService = new SMSService()
// const pushMessageService = new PushService()


const notificationEmailService = new NotificationService(emailSerivce)

notificationEmailService.send('Hello') // email

notificationEmailService.setMessageService(SMSService)

notificationEmailService.send('Hello') // SMS

const notificationSSSService = new NotificationService(SMSService)
notificationSSSService.send('Hello') // SMS