// import { z } from 'zod';

// const brandEmail = z.string().email().refine((val) => val.endsWith('@brand.com'), {
//   message: 'Must be a brand email',
// });

// const PromiseSchema = z.promise(z.string());
// const p = Promise.resolve("sdf")

// const hobbies = ['coding', 'reading', 'sleeping'] as const;

// const UserMap = z.map(z.string(), z.object({
//   name: z.string()
// }))

// const UserMap = z.record(z.string(), z.number())

// const UserSchema = z.object({
//   id: z.discriminatedUnion('status', [
//     z.object({ status: z.literal('active'), data: z.string() }),
//     z.object({ status: z.literal('failed'), error: z.instanceof(Error) }),
    // z.object({ status: z.literal('active'), id: z.string() }),
    // z.object({ status: z.literal('failed'), id: z.string() }),
  // ]),
  // id: z.union([z.string(), z.number()]),
  // username : z.string().min(3).max(20),
  // coords: z.tuple([z.string(), z.date()]).rest(z.number()),
  // coords: z.tuple([z.number(), z.number().gt(4)]),
  // friend: z.array(z.string()).nonempty(),
  // age: z.number().default(Math.random),
  // birthday: z.date(),
  // isProgrammer: z.boolean(),
  // test: z.void()
  // hobby: z.enum (hobbies),
// })
// .partial()
// .pick(username.true)
// .omit({ age: true })
// .deepPartial()
// .extend({
//   email: z.string().email().optional(),
// })
// .strict();
// .merge(z.object({
//   name: z.string().min(2).max(100)
// }))
// .passthrough();

// type User = z.infer<typeof UserSchema>;


// const user = new set([1,1,1,2,"dcf"])

// const user = new Map([
//   ['id-john', { name: 'John' }],
// ])

  // sdfasdf: 'sdfgsdfg',
  // sdfdf: 1,
  // id: 2,
  // id: { status: 'active', data: 'sdfg' },
  // id: "sdfg",
  // username: 'alice', 
  // coords: ["test", new Date(), 3,4,5,6,7,8,3],
  // coords: [1, '2'],
  // friends: ['bob', 'charlie'], 
  // name: 'rie',
  // age: 30, 
  // birthday: new 
  // Date('1990-01-01'), 
  // isProgrammer: true 
  // hobby: 'knjh',

// const email = "test@test.com";
// console.log(brandEmail.parse(email));
// console.log(PromiseSchema.parse(p));
// console.log(UserMap.parse(user));
// console.log(UserSchema.partial().parse(user));
// console.log(UserSchema.parse(user));


import { z } from 'zod';
import {fromZodError} from 'zod-validation-error'

const UserSchema = z.object({
  username: z.string().min(3, "min length must be 3"),
  coords: z.tuple([z.string(), z.date()]).rest(z.number()),
})
.strict();

type User = z.infer<typeof UserSchema>;

const user = {
  username: 1,
  coords: ["test", new Date(), 3,4,5,6,7,8,3],
}

const results = UserSchema.safeParse(user);
if(!results.success){
  console.log(fromZodError(results.error));
}