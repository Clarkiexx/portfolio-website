import { ContactForm } from "@/features/contact/ContactForm";

export function ContactMain() {
  return (
    <div className="mx-auto mt-10 grid w-full max-w-6xl grid-cols-1 gap-10 px-10 pb-16 md:grid-cols-[2fr_1fr]">
      <ContactForm />
      <div className="min-h-[200px] bg-[#D0D0D0] p-6 dark:bg-[#2d2d2d]">
        <h2 className="mb-4 text-base font-bold text-[#1a1a1a] dark:text-[#EAE7DC]">
          Contact info
        </h2>
        <dl className="flex flex-col gap-3 text-base text-[#1a1a1a] dark:text-[#EAE7DC]">
          <div>
            <dt className="text-sm font-medium">Email</dt>
            <dd>clark.valle@example.com</dd>
          </div>
          <div>
            <dt className="text-sm font-medium">Phone</dt>
            <dd>+63 900 000 0000</dd>
          </div>
          <div>
            <dt className="text-sm font-medium">Location</dt>
            <dd>Philippines</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
