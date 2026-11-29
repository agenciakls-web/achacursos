const whatsappNumber = "5521995468781"
const createWhatsAppLink = (message: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

const ContentLinks = {
  email: "mailto:contato@achacursos.com.br",
  emailShow: "contato@achacursos.com.br",

  phone: "tel:+5521995468781",
  phoneShow: "(21) 99546-8781",

  whatsapp: createWhatsAppLink("Olá, gostaria de saber mais sobre um curso."),
  whatsappForCourse: (title: string) => createWhatsAppLink(`Olá, gostaria de saber mais sobre o curso ${title}.`),
  whatsappShow: "(21) 99546-8781",

  facebook: "https://facebook.com/achacursos",
  instagram: "https://instagram.com/achacursos",
  youtube: "https://www.youtube.com/@achacursos",
};

export default ContentLinks;
