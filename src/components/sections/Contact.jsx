import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { FiSend, FiMapPin, FiPhone, FiMail, FiGithub } from 'react-icons/fi';

const Contact = () => {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs.sendForm(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
      formRef.current,
      process.env.NEXT_PUBLIC_EMAILJS_USER_ID
    )
    .then((result) => {
      setSubmitMessage({
        type: 'success',
        text: 'Message sent successfully! I will get back to you soon.'
      });
      setFormData({ name: '', email: '', message: '' });
    }, (error) => {
      setSubmitMessage({
        type: 'error',
        text: 'Failed to send message. Please try again later.'
      });
    })
    .finally(() => {
      setIsSubmitting(false);
      setTimeout(() => setSubmitMessage(null), 5000);
    });
  };

  return (
    <section id="contact" className="py-20 bg-[#0a192f] text-white">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16"
        >
          <span className="text-[#64ffda]">05.</span> Get In Touch
        </motion.h2>

        <div className="flex flex-col md:flex-row gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <div className="bg-[#112240] p-8 rounded-lg">
              <h3 className="text-2xl font-bold mb-6 text-[#64ffda]">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="text-[#64ffda] mt-1">
                    <FiMapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Location</h4>
                    <p className="text-gray-300">Shikrapur, Pune, Maharashtra</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-[#64ffda] mt-1">
                    <FiMail size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Email</h4>
                    <a href="mailto:las.tejasnavale10@gmail.com" className="text-gray-300 hover:text-[#64ffda] transition">
                      las.tejasnavale10@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="text-[#64ffda] mt-1">
                    <FiPhone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Phone</h4>
                    <a href="tel:8600194737" className="text-gray-300 hover:text-[#64ffda] transition">
                      +91 8600194737
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <h4 className="text-lg font-bold mb-4">Let's Connect</h4>
                <div className="flex gap-4">
                  {[
                    { icon: 'github', url: 'https://github.com/TejasNavale10' },
                    { icon: 'leetcode', url: 'https://leetcode.com/u/TejasNavale10/' }
                  ].map((social, index) => (
                    <motion.a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ y: -3 }}
                      className="bg-[#0a192f] p-3 rounded-full hover:bg-[#64ffda20] transition"
                    >
                      <span className="sr-only">{social.icon}</span>
                      {/* Replace with actual icons */}
                      {social.icon === 'github' ? (
                        <FiGithub size={20} />
                      ) : (
                        <span className="text-white">LC</span>
                      )}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <form ref={formRef} onSubmit={handleSubmit} className="bg-[#112240] p-8 rounded-lg">
              <div className="mb-6">
                <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#0a192f] border border-[#233554] rounded-md focus:outline-none focus:ring-2 focus:ring-[#64ffda]"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#0a192f] border border-[#233554] rounded-md focus:outline-none focus:ring-2 focus:ring-[#64ffda]"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#0a192f] border border-[#233554] rounded-md focus:outline-none focus:ring-2 focus:ring-[#64ffda]"
                ></textarea>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center px-6 py-3 bg-transparent border border-[#64ffda] text-[#64ffda] rounded-md hover:bg-[#64ffda20] transition"
              >
                <FiSend className="mr-2" />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </motion.button>

              {submitMessage && (
                <div className={`mt-4 p-3 rounded-md ${submitMessage.type === 'success' ? 'bg-green-900 text-green-100' : 'bg-red-900 text-red-100'}`}>
                  {submitMessage.text}
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;