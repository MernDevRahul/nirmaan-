"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";

const FormArea = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!/^\d{10}$/.test(formData.phone)) {
            toast.error("Phone number must be exactly 10 digits.");
            return;
        }

        try {
            setLoading(true);

            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            toast.success(data.message);

            if (data.success) {
                setFormData({
                    name: "",
                    email: "",
                    phone: "",
                    subject: "",
                    message: "",
                });
            }

        } catch (error) {
            console.log(error);
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <div className="row">

                    <div className="col-md-6 mb-25">
                        <div className="contact__form-area-item">
                            <input
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="col-md-6 md-mb-25">
                        <div className="contact__form-area-item">
                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                required
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="col-md-6 mb-25">
                        <div className="contact__form-area-item">
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                required
                                pattern="\d{10}"
                                title="Phone number must be exactly 10 digits"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="col-md-6 mb-25">
                        <div className="contact__form-area-item">
                            <input
                                type="text"
                                name="subject"
                                placeholder="Subject"
                                value={formData.subject}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="col-md-12 mb-25">
                        <div className="contact__form-area-item">
                            <textarea
                                name="message"
                                placeholder="Message"
                                value={formData.message}
                                onChange={handleChange}
                            ></textarea>
                        </div>
                    </div>

                    <div className="col-md-12">
                        <div className="contact__form-area-item">
                            <button
                                className="build_button"
                                type="submit"
                                disabled={loading}
                            >
                                {
                                    loading
                                        ? "Sending..."
                                        : "Submit Message"
                                }

                                <i className="flaticon-right-up"></i>
                            </button>
                        </div>
                    </div>

                </div>
            </form>
        </>
    );
};

export default FormArea;