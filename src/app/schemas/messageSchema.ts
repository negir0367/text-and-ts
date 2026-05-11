import {z} from 'zod'

const messageSchema=z.object({

content:z
.string()
.min(10,{message:'content must be 10 character'})
})

export default messageSchema