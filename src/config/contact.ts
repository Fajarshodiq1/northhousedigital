export const contactConfig = {
  whatsapp: {
    number: "6285721547696",
    display: "+62 857-215-47696",
    message: "Halo, saya tertarik membuat website",
  },
  email: "fajarshodiq1220@gmail.com",
  maps: {
    name: "Kantor NorthHouse Digital",
    address: "Jl. Ampera Raya No. 1, RT. 01/RW. 02, Cilandak Barat, Jakarta Selatan, DKI Jakarta 12430",
    url: "",
    embedUrl: "",
  },
  social: [
    {
      name: "Instagram",
      handle: "@northhouse.digital",
      url: "https://instagram.com/northhouse.digital",
      icon: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><path d="M17.2 6.8h.01"></path>',
    },
    // {
    //   name: "Facebook",
    //   handle: "BrandAnda",
    //   url: "https://facebook.com/brandanda",
    //   icon: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5z"></path>',
    // },
    // {
    //   name: "LinkedIn",
    //   handle: "BrandAnda",
    //   url: "https://linkedin.com/company/brandanda",
    //   icon: '<path d="M6 10v10M6 5.5v.01M11 20V10m0 4a4 4 0 0 1 8 0v6"></path>',
    // },
  ],
};

export const whatsappUrl = `https://wa.me/${contactConfig.whatsapp.number}?text=${encodeURIComponent(contactConfig.whatsapp.message)}`;
