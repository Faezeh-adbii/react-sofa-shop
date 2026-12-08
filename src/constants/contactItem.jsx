import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
const contactItems = [
  {
    id: "address",
    icon: <FaMapMarkerAlt className="text-pink-300  text-lg sm:text-xl" />,
    title: "آدرس فروشگاه",
    content: (
      <p className="text-[0.85rem] sm:text-sm text-gray-300 leading-5 sm:leading-6">
        تهران، بزرگراه شهید چمران، خیابان یمن، پلاک ۱۳، طبقه اول
      </p>
    ),
  },
  {
    id: "phone",
    icon: <FaPhoneAlt className="text-pink-300 text-lg sm:text-xl" />,
    title: "شماره‌های تماس",
    content: (
      <p className="text-[0.85rem] sm:text-sm text-gray-300 leading-5 sm:leading-6 font-mono" dir="ltr">
        021 - 88000000 <br /> 0912 - 0000000
      </p>
    ),
  },
  {
    id: "email",
    icon: <FaEnvelope className="text-pink-300 text-lg sm:text-xl" />,
    title: "ایمیل",
    content: (
      <p className="text-[0.85rem] sm:text-sm  text-gray-300 leading-5 sm:leading-6" dir="ltr">
        info@mobilara.com
      </p>
    ),
  },
];
export { contactItems }