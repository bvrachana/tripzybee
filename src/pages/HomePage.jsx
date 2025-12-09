import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import {
  Star,
  MapPin,
  ChevronRight,
  ArrowRight,
  Shield,
  CalendarCheck,
  Headset,
  Tag,
  PlaneTakeoff,
  Zap,
  ChevronLeft,
  Minus,
  Plus,
  Clock,
  Heart,
} from "lucide-react";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { toggleWishlist, useWishlist } from "../wishlistStore";

let wishlistItems = [];
let listeners = [];

const subscribe = (listener) => {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
};

const notify = () => {
  listeners.forEach((listener) => listener(wishlistItems));
};

const PRIMARY_COLOR_HEX = "#4A5568";
const ACCENT_COLOR_HEX = "#FFC700";

const trips = [
  {
    id: 1,
    title: "KERALA BACKWATERS LUXE",
    subtitle: "A serene journey through Kochi, Munnar, and Alleppey.",
    duration: "9 Days / 8 Nights",
    location: "South India",
    price: "₹16,999",
    priceValue: 16999,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-v3wry4iQRy53Z2IZD47U2inKeWepeeDrXQ&s",
    rating: 4.6,
  },
  {
    id: 2,
    title: "HIMALAYAN ADVENTURE",
    subtitle: "Trekking and local culture experience in Kasol and Manali.",
    duration: "7 Days / 6 Nights",
    location: "Himachal Pradesh",
    price: "₹8,999",
    priceValue: 8999,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJFJ8FLkN4ZsnyhrLGKU-x15ASNGyNGkS-Zg&s",
    rating: 4.8,
  },
  {
    id: 3,
    title: "ROYAL RAJASTHAN HERITAGE",
    subtitle: "Palaces, forts, and desert luxury in Jaipur and Udaipur.",
    duration: "9 Days / 8 Nights",
    location: "West India",
    price: "₹13,499",
    priceValue: 13499,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh3Zxqu5szqfKf90GLcomgBhVpd3dBycCBkQ&s",
    rating: 4.7,
  },
  {
    id: 4,
    title: "KASHMIR WINTER BLISS",
    subtitle: "Snowy landscapes and Shikara rides in Srinagar and Gulmarg.",
    duration: "10 Days / 9 Nights",
    location: "North India",
    price: "₹18,500",
    priceValue: 18500,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3_ZtEl6WWqKYx9td8Dmrkm0Se8Pac2ESS8Q&s",
    rating: 4.5,
  },
  {
    id: 5,
    title: "GOA BEACH RETREAT",
    subtitle: "Relaxation and nightlife along the beautiful Goan coastline.",
    duration: "5 Days / 4 Nights",
    location: "West India",
    price: "₹9,500",
    priceValue: 9500,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7x7tLZBP3CQdlMFDHJazPBkd_A62EngFmlw&s",
    rating: 4.4,
  },
  {
    id: 6,
    title: "GOLDEN TRIANGLE CLASSIC",
    subtitle: "A whirlwind tour of Delhi, Agra, and Jaipur's highlights.",
    duration: "6 Days / 5 Nights",
    location: "North India",
    price: "₹11,200",
    priceValue: 11200,
    image:
      "https://www.shubhttc.com/resources/packages/1551552532golden-triangle.jpg",
    rating: 4.9,
  },
];

const offers = [
  {
    id: 1,
    title: "15% Off Summer",
    subtitle: "Book any beach trip before July.",
    icon: Tag,
  },
  {
    id: 2,
    title: "Last Minute Deals",
    subtitle: "Up to 20% off Himalayan treks.",
    icon: PlaneTakeoff,
  },
  {
    id: 3,
    title: "Razorpay Cashback",
    subtitle: "Get ₹1,000 back on first booking.",
    icon: Zap,
  },
];

const features = [
  {
    title: "Protected Bookings",
    description:
      "Your safety and security are our priority. All bookings are protected by secure protocols.",
    icon: Shield,
  },
  {
    title: "Flexible Scheduling",
    description:
      "Easily modify or customize your itinerary with our flexible planning tools.",
    icon: CalendarCheck,
  },
  {
    title: "24/7 Expert Support",
    description:
      "Our dedicated travel experts are always available to assist you, day or night.",
    icon: Headset,
  },
];

