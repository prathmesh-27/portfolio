import { Element } from "react-scroll";
import { socialprofils } from "../../data/info";
import { useState } from "react";
import emailjs from '@emailjs/browser';
import { theme } from "../../data/theme";
import TitleComponent from "../helper_components/title_component";

const Contact = () => {
    const initialState = {
        email: "",
        name: "",
        message: "",
        loading: false,
        show: false,
        alertmessage: "",
        variant: "success",
    };

    const [formData, setFormdata] = useState(initialState);

    // repeated styles
    const sectionWrap =
        "relative min-h-screen scroll-mt-24 pb-28 flex items-center mx-2 sm:mx-6 md:mx-10";

    const card =
        "mx-auto w-full max-w-4xl rounded-2xl border border-white/15 bg-white/5 p-6 shadow-lg backdrop-blur-md md:p-10";

    const handleSubmit = (e) => {
        e.preventDefault();

        setFormdata((prev) => ({
            ...prev,
            loading: true,
            show: false,
            alertmessage: "",
        }));

        const templateParams = {
            title: "Message from portfolio",
            name: formData.name,
            email: formData.email,
            message: formData.message,
            time: new Date().toLocaleString(),
        };

        emailjs.send(
            process.env.REACT_APP_SERVICE_ID,
            process.env.REACT_APP_TEMPLATE_ID,
            templateParams,
            { publicKey: process.env.REACT_APP_PUBLIC_KEY }
        ).then(() => {
            setFormdata({
                ...initialState,
                show: true,
                variant: "success",
                alertmessage: "Success! Thank you for your message.",
            });
        })
            .catch((error) => {
                setFormdata((prev) => ({
                    ...prev,
                    loading: false,
                    show: true,
                    variant: "danger",
                    alertmessage: `Failed to send! ${error?.text || ""}`,
                }));
            });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormdata((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const closeAlert = () => {
        setFormdata((prev) => ({
            ...prev,
            show: false,
        }));
    };

    return (
        <Element name="contact" id="contact" className={sectionWrap}>
            <div className="mx-auto w-full max-w-6xl px-4">
                {/* Heading */}
                <div className="mb-10 text-center">
                    <TitleComponent
                        title={
                            <>
                                Contact{" "}
                                <span className={theme.gradients.primaryText}>Me</span>
                            </>
                        }
                    />
                    <p className="mt-3 text-xs text-gray-400 md:text-base">
                        {socialprofils.mail}
                    </p>
                </div>

                {/* Card */}
                <div className={card}>
                    {/* Small Title */}
                    <div className="text-center">
                        <h3 className="text-xl font-medium text-white md:text-2xl">
                            Ready to Start Your Project?
                        </h3>
                        <p className="mx-auto mt-3 max-w-2xl text-xs text-gray-400 md:text-base">
                            Let&apos;s discuss how I can help bring your ideas to life with clean
                            code, modern design, and scalable solutions.
                        </p>
                    </div>

                    {/* Alert */}
                    {formData.show && (
                        <div
                            className={`mt-6 rounded-xl border px-4 py-3 text-sm ${formData.variant === "success"
                                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-200"
                                : "border-red-500/30 bg-red-500/10 text-red-200"
                                }`}
                        >
                            <div className="flex items-start justify-between gap-4">
                                <p className="m-0">{formData.alertmessage}</p>

                                <button
                                    type="button"
                                    onClick={closeAlert}
                                    className="text-white/70 hover:text-white"
                                    aria-label="Close alert"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="mt-8 space-y-4">
                        {/* Name + Email */}
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <input
                                className={`w-full ${theme.inputFields.primary}`}
                                id="name"
                                name="name"
                                placeholder="Name"
                                value={formData.name}
                                type="text"
                                required
                                onChange={handleChange}
                            />

                            <input
                                className={`w-full ${theme.inputFields.primary}`}
                                id="email"
                                name="email"
                                placeholder="Email"
                                type="email"
                                value={formData.email}
                                required
                                onChange={handleChange}
                            />
                        </div>

                        {/* Message */}
                        <textarea
                            className={`w-full resize-none ${theme.inputFields.primary}`}
                            id="message"
                            name="message"
                            placeholder="Message"
                            rows={6}
                            value={formData.message}
                            onChange={handleChange}
                            required
                        />

                        {/* Button */}
                        <div className="flex justify-center pt-2">
                            <button
                                className={`w-full max-w-sm px-4 py-4 ${theme.buttons.primary} disabled:opacity-60 disabled:cursor-not-allowed`}
                                type="submit"
                                disabled={formData.loading}
                            >
                                {formData.loading ? "Sending..." : "Send"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </Element>
    );
};

export default Contact;
