import { useState } from "react";
import { submitInquiry } from "../services/api.js";

const INITIAL_FORM = {
  name: "",
  email: "",
  inquiryType: "Table Reservation",
  preferredDate: "",
  guests: "2",
  message: "",
};

export default function InquirySection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFeedback(null);
    setSubmitting(true);

    try {
      const result = await submitInquiry({
        ...form,
        guests: Number(form.guests) || 2,
      });
      setFeedback({ type: "success", message: result.message });
      setForm(INITIAL_FORM);
    } catch (err) {
      setFeedback({
        type: "error",
        message: err.message || "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="inquire" className="section section--espresso">
      <div className="container inquiry-grid">
        <div className="inquiry-info">
          <p className="eyebrow eyebrow--light">Tables, Catering &amp; Wholesale</p>
          <h2 className="section-title section-title--light">
            Save a morning table or bring our espresso bar to your event.
          </h2>
          <p className="section-lead section-lead--light">
            Whether you are planning a weekend tasting for six, a pop-up coffee cart for a team
            offsite, or wholesale whole-bean deliveries for your office, send us a note.
          </p>

          <ul className="contact-list">
            <li>
              <span>Email</span>
              <a href="mailto:hello@roastandritual.example">hello@roastandritual.example</a>
            </li>
            <li>
              <span>Phone</span>
              <a href="tel:+15550148290">(555) 014-8290</a>
            </li>
            <li>
              <span>Response Time</span>
              <strong>Within 1 business day</strong>
            </li>
          </ul>
        </div>

        <form className="inquiry-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Full Name
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Maya Lin"
                autoComplete="name"
              />
            </label>
            <label>
              Email Address
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="maya@example.com"
                autoComplete="email"
              />
            </label>
          </div>

          <div className="form-row">
            <label>
              Inquiry Type
              <select name="inquiryType" value={form.inquiryType} onChange={handleChange}>
                <option value="Table Reservation">Table Reservation</option>
                <option value="Private Catering">Private Catering</option>
                <option value="Wholesale Beans">Wholesale Beans</option>
                <option value="General Question">General Question</option>
              </select>
            </label>
            <label>
              Preferred Date
              <input
                type="date"
                name="preferredDate"
                value={form.preferredDate}
                onChange={handleChange}
              />
            </label>
            <label>
              Guests
              <input
                type="number"
                name="guests"
                min="1"
                max="200"
                value={form.guests}
                onChange={handleChange}
              />
            </label>
          </div>

          <label>
            Message
            <textarea
              name="message"
              rows="4"
              required
              minLength={10}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your preferred time, dietary notes, or event details..."
            />
          </label>

          {feedback && (
            <div
              role="status"
              className={`form-alert ${
                feedback.type === "success" ? "form-alert--success" : "form-alert--error"
              }`}
            >
              {feedback.message}
            </div>
          )}

          <button type="submit" className="btn btn--accent btn--full" disabled={submitting}>
            {submitting ? "Sending Inquiry..." : "Send Inquiry"}
          </button>
        </form>
      </div>
    </section>
  );
}
