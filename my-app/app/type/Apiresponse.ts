import {Message} from '/models/user.model'
export interface  Apiresponse{
  success: boolean;
  message: string;
  isAcceptingMessaages?: boolean
  messages: Array<Message>
}