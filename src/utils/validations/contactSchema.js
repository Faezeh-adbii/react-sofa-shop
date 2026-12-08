import z from "zod";

const contactSchema = z.object({
  fullName: z.string().min(3, "نام باید حداقل ۳ حرف باشد."),
  email: z.string().email("فرمت ایمیل صحیح نیست."),
  phone: z.string().length(11, "شماره تماس باید ۱۱ رقم باشد.").regex(/^\d+$/, "فقط اعداد مجاز است."),
  message: z.string().min(10, "متن پیام باید حداقل ۱۰ کاراکتر باشد."),
});
export{contactSchema}