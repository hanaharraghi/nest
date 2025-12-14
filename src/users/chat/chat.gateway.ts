import { MessageBody, SubscribeMessage, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import{Server} from 'socket.io'


@WebSocketGateway()
export class ChatGateway {

  @WebSocketServer()
   server:Server

  @SubscribeMessage('send')
  handleMessage(@MessageBody() data:any): string {
console.log('hhhhhhhhh'+JSON.stringify(data))
    this.server.emit('received-send',data)
    return 'Hello world!';
  }
}
