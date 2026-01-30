import { useState } from "react";
import "./ContactForm.css";

export default function ContactForm() {
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        query: "",
        message: "",
        consent: false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(form);
    };

    return (
        <div className="contact-page">
            <form className="contact-card" onSubmit={handleSubmit}>
                <h2>Contact Us</h2>

                <div className="row">
                    <div className="field">
                        <label>
                            First Name <span>*</span>
                        </label>
                        <input
                            type="text"
                            name="firstName"
                            value={form.firstName}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="field">
                        <label>
                            Last Name <span>*</span>
                        </label>
                        <input
                            type="text"
                            name="lastName"
                            value={form.lastName}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="field">
                    <label>
                        Email Address <span>*</span>
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                    />
                </div>

                <div className="field">
                    <label>
                        Query Type <span>*</span>
                    </label>

                    <div className="radio-row">
                        <label className="radio-card">
                            <input
                                type="radio"
                                name="query"
                                value="general"
                                checked={form.query === "general"}
                                onChange={handleChange}
                            />
                            <span></span>
                            General Enquiry
                        </label>

                        <label className="radio-card">
                            <input
                                type="radio"
                                name="query"
                                value="support"
                                checked={form.query === "support"}
                                onChange={handleChange}
                            />
                            <span></span>
                            Support Request
                        </label>
                    </div>
                </div>

                <div className="field">
                    <label>
                        Message <span>*</span>
                    </label>
                    <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                    />
                </div>

                <label className="checkbox">
                    <input
                        type="checkbox"
                        name="consent"
                        checked={form.consent}
                        onChange={handleChange}
                    />
                    I consent to being contacted by the team <span>*</span>
                </label>

                <button type="submit" className="submit-btn">
                    Submit
                </button>
            </form>
        </div>
    );
}
