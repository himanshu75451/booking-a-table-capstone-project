import { useState } from "react";
import { Hero } from "@/components/layout/Hero";
import restaurantImage from "@/assets/images/restaurant.avif";

export const BookingForm = () => {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        adults: "2",
        date: "",
        time: "18:00",
        specialRequest: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Reservation submitted successfully!");
        setFormData({
            name: "",
            phone: "",
            adults: "2",
            date: "",
            time: "18:00",
            specialRequest: "",
        });
    };

    return (
        <>
            <Hero
                title="Reserve Your Table"
                description="Experience our award-winning menu. Book early to secure your spot for an unforgettable evening at Little Lemon."
                image={restaurantImage}
                imageAlt="Little Lemon Restaurant Interior"
                showButton={false}
            />
            <main className="flex flex-col items-center px-5 my-20 gap-8 max-w-content mx-auto w-full">
                <div className="text-center space-y-4">
                    <h2 className="text-5xl md:text-6xl font-display text-primary-900">
                        Make a Reservation
                    </h2>
                    <p className="text-lg text-primary-700 max-w-2xl mx-auto font-primary">
                        Join us for an unforgettable dining experience. Please
                        fill out the form below to secure your table.
                    </p>
                </div>

                <section className="w-full max-w-3xl bg-white shadow-xl rounded-3xl p-8 md:p-12 border border-primary-100">
                    <form
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-6"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Name Input */}
                            <div className="flex flex-col gap-2">
                                <label
                                    htmlFor="name"
                                    className="text-sm font-bold text-primary-900 font-primary uppercase tracking-wider"
                                >
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-primary-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-300 font-primary"
                                    placeholder="John Doe"
                                />
                            </div>

                            {/* Phone Input */}
                            <div className="flex flex-col gap-2">
                                <label
                                    htmlFor="phone"
                                    className="text-sm font-bold text-primary-900 font-primary uppercase tracking-wider"
                                >
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-primary-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-300 font-primary"
                                    placeholder="(555) 123-4567"
                                />
                            </div>

                            {/* Date Input */}
                            <div className="flex flex-col gap-2">
                                <label
                                    htmlFor="date"
                                    className="text-sm font-bold text-primary-900 font-primary uppercase tracking-wider"
                                >
                                    Date
                                </label>
                                <input
                                    type="date"
                                    id="date"
                                    name="date"
                                    value={formData.date}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-primary-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-300 font-primary text-primary-800"
                                />
                            </div>

                            {/* Time Input */}
                            <div className="flex flex-col gap-2">
                                <label
                                    htmlFor="time"
                                    className="text-sm font-bold text-primary-900 font-primary uppercase tracking-wider"
                                >
                                    Time
                                </label>
                                <input
                                    type="time"
                                    id="time"
                                    name="time"
                                    value={formData.time}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-primary-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-300 font-primary text-primary-800"
                                />
                            </div>

                            {/* Adults Input */}
                            <div className="flex flex-col gap-2 md:col-span-2">
                                <label
                                    htmlFor="adults"
                                    className="text-sm font-bold text-primary-900 font-primary uppercase tracking-wider"
                                >
                                    Number of Diners
                                </label>
                                <select
                                    id="adults"
                                    name="adults"
                                    value={formData.adults}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-primary-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-300 font-primary appearance-none cursor-pointer"
                                >
                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(
                                        (num) => (
                                            <option key={num} value={num}>
                                                {num}{" "}
                                                {num === 1
                                                    ? "Person"
                                                    : "People"}
                                            </option>
                                        ),
                                    )}
                                    <option value="11+">More than 10</option>
                                </select>
                            </div>

                            {/* Special Request */}
                            <div className="flex flex-col gap-2 md:col-span-2">
                                <label
                                    htmlFor="specialRequest"
                                    className="text-sm font-bold text-primary-900 font-primary uppercase tracking-wider"
                                >
                                    Special Requests
                                </label>
                                <textarea
                                    id="specialRequest"
                                    name="specialRequest"
                                    value={formData.specialRequest}
                                    onChange={handleChange}
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-xl border border-primary-200 bg-primary-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-300 font-primary resize-none"
                                    placeholder="Any allergies, special occasions, or seating preferences?"
                                ></textarea>
                            </div>
                        </div>

                        <div className="mt-4">
                            <button
                                type="submit"
                                className="w-full bg-accent-500 hover:bg-accent-600 text-primary-950 font-bold font-primary text-lg py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 ease-in-out cursor-pointer"
                            >
                                Confirm Reservation
                            </button>
                        </div>
                    </form>
                </section>
            </main>
        </>
    );
};
