import { FaInstagram, FaLinkedin, FaTelegram } from "react-icons/fa";

const socialLinks = [
  {
    id: "instagram",
    url: "#", 
    icon: <FaInstagram size={16} className="sm:w-[18px] sm:h-[18px]" />,
  },
  {
    id: "telegram",
    url: "#",
    icon: <FaTelegram size={16} className="sm:w-[18px] sm:h-[18px]" />,
  },
  {
    id: "linkedin",
    url: "#",
    icon: <FaLinkedin size={16} className="sm:w-[18px] sm:h-[18px]" />,
  },
];
export{socialLinks}