const testimonials = [
  {
    id: 1,
    name: "Rohan V.",
    feedback:
      "The booking was so quick and the support was excellent. Absolutely loved the trip.",
    image:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 2,
    name: "Priya S.",
    feedback:
      "Loved the itinerary details and the seamless mobile experience. Highly recommend Tripzybee.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
  },
  {
    id: 3,
    name: "Amit K.",
    feedback:
      "Will travel again with Tripzybee! Payment via Razorpay was seamless and easy.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
  },
];

const faqs = [
  {
    id: 1,
    question: "What is included in a luxury adventure package?",
    answer:
      "Our luxury packages typically include 5-star or heritage accommodations, private transfers, specialized local guides, all meals, and exclusive access to sites not open to the general public.",
  },
  {
    id: 2,
    question: "How secure is the booking process?",
    answer:
      "All bookings are processed instantly and securely through Razorpay, India's leading payment gateway, ensuring your financial information is protected by industry-standard encryption.",
  },
  {
    id: 3,
    question: "Can I customize the pre-designed itineraries?",
    answer:
      "Yes, absolutely! While our itineraries are expertly crafted, we offer complete flexibility to modify accommodations, activities, and duration to perfectly match your preferences.",
  },
  {
    id: 4,
    question: "What is your cancellation and refund policy?",
    answer:
      "We offer flexible cancellation. Full refunds are available up to 60 days before the departure date. Detailed policies are provided upon booking confirmation.",
  },
];

const CustomNextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} before:content-[''] !flex items-center justify-center !w-10 !h-10 rounded-full bg-white shadow-lg border border-gray-200 hover:bg-gray-100 transition z-10 right-2`}
      style={{ ...style, display: "flex" }}
      onClick={onClick}
    >
      <ChevronRight className="w-5 h-5 text-gray-700" />
    </div>
  );
};
const CustomPrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} before:content-[''] !flex items-center justify-center !w-10 !h-10 rounded-full bg-white shadow-lg border border-gray-200 hover:bg-gray-100 transition z-10 left-2`}
      style={{ ...style, display: "flex" }}
      onClick={onClick}
    >
      <ChevronLeft className="w-5 h-5 text-gray-700" />
    </div>
  );
};

