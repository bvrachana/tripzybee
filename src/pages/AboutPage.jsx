import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Globe,
  Users,
  Compass,
  CheckCircle,
  Star,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const coreValues = [
  {
    icon: Compass,
    title: "Personalized Itineraries",
    description:
      "Every journey is custom-built to match your unique interests and pace, guaranteeing a one-of-a-kind experience.",
  },
  {
    icon: Users,
    title: "Local Expertise & Safety",
    description:
      "Backed by local guides and rigorous safety standards, travel confidently knowing you're in expert hands.",
  },
  {
    icon: CheckCircle,
    title: "Seamless & Flexible Planning",
    description:
      "Enjoy stress-free travel with 24/7 dedicated support and flexible booking modification options.",
  },
  {
    icon: Star,
    title: "Commitment to Quality",
    description:
      "We partner exclusively with luxury accommodations and trusted transportation for premium comfort.",
  },
];

const teamMembers = [
  {
    name: "Ravi Shankar",
    role: "Chief Executive Officer",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&h=300&q=80",
    bio: "Visionary leader driving innovation in sustainable and accessible luxury travel.",
  },
  {
    name: "Priya Sharma",
    role: "Head of Operations",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&h=300&q=80",
    bio: "The force behind our flawless logistics, ensuring smooth sailing from start to finish.",
  },
  {
    name: "Amit Patel",
    role: "Lead Experience Designer",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFrM70mkCu92c9pSs98JCEmWHZo3vvWWikAA&s",
    bio: "Our creative genius, curating exclusive local encounters and extraordinary itineraries.",
  },
];

const headerVariants = {
  initial: { y: 20, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } },
};

const staggerContainer = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemInView = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function AboutPage() {
  return (
    <div className="bg-trip-light min-h-screen font-sans">
      <motion.section
        className="relative h-[85vh] flex items-center bg-trip-dark overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <div className="absolute right-0 h-full w-full lg:w-3/5">
          <img
            src="https://c.ndtvimg.com/gws/ms/5-family-friendly-road-trips-from-delhi/assets/2.jpeg?1755759893"
            alt="Adventure"
            className="w-full h-full object-cover opacity-70"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-6 lg:px-8">
          <div className="lg:w-2/3 bg-white/95 backdrop-blur-sm p-12 rounded-2xl shadow-2xl border-l-8 border-trip-primary">
            <motion.span
              className="text-lg text-trip-primary font-bold flex items-center mb-3"
              {...headerVariants}
              transition={{ delay: 0.3 }}
            >
              <Sparkles className="w-5 h-5 mr-2 fill-current" /> WHO WE ARE
            </motion.span>

            <motion.h1
              className="text-6xl font-black text-trip-dark mb-6 leading-tight"
              {...headerVariants}
              transition={{ delay: 0.5 }}
            >
              Experience the World on Your Own{" "}
              <span className="text-trip-primary">Terms.</span>
            </motion.h1>

            <motion.p
              className="text-xl text-gray-700 mb-8 font-light"
              {...headerVariants}
              transition={{ delay: 0.7 }}
            >
              Tripzybee is the curated travel house for the modern explorer. We
              don't just book tickets; we handcraft personalized, secure, and
              meaningful adventures globally.
            </motion.p>

            <motion.div {...headerVariants} transition={{ delay: 0.9 }}>
              <Link
                to="/trips"
                className="inline-flex items-center text-lg font-bold text-trip-dark hover:text-white bg-trip-primary px-8 py-3 rounded-full transition duration-300 hover:bg-trip-dark shadow-xl"
              >
                Explore Our Destinations <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>

      <section className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
          <motion.div
            className="lg:col-span-2"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl font-extrabold text-trip-dark mb-6">
              Our Core Mission
            </h2>
            <p className="text-lg text-gray-700 mb-6 border-l-4 border-trip-primary pl-4 italic">
              "To transform the dream of travel into a meticulously planned,
              impactful reality for every client."
            </p>
            <p className="text-gray-600 mb-6">
              Since our inception, we have focused on quality over quantity. We
              believe the magic of travel lies in the details—from the perfect
              hidden hotel to the trustworthy local guide. We manage the
              complexity so you can focus purely on the discovery.
            </p>
          </motion.div>

          <motion.div
            className="lg:col-span-3 relative h-[500px]"
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBsQsA1n78Dz1hUYcTC2DgztSjRMVaHmA41A&s"
              alt="Story Illustration"
              className="w-full h-full object-cover rounded-2xl shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-5 -left-5 w-1/3 h-1/3 bg-trip-primary rounded-tr-3xl z-0"></div>
            <div className="absolute top-5 -right-5 w-1/4 h-1/4 bg-trip-dark rounded-bl-3xl z-0 opacity-10"></div>
          </motion.div>
        </div>
      </section>

      <section className="bg-gray-100 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-extrabold text-trip-dark mb-4">
            Why Travelers Choose Us
          </h2>
          <p className="text-xl text-gray-600 mb-16">
            The four pillars of the Tripzybee travel promise.
          </p>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {coreValues.map((value, index) => (
              <motion.div
                key={index}
                className="p-8 bg-white rounded-xl shadow-xl flex flex-col items-start text-left h-full transform transition duration-300 hover:shadow-2xl hover:bg-trip-primary/10"
                variants={itemInView}
                whileHover={{ y: -5 }}
              >
                <div className="p-3 mb-4 bg-trip-dark rounded-xl shadow-md">
                  <value.icon className="w-6 h-6 text-trip-primary" />
                </div>
                <h3 className="text-xl font-extrabold text-trip-dark mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-24 px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl font-extrabold text-center text-trip-dark mb-16">
          The People Behind Your Trip
        </h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              className="relative flex flex-col items-center p-8 pt-20 bg-white rounded-xl shadow-2xl border-t-8 border-trip-primary/50 transform hover:shadow-trip-primary/20 transition duration-300"
              variants={itemInView}
            >
              <div className="absolute -top-10 w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <h3 className="text-2xl font-black text-trip-dark mt-4">
                {member.name}
              </h3>
              <p className="text-trip-primary text-md font-bold mb-3 uppercase tracking-wider">
                {member.role}
              </p>
              <p className="text-sm text-gray-600 italic leading-relaxed text-center">
                {member.bio}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>
      <section className="bg-trip-dark py-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-5xl font-extrabold text-white mb-6">
            Ready to Start Planning?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Connect with our experts today and discover the Tripzybee
            difference.
          </p>
          <Link
            to="/contact"
            className="btn-primary inline-flex items-center text-lg shadow-2xl transform hover:scale-[1.05]"
          >
            Schedule a Free Consultation <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}
