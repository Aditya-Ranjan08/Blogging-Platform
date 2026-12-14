import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { LuArrowRight, LuAtSign, LuFeather, LuMapPin, LuMessageCircle, LuPhone, LuSend, LuSparkles } from "react-icons/lu";

function Contact() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      access_key: "518f2f5f-9492-486d-a0a8-cc9c4b58911b",
      name: data.username,
      email: data.email,
      message: data.message,
    };
    try {
      const response = await axios.post("https://api.web3forms.com/submit", userInfo);
      if (!response.data?.success) throw new Error(response.data?.message || "Message could not be sent");
      toast.success("Message sent successfully");
      reset();
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "An error occurred");
    }
  };

  return (
    <main className="contact-page">
      <section className="contact-hero"><div className="contact-hero-inner"><span className="contact-eyebrow"><LuSparkles size={15} /> WE’RE ALL EARS</span><h1>Let’s start a<br /><em>conversation.</em></h1><p>Have a story idea, a question, or just want to say hello? We would love to hear from you.</p><div className="contact-hero-mark"><LuMessageCircle size={28} /></div><span className="contact-hero-orbit" /></div></section>

      <section className="contact-layout">
        <div className="contact-info-panel"><span className="contact-info-eyebrow"><LuFeather size={15} /> A NOTE, A HELLO, AN IDEA</span><h2>Good things begin<br />with a message.</h2><p>Use the form or reach out directly. We’ll get back to you as soon as we can.</p><div className="contact-info-list"><a href="mailto:adityaranjan9628@gmail.com" className="contact-info-item"><span><LuAtSign size={18} /></span><div><small>EMAIL US</small><strong>adityaranjan9628@gmail.com</strong></div><LuArrowRight size={15} /></a><a href="tel:+919876543210" className="contact-info-item"><span><LuPhone size={18} /></span><div><small>GIVE US A CALL</small><strong>+91 98765 43210</strong></div><LuArrowRight size={15} /></a><div className="contact-info-item"><span><LuMapPin size={18} /></span><div><small>FIND US</small><strong>Lucknow, India</strong></div></div></div><div className="contact-info-note">A thoughtful community is built one conversation at a time.</div></div>

        <div className="contact-form-panel"><div className="contact-form-heading"><span>WRITE TO US</span><h2>Send a message</h2><p>We usually reply within a couple of working days.</p></div><form onSubmit={handleSubmit(onSubmit)} className="contact-form">
          <div className="contact-field"><label htmlFor="contact-name">Your name</label><input id="contact-name" type="text" placeholder="How should we call you?" autoComplete="name" aria-invalid={Boolean(errors.username)} {...register("username", { required: "Please enter your name" })} />{errors.username && <small className="contact-error">{errors.username.message}</small>}</div>
          <div className="contact-field"><label htmlFor="contact-email">Email address</label><input id="contact-email" type="email" placeholder="you@example.com" autoComplete="email" aria-invalid={Boolean(errors.email)} {...register("email", { required: "Please enter your email", pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" } })} />{errors.email && <small className="contact-error">{errors.email.message}</small>}</div>
          <div className="contact-field"><label htmlFor="contact-message">Your message</label><textarea id="contact-message" rows="5" placeholder="Tell us what’s on your mind…" aria-invalid={Boolean(errors.message)} {...register("message", { required: "Please write a message", minLength: { value: 10, message: "Please add a little more detail" } })} />{errors.message && <small className="contact-error">{errors.message.message}</small>}</div>
          <button type="submit" className="contact-submit" disabled={isSubmitting}>{isSubmitting ? "Sending your note…" : "Send your message"}<LuSend size={16} /></button>
          <p className="contact-form-footnote">Your details are only used to reply to your message.</p>
        </form></div>
      </section>
    </main>
  );
}

export default Contact;