const UniformGridCard = ({ trip, index }) => {
  const wishlist = useWishlist();
  const isWished = wishlist.some((item) => item.id === trip.id);

  const handleToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(trip);
  };

  return (
    <motion.div
      key={trip.id}
      className="group flex flex-col bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl border border-gray-100/50 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:border-[#FFC700]/60 cursor-pointer h-full backdrop-blur-sm"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
    >
      <div className="h-56 overflow-hidden relative">
        <img
          src={trip.image}
          alt={trip.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.15]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        <span className="absolute top-4 left-4 text-xs font-bold text-white px-3 py-1 bg-[#FFC700]/90 rounded-full flex items-center shadow-lg backdrop-blur-sm">
          <Star className="w-3 h-3 mr-1 fill-current text-[#4A5568]" />{" "}
          {trip.rating}
        </span>
        <button
          onClick={handleToggle}
          className="absolute top-4 right-4 bg-white/90 rounded-full p-2 shadow-lg transition-transform duration-300 hover:scale-110"
          title={isWished ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              isWished ? "text-red-600 fill-red-600" : "text-gray-400"
            }`}
          />
        </button>
      </div>

      <div className="p-6 flex flex-col flex-grow relative z-10">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-2xl font-black text-[#4A5568] leading-tight group-hover:text-[#FFC700] transition-colors duration-300 line-clamp-2">
            {trip.title}
          </h3>
          <span className="text-xs bg-[#FFC700]/20 text-[#4A5568] px-2 py-1 rounded-full font-semibold">
            New
          </span>
        </div>

        <p className="text-sm text-gray-600 mb-6 flex-grow line-clamp-3 leading-relaxed">
          {trip.subtitle}
        </p>

        <div className="flex justify-between items-end text-sm pt-4 border-t border-gray-100/50 space-y-2">
          <div className="flex flex-col gap-2">
            <span className="flex items-center text-gray-500 font-medium">
              <Clock className="w-4 h-4 mr-2" /> {trip.duration}
            </span>
            <span className="flex items-center text-gray-500 font-medium">
              <MapPin className="w-4 h-4 mr-2" /> {trip.location}
            </span>
          </div>

          <div className="text-right space-y-2">
            <p className="text-3xl font-extrabold bg-gradient-to-r from-[#FFC700] to-yellow-500 bg-clip-text text-transparent">
              {trip.price}
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center text-sm font-bold text-[#4A5568] hover:text-[#FFC700] transition-all duration-300 group/link"
            >
              Book Now
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const FAQItem = ({ faq, isOpen, toggleFAQ }) => {
  return (
    <motion.div
      initial={false}
      animate={{
        backgroundColor: isOpen ? "rgba(74, 85, 104, 0.05)" : "#ffffff",
        borderColor: isOpen ? ACCENT_COLOR_HEX : "#E5E7EB",
      }}
      transition={{ duration: 0.3 }}
      className="border border-gray-200 rounded-xl mb-4 overflow-hidden shadow-sm"
    >
      <button
        className="flex justify-between items-center w-full p-6 text-left"
        onClick={toggleFAQ}
      >
        <span
          className={`text-xl font-semibold ${
            isOpen ? `text-[#4A5568]` : "text-gray-800"
          }`}
        >
          {faq.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {isOpen ? (
            <Minus className={`w-6 h-6 text-[#FFC700]`} />
          ) : (
            <Plus className={`w-6 h-6 text-[#4A5568]`} />
          )}
        </motion.div>
      </button>

      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="px-6 pb-6 text-gray-600 border-t border-gray-200"
      >
        {isOpen && <p className="pt-4">{faq.answer}</p>}
      </motion.div>
    </motion.div>
  );
};

