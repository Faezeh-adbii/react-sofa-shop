import z from "zod";

const calculatorSchema = z.object({
  amount: z
    .string()
    .min(1, "مبلغ خرید الزامی است.")
    .refine((val) => {
      const cleanStr = val.replace(/,/g, "").replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d));
      return Number(cleanStr) > 0;
    }, "لطفاً یک مبلغ معتبر وارد کنید."),
  months: z.string().min(1, "تعداد اقساط الزامی است."),
});
export {calculatorSchema}