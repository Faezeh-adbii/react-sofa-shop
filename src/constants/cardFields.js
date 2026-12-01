const cardFields = [
    {
        name: "cardNumber",
        label: "شماره کارت",
        placeholder: "XXXX-XXXX-XXXX-XXXX",
        dir: "ltr",
        textAlign: "text-left",
        fontClass: "font-mono tracking-widest text-lg",
        colSpan: "col-span-2",
    },
    {
        name: "cvv2",
        label: "CVV2",
        placeholder: "***",
        dir: "ltr",
        textAlign: "text-center",
        fontClass: "font-mono text-lg",
        colSpan: "col-span-1",
    },
    {
        name: "expiryDate",
        label: "تاریخ انقضا",
        placeholder: "MM/YY",
        dir: "ltr",
        textAlign: "text-center",
        fontClass: "font-mono text-lg",
        colSpan: "col-span-1",
    },
];
export {cardFields}