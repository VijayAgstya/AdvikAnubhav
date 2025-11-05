import React from "react";
import { motion } from "framer-motion";
const Card = ({children, className}) => <div className={className}>{children}</div>;
const CardContent = ({children, className}) => <div className={className}>{children}</div>;
const Button = (props) => <button {...props} />;

export default function AdvikAnubhav() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100 text-gray-800">
      {/* Header */}
      <header className="p-6 shadow-md bg-white">
        <h1 className="text-3xl font-bold text-green-800">Advik Anubhav</h1>
        <p className="text-sm text-gray-600">Rural Homestay Consultancy & Training</p>
      </header>

      {/* Hero Section */}
      <section className="text-center py-16">
        <motion.h2
          className="text-4xl font-bold text-green-900"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Empowering Villages, Creating Experiences
        </motion.h2>
        <p className="mt-4 text-lg text-gray-700">
          We help rural households build and grow authentic homestays in Himachal Pradesh.
        </p>
        <Button className="mt-6 bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-2xl shadow-lg">
          Get Started
        </Button>
      </section>

      {/* Services */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 px-6 py-12">
        {[
          { title: "Consultancy", desc: "Guidance on setting up sustainable rural homestays." },
          { title: "Training", desc: "Workshops on hygiene, hospitality, and Airbnb onboarding." },
          { title: "Partnerships", desc: "Connecting villagers with NGOs, Govt, and travel platforms." }
        ].map((service, index) => (
          <Card key={index} className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-green-800">{service.title}</h3>
              <p className="text-gray-700 mt-2">{service.desc}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Case Studies */}
      <section className="px-6 py-12 bg-white">
        <h2 className="text-2xl font-bold text-green-900">Case Studies</h2>
        <p className="mt-2 text-gray-700">
          Stories of transformation from rural Himachal villages, showcasing sustainable homestay growth.
        </p>
      </section>

      {/* Blog */}
      <section className="px-6 py-12">
        <h2 className="text-2xl font-bold text-green-900">Blog</h2>
        <p className="mt-2 text-gray-700">Insights on rural tourism, homestay management, and cultural heritage.</p>
      </section>

      {/* Hindi Section */}
      <section className="px-6 py-12 bg-green-50">
        <h2 className="text-2xl font-bold text-green-900">हिंदी संस्करण</h2>
        <p className="mt-2 text-gray-700">
          अद्विक अनुभव ग्रामीण हिमाचल में होमस्टे विकसित करने और प्रशिक्षण देने के लिए समर्पित एक परामर्श सेवा है।
        </p>
      </section>

      {/* Contact */}
      <footer className="bg-green-900 text-white text-center py-6">
        <p>
          📞 <a href="tel:+919779478644" className="hover:underline">+91 9779478644</a> | 
          ✉️ <a href="mailto:agstya.vijay@gmail.com" className="hover:underline">agstya.vijay@gmail.com</a>
        </p>
        <p className="mt-2 text-sm">© 2025 Advik Anubhav. All Rights Reserved.</p>
      </footer>
    </div>
  );
}