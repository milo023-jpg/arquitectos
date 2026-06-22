import { contact } from "../site-data";
import { ContactPageContent } from "./ContactPageContent";

export const metadata = {
  title: "Contacto | Atelier Norte",
  description: "Contacto para proyectos de arquitectura. Agenda una reunión sin compromiso.",
};

export default function ContactoPage() {
  return <ContactPageContent contact={contact} />;
}