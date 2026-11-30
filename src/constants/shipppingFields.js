import {
  FaMapMarkerAlt,
  FaHome,
  FaCity,
  FaMailBulk,
  FaEnvelope,
} from "react-icons/fa";
const fields = [
  {
    name: "province",
    label: "استان",
    placeholder: "مثلاً تهران",
    icon: FaMapMarkerAlt,
    type: "text",
  },
  {
    name: "city",
    label: "شهر",
    placeholder: "مثلاً تهران",
    icon: FaCity,
    type: "text",
  },
  {
    name: "email",
    label: "ایمیل (اختیاری)",
    placeholder: "example@email.com",
    icon: FaEnvelope,
    type: "email",
  },
  {
    name: "postalCode",
    label: "کد پستی",
    placeholder: "۱۰ رقم",
    icon: FaMailBulk,
    type: "text",
  },
  {
    name: "address",
    label: "آدرس دقیق پستی",
    placeholder: "خیابان، کوچه، پلاک، واحد...",
    icon: FaHome,
    type: "textarea",
    colSpan: "sm:col-span-2",
  },
];
export {fields}