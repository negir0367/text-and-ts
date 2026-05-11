import {z} from 'zod'

const verfiySchema=z.object({
code:z.string().length(6,"verification code must be 6 digit")

})

export default verfiySchema