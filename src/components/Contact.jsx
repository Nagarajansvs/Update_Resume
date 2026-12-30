import { useState } from "react";
import KineticText from "./KineticText.jsx";
import { profile } from "../data.js";

const EMPTY_FORM = { name: "", email: "", message: "", website: "" };

// Posts the form to /api/contact (api/contact.js), which sends the email
// over SMTP with Nodemailer.
export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        throw new Error(result.error || "Could not send your message.");
      }
      setForm(EMPTY_FORM);
      setStatus("sent");
    } catch (err) {
      setError(
        err instanceof TypeError ? "Could not send your message." : err.message,
      );
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="reveal">
          <div className="row g-5">
            <div className="col-lg-5">
              <h2 className="contact-title">
                <KineticText text="Let’s build something together." />
              </h2>
              <p className="contact-text">
                I’m open to full-time roles, freelance projects and
                collaborations. Drop a message — I usually reply within a day.
              </p>

              <div className="contact-links">
                <a href={`mailto:${profile.email}`}>
                  <i className="bi bi-envelope" />
                  <span>{profile.email}</span>
                </a>
                <a href={`tel:${profile.phoneRaw}`}>
                  <i className="bi bi-telephone" />
                  <span>{profile.phone}</span>
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <i className="bi bi-linkedin" />
                  <span>nagarajan-v</span>
                </a>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="service fx-card reveal is-visible">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="name" className="form-label">
                        Your name
                      </label>
                      <input
                        id="name"
                        name="name"
                        className="form-control"
                        required
                        maxLength={100}
                        disabled={status === "sending"}
                        value={form.name}
                        onChange={update}
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label">
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className="form-control"
                        required
                        maxLength={200}
                        disabled={status === "sending"}
                        value={form.email}
                        onChange={update}
                      />
                    </div>
                    <div className="col-12">
                      <label htmlFor="message" className="form-label">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        className="form-control"
                        required
                        maxLength={5000}
                        disabled={status === "sending"}
                        value={form.message}
                        onChange={update}
                      />
                    </div>
                    {/* Spam trap: hidden from people, bots fill it in */}
                    <input
                      type="text"
                      name="website"
                      className="d-none"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      value={form.website}
                      onChange={update}
                    />
                    <div className="col-12 d-flex flex-wrap align-items-center justify-content-between gap-3">
                      <button
                        type="submit"
                        className="btn btn-light-pill"
                        disabled={status === "sending"}
                      >
                        {status === "sending" ? "Sending…" : "Send message"}{" "}
                        <i className="bi bi-send ms-2" />
                      </button>
                      <small className="form-note" role="status">
                        {status === "sent" && (
                          <span className="success_message_alert">
                            <i className="bi bi-check-circle me-1" />
                            Message sent. Thank you!
                            {/* Thank you! Your application has been submitted. */}
                          </span>
                        )}
                        {status === "error" && (
                          <>
                            <i className="bi bi-exclamation-circle me-1" />{" "}
                            {error} You can also email{" "}
                            <a href={`mailto:${profile.email}`}>
                              {profile.email}
                            </a>
                            .
                          </>
                        )}
                      </small>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
