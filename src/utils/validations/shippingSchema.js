import z from "zod";

const shippingSchema = z.object({
  province: z
    .string()
    .min(2, "نام استان باید حداقل ۲ حرف باشد.")
    .nonempty("وارد کردن استان الزامی است."),
  city: z
    .string()
    .min(2, "نام شهر باید حداقل ۲ حرف باشد.")
    .nonempty("وارد کردن شهر الزامی است."),
  email: z
    .string()
    .email("فرمت ایمیل صحیح نیست.")
    .optional() // ایمیل اختیاری است
    .or(z.literal("")), // اجازه می‌دهد فیلد خالی بماند
  postalCode: z
    .string()
    .length(10, "کد پستی باید دقیقاً ۱۰ رقم باشد.")
    .regex(/^\d+$/, "کد پستی فقط باید شامل اعداد باشد."),
  address: z
    .string()
    .min(10, "آدرس دقیق باید حداقل ۱۰ کاراکتر باشد.")
    .nonempty("وارد کردن آدرس الزامی است."),
});
export {shippingSchema}