"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// Local image
import ChooseImg from "@/assets/images/chooose-us.png";

import { FaStar, FaCheckCircle, FaHome } from "react-icons/fa";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <FaCheckCircle className="text-white text-lg" />,
      title: "Lorem ipsum dolor sit amet",
      text: "Lorem ipsum dolor sit amet consectetur. At turpis accumsan non co integer in interdum nulla eget. Quisquet magna augue vel volutpat imperdiet sed nec scelerisque et platea.",
    },
    {
      icon: <FaStar className="text-white text-lg" />,
      title: "Lorem ipsum dolor sit amet",
      text: "Lorem ipsum dolor sit amet consectetur. Quis non eu lacus neque quis. Faucibus arcu duis mi dictum lectus elementum in nunc viverra in lacus ornare amet.",
    },
    {
      icon: <FaHome className="text-white text-lg" />,
      title: "Lorem ipsum dolor",
      text: "Lorem ipsum dolor sit amet consectetur. At elementum etiam lorem bibendum amet eu tellus massa fames sit. Feugiat lectus tristique consectetur volutpat diam donec.",
    },
  ];

  return (
    <section className="w-full bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-semibold">Why Choose Us</h2>

          <p className="text-black/60 mt-4 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Volutpat habitant ac feugiat odio tellus praesent
            proin tellus malesuada. Facilisis nullam varius in iaculis urna faucibus pharetra cras 
            tristique. Sagittis id in elementum sed feugiat eget.
          </p>
        </motion.div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE FEATURE LIST */}
          <div className="space-y-7">
            {features.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
                className="p-6 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition duration-300"
              >
                <div className="flex items-start gap-4">

                  {/* Icon Bubble */}
                  <div className="min-w-12 min-h-12 w-12 h-12 rounded-lg bg-[#98CCA5] flex items-center justify-center">
                    {item.icon}
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                    <p className="text-black/60 text-sm leading-relaxed">
                      {item.text}
                    </p>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

          {/* RIGHT SIDE IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            <div className="rounded-2xl overflow-hidden shadow-lg w-full max-w-[520px] relative">
              <Image
                src={ChooseImg}
                alt="Why Choose Us"
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
