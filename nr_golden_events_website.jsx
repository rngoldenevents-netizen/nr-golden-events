import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-black/95 border-b border-[#d4af37]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <img src="/logo.png" alt="NR Golden Events Logo" className="h-12" />
        <nav className="space-x-8 text-sm uppercase tracking-widest text-[#d4af37] hidden md:block">
          <a href="#about" className="hover:underline">About</a>
          <a href="#services" className="hover:underline">Services</a>
          <a href="#venues" className="hover:underline">Venues</a>
          <a href="#gallery" className="hover:underline">Gallery</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default function NRGoldenEvents() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="font-serif text-[#1a1a1a] bg-black pt-24">
      <Header />

      {/* Hero */}
      <section className="min-h-screen bg-[url('https://images.unsplash.com/photo-1601482441062-b9f13131f33a')] bg-cover bg-center">
        <div className="bg-black/75 min-h-screen flex items-center">
          <div className="max-w-5xl mx-auto px-6 text-center text-white">
            <img src="/logo.png" className="h-28 mx-auto mb-8" />
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-5xl md:text-6xl font-bold tracking-widest text-[#d4af37] mb-6"
            >
              NR Golden Events
            </motion.h1>
            <p className="uppercase tracking-widest mb-10 text-[#d4af37]">
              Luxury Wedding & Corporate Event Specialists
            </p>
            <a href="#contact">
              <Button size="lg" className="rounded-none px-12 py-6 text-lg">
                Enquire Now
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-[#0d0d0d] text-white">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <img src="https://images.unsplash.com/photo-1529634894771-1a410f3b4f3b" className="shadow-2xl" />
          <div>
            <h2 className="text-4xl font-bold mb-6 tracking-widest text-[#d4af37]">ABOUT US</h2>
            <p className="text-gray-300 leading-relaxed text-lg">
              NR Golden Events is a premium event management company delivering luxury weddings,
              destination celebrations, and high-profile corporate events across India.
              Our expertise lies in elegant design, flawless execution, and bespoke experiences.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-14 tracking-widest">OUR SERVICES</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {["Luxury Weddings", "Corporate Events", "Destination Weddings", "Event Production"].map((service) => (
              <Card key={service} className="shadow-xl">
                <CardContent className="p-10 text-center">
                  <h3 className="text-xl font-semibold mb-4">{service}</h3>
                  <p className="text-gray-600 text-sm">Concept, décor, logistics, hospitality & execution.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-14 tracking-widest text-[#d4af37]">EVENT GALLERY</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {["1606214174585-6b8d6c7b5f43","1590845947376-2638caa89309","1519225421980-715cb0215aed","1601482441062-b9f13131f33a","1529634894771-1a410f3b4f3b","1587271407850-8d438ca9fdf2"].map((id) => (
              <img
                key={id}
                src={`https://images.unsplash.com/photo-${id}`}
                className="shadow-2xl hover:scale-105 transition"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Venues */}
      <section id="venues" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-14 tracking-widest">LUXURY VENUES</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[{name:"Taj Palace, New Delhi",link:"https://www.tajhotels.com/en-in/hotels/taj-palace-new-delhi"},{name:"Oberoi Udaivilas, Udaipur",link:"https://www.oberoihotels.com/hotels-in-udaipur-udaivilas-resort/"},{name:"ITC Grand Bharat",link:"https://www.itchotels.com/in/en/itcgrandbharat-gurugram"},{name:"The Leela Palace Jaipur",link:"https://www.theleela.com/the-leela-palace-jaipur"},{name:"JW Marriott Jaipur",link:"https://www.marriott.com/en-us/hotels/jaijw-jw-marriott-jaipur-resort-and-spa/overview/"},{name:"Hyatt Regency Chandigarh",link:"https://www.hyatt.com/en-US/hotel/india/hyatt-regency-chandigarh/chdhr"}].map(v=>(
              <a key={v.name} href={v.link} target="_blank" className="border p-6 text-center font-semibold hover:bg-gray-100">{v.name}</a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-[#0d0d0d] text-white">
        <a href="https://wa.me/918427069078" target="_blank" className="fixed bottom-6 right-6 bg-green-600 px-6 py-3 font-semibold z-50">WhatsApp</a>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14">
          <div>
            <h2 className="text-4xl font-bold mb-6 tracking-widest text-[#d4af37]">CONTACT</h2>
            <p>Dharampur Rd, Pinjore, Haryana 134102</p>
            <p>Phone: 088378 82283</p>
            <p>WhatsApp: 84270 69078</p>
            <p className="mt-4 text-gray-400">We will respond within 24 hours.</p>
          </div>

          <form
            action="https://formsubmit.co/rngoldenevents@gmail.com"
            method="POST"
            className="bg-white text-black p-10 space-y-5"
            onSubmit={() => setSubmitted(true)}
          >
            <input type="hidden" name="_captcha" value="false" />
            <h3 className="text-2xl font-bold">Event Enquiry</h3>
            <input name="name" required placeholder="Name" className="w-full p-3 border" />
            <input name="phone" required placeholder="Phone" className="w-full p-3 border" />
            <input name="email" placeholder="Email" className="w-full p-3 border" />
            <select name="event" className="w-full p-3 border">
              <option>Wedding</option>
              <option>Corporate Event</option>
              <option>Destination Wedding</option>
            </select>
            <textarea name="message" rows={4} placeholder="Event Details" className="w-full p-3 border"></textarea>
            <Button size="lg" className="w-full">Submit</Button>
            {submitted && <p className="text-green-600 text-center">Thank you! We will contact you shortly.</p>}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-center text-gray-400 py-8 text-sm">
        © {new Date().getFullYear()} NR Golden Events. All Rights Reserved.
      </footer>
    </div>
  );
}