export default function HomePage() {
  const [openFAQId, setOpenFAQId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenFAQId(openFAQId === id ? null : id);
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1, arrows: false } },
    ],
    customPaging: (i) => (
      <div className="w-2 h-2 rounded-full bg-gray-500 opacity-30 transition-opacity hover:opacity-70"></div>
    ),
  };

  return (
    <div className="bg-white min-h-screen font-sans">
      <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, #FFC700 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFC700]/20 px-4 py-2 backdrop-blur-sm">
                <Zap size={16} className="text-[#FFC700]" />
                <span className="text-sm font-medium text-[#FFC700]">
                  Instant Booking Available
                </span>
              </div>

              <h1 className="text-5xl font-bold leading-tight text-white lg:text-7xl">
                Explore India's
                <span className="block text-[#FFC700]">Hidden Wonders</span>
              </h1>

              <p className="text-xl text-gray-300 leading-relaxed">
                Curated luxury experiences, personalized itineraries, and
                seamless booking. Your perfect Indian adventure starts here.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
                <div>
                  <div className="text-3xl font-bold text-[#FFC700]">500+</div>
                  <div className="text-sm text-gray-400">Happy Travelers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#FFC700]">50+</div>
                  <div className="text-sm text-gray-400">Destinations</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[#FFC700]">4.8★</div>
                  <div className="text-sm text-gray-400">Avg Rating</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80"
                    alt="Featured destination"
                    className="h-80 w-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=400&q=80"
                    alt="Destination 2"
                    className="h-48 w-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=400&q=80"
                    alt="Destination 3"
                    className="h-48 w-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-6 shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="rounded-full bg-[#FFC700]/20 p-3">
                    <Shield size={24} className="text-[#FFC700]" />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">100% Secure</div>
                    <div className="text-sm text-gray-600">
                      Protected Bookings
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <hr className="my-0 border-gray-100" />

      <section className="max-w-7xl mx-auto py-24 px-4 bg-gradient-to-b from-white to-gray-50/50">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-extrabold text-[#4A5568] mb-4">
            Curated Escapes
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover handpicked journeys that blend adventure, luxury, and
            culture.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trips.map((trip, index) => (
            <UniformGridCard key={trip.id} trip={trip} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/packages"
            className="inline-flex items-center px-10 py-3 bg-gradient-to-r from-[#4A5568] to-gray-800 text-white font-bold rounded-xl text-md shadow-lg transition-all duration-300 hover:from-[#FFC700] hover:to-yellow-400 hover:text-[#4A5568] transform hover:scale-105"
          >
            Discover All <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>

      <hr className="my-0 border-gray-100" />

      <section className="py-24 bg-[#4A5568]">
        <h2 className="text-5xl font-extrabold text-white mb-16 text-center">
          💰 Exclusive Offers & Deals
        </h2>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.id}
              className="p-8 bg-white rounded-xl shadow-2xl transition-transform duration-300 hover:scale-[1.05] relative overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-[#FFC700] transition-all duration-500 group-hover:h-full group-hover:opacity-10 opacity-100"></div>

              <div className="flex flex-col items-center text-center">
                <div className="p-4 bg-[#FFC700] rounded-full mb-6 shadow-md">
                  <offer.icon className="w-8 h-8 text-[#4A5568]" />
                </div>
                <h3 className="font-extrabold text-2xl text-[#4A5568] mb-2">
                  {offer.title}
                </h3>
                <p className="text-gray-700 text-base mb-8">{offer.subtitle}</p>

                <button className="px-8 py-2 text-sm text-[#4A5568] font-bold bg-[#FFC700] rounded-full hover:bg-yellow-300 transition shadow-md">
                  Claim Offer
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <hr className="my-0 border-gray-100" />

      <section className="max-w-7xl mx-auto py-20 px-4">
        <h2 className="text-4xl font-black text-[#4A5568] mb-16 text-center">
          Why Choose Tripzybee?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              className="group relative p-8 text-center bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 shadow-2xl border border-[#FFC700] cursor-pointer"
              style={{ borderStyle: "dashed" }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="absolute inset-0 rounded-xl border-4 border-[#FFC700] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ borderStyle: "dashed" }}
              />

              <div className="bg-[#4A5568] p-4 inline-block rounded-full mb-6 relative z-10">
                <feature.icon className="w-8 h-8 text-[#FFC700]" />
              </div>
              <h3 className="font-extrabold text-xl text-[#4A5568] mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <hr className="my-0 border-gray-100" />

      <section className="max-w-7xl mx-auto py-24 px-4 bg-[#F7F7F7] rounded-3xl shadow-inner my-10">
        <h2 className="text-5xl font-extrabold text-[#4A5568] mb-16 text-center">
          What Our Travelers Say
        </h2>
        <div className="relative px-10">
          <Slider {...sliderSettings}>
            {testimonials.map((test) => (
              <div key={test.id} className="p-4">
                <motion.div
                  className="bg-white rounded-lg p-8 shadow-md border-t-4 border-[#FFC700] min-h-[220px] transition-all duration-300 hover:shadow-xl"
                  whileHover={{ y: -5 }}
                >
                  <p className="text-gray-700 italic leading-relaxed text-md mb-6">
                    "{test.feedback}"
                  </p>
                  <div className="flex items-center">
                    <img
                      src={test.image}
                      alt={test.name}
                      className="w-12 h-12 rounded-full object-cover mr-4 ring-2 ring-[#FFC700]/50"
                    />
                    <div>
                      <p className="font-bold text-[#4A5568] text-lg">
                        {test.name}
                      </p>
                      <div className="flex text-[#FFC700] text-xs">
                        {Array(5)
                          .fill()
                          .map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-[#FFC700]" />
                          ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      <hr className="my-0 border-gray-100" />

      <section className="max-w-4xl mx-auto py-24 px-4">
        <h2 className="text-5xl font-extrabold text-[#4A5568] mb-12 text-center">
          ❓ Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <FAQItem
              key={faq.id}
              faq={faq}
              isOpen={openFAQId === faq.id}
              toggleFAQ={() => toggleFAQ(faq.id)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
