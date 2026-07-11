const faqs = [
  {
    question: "Can I cancel my booking?",
    answer:
      "Yes. Bookings can be cancelled according to the cancellation policy of the selected turf.",
  },
  {
    question: "How do I make a payment?",
    answer:
      "You can securely pay online using UPI, debit cards, credit cards, or net banking.",
  },
  {
    question: "Can I reschedule my booking?",
    answer:
      "Yes, if the turf owner allows rescheduling and slots are available.",
  },
  {
    question: "Can I book multiple time slots?",
    answer:
      "Absolutely. Select multiple available slots before confirming your booking.",
  },
  {
    question: "What happens if the turf owner cancels?",
    answer:
      "Your payment will be refunded automatically or you can choose another available slot.",
  },
];

import { ChevronDown } from "lucide-react";

const FAQ=()=>{
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Frequentluy Asked Questions
          </h2>
          <p className="mt-4 text-zinc-400">
            Everything you need to know before booking.
          </p>
        </div>
        <div className="mt-12 space-y-4">
          {faqs.map((faq)=>(
            <details key={faq.question}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <summary className="flex justify-between items-center cursor-pointer list-none font-semibold">
                {faq.question}
                <ChevronDown className="transition- transform group-opoen:rotate-180" />
              </summary>
              <p className="mt-5 text-zinc-400 leading-7">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
      
    </section>
  );
};
export default FAQ;