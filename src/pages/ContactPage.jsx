import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { FAQS } from '../data/storeData.js';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    setError('');
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-[#FDFBF9]">
      <section className="border-b border-[#ECE0DC] bg-[#F8F0EC]">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8 lg:py-16">
          <p className="text-[11.5px] font-semibold tracking-[0.22em] text-[#965560] uppercase">
            We Are Here to Help
          </p>
          <h1 className="mt-2 font-serif text-[38px] font-medium text-[#2E1E22] sm:text-[48px]">
            Contact Us
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[14.5px] text-[#6B5359]">
            Questions about your skin routine, shade selection, or an existing order? Reach our care team anytime.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <h2 className="font-serif text-[30px] font-medium text-[#2E1E22]">Get in Touch</h2>
            <p className="text-[14.5px] leading-relaxed text-[#5C454B]">
              Our skincare advisors respond to every message within one business day.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 border border-[#ECE0DC] bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F8F0EC] text-[#965560]">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.1em] text-[#2E1E22] uppercase">
                    Email
                  </p>
                  <p className="mt-0.5 text-[14px] text-[#5C454B]">
                    support@velvetiquebeauty.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border border-[#ECE0DC] bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F8F0EC] text-[#965560]">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.1em] text-[#2E1E22] uppercase">
                    WhatsApp &amp; Phone
                  </p>
                  <p className="mt-0.5 tabular-nums text-[14px] text-[#5C454B]">
                    +92 300 555 0194
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border border-[#ECE0DC] bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F8F0EC] text-[#965560]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.1em] text-[#2E1E22] uppercase">
                    Beauty Studio
                  </p>
                  <p className="mt-0.5 text-[14px] text-[#5C454B]">
                    MM Alam Road, Gulberg III, Lahore, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border border-[#ECE0DC] bg-white p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F8F0EC] text-[#965560]">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold tracking-[0.1em] text-[#2E1E22] uppercase">
                    Support Hours
                  </p>
                  <p className="mt-0.5 text-[14px] text-[#5C454B]">
                    Monday – Saturday · 10:00 AM – 8:00 PM PKT
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#E8D7D2] bg-white p-6 sm:p-10">
              <h2 className="font-serif text-[30px] font-medium text-[#2E1E22]">
                Send a Message
              </h2>

              {submitted ? (
                <div className="mt-6 border border-[#E8D7D2] bg-[#FAF4F1] p-8 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#965560]" />
                  <h3 className="mt-4 font-serif text-[26px] text-[#2E1E22]">
                    Message Received
                  </h3>
                  <p className="mt-2 text-[14px] text-[#6B5359]">
                    Thank you for writing to Velvetique Beauty. Our care team will reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 border border-[#965560] px-6 py-2.5 text-[12px] font-semibold tracking-[0.12em] text-[#965560] uppercase hover:bg-[#965560] hover:text-white"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {error && (
                    <p className="border border-[#DFB3B3] bg-[#FCF2F2] px-4 py-2.5 text-[13px] text-[#8F3535]">
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Sara Ahmed"
                        className="w-full border border-[#DFCCC6] px-3.5 py-2.5 text-[14px] focus:border-[#965560] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full border border-[#DFCCC6] px-3.5 py-2.5 text-[14px] focus:border-[#965560] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Order help, shade recommendation, wholesale..."
                      className="w-full border border-[#DFCCC6] px-3.5 py-2.5 text-[14px] focus:border-[#965560] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-[12px] font-semibold tracking-[0.08em] text-[#3A282D] uppercase">
                      Message *
                    </label>
                    <textarea
                      rows="5"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="How can we assist you today?"
                      className="w-full border border-[#DFCCC6] px-3.5 py-2.5 text-[14px] focus:border-[#965560] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#965560] py-3.5 text-[12px] font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#7E434D] sm:w-auto sm:px-10"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Helpful FAQs preview */}
        <section className="mt-16 border-t border-[#ECE0DC] pt-14">
          <h2 className="text-center font-serif text-[32px] font-medium text-[#2E1E22]">
            Frequently Asked Questions
          </h2>
          <div className="mx-auto mt-8 max-w-3xl divide-y divide-[#E8D7D2] border-y border-[#E8D7D2]">
            {FAQS.slice(0, 3).map((faq) => (
              <div key={faq.question} className="py-5">
                <h3 className="font-sans text-[15px] font-semibold text-[#2E1E22]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5C454B]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
