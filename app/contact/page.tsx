import { ContactHero } from "@/features/contact/ContactHero";
import { ContactMain } from "@/features/contact/ContactMain";

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      <ContactHero />
      <ContactMain />
    </div>
  );
}
