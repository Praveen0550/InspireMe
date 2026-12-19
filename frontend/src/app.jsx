
import { useState, useEffect } from "react";
import "./App.css";

function App() {
    // Review popup states
    const [showReviewButton, setShowReviewButton] = useState(false);
    const [showReviewPopup, setShowReviewPopup] = useState(false);

    const [name, setName] = useState("");
    const [rating, setRating] = useState(5);
    const [review, setReview] = useState("");

    const [submitting, setSubmitting] = useState(false);
    const [reviewMessage, setReviewMessage] = useState("");
    const [reviewSuccess, setReviewSuccess] = useState(false);

    // Render backend URL
    const API_URL = import.meta.env.VITE_API_URL;

    // Quote generator states
    const [quote, setQuote] = useState("");
    const [author, setAuthor] = useState("");
    const [loading, setLoading] = useState(false);

    // Show review button after 3 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowReviewButton(true);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    // Fetch motivational quote
    async function handleClick() {
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/message`);

            if (!response.ok) {
                throw new Error("Request failed");
            }

            const data = await response.json();

            setQuote(data.quote);
            setAuthor(data.author);

        } catch (error) {
            setQuote("Unable to load quote. Please try again.");
            setAuthor("");
        } finally {
            setLoading(false);
        }
    }

    // Submit visitor review
    async function handleReviewSubmit(event) {
        event.preventDefault();

        setSubmitting(true);
        setReviewMessage("");
        setReviewSuccess(false);

        try {
            const response = await fetch(`${API_URL}/review`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    rating,
                    review
                })
            });

            const responseText = await response.text();

            let data = {};

            try {
                data = responseText ? JSON.parse(responseText) : {};
            } catch {
                throw new Error("Backend returned an invalid response.");
            }

            if (!response.ok) {
                throw new Error(data.message || `Request failed: ${response.status}`);
            }

            setReviewSuccess(true);
            setReviewMessage("Thank you! Your review was submitted.");

            setName("");
            setRating(5);
            setReview("");

        } catch (error) {
            console.error("Review error:", error);
            setReviewSuccess(false);
            setReviewMessage(error.message || "Unable to submit review.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="container">

            {/* Review button */}
            {showReviewButton && (
                <button
                    className="review-open-button"
                    onClick={() => setShowReviewPopup(true)}
                >
                    ⭐ Give Your Review
                </button>
            )}

            {/* Review popup */}
            {showReviewPopup && (
                <div className="review-overlay">
                    <div className="review-popup">

                        <button
                            className="review-close"
                            onClick={() => setShowReviewPopup(false)}
                        >
                            ×
                        </button>

                        <h2>⭐ Share Your Experience</h2>
                        <p>We would love to hear your feedback!</p>

                        <form onSubmit={handleReviewSubmit}>

                            <label>Your Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your name"
                                maxLength={80}
                                required
                            />

                            <label>Your Rating</label>
                            <select
                                value={rating}
                                onChange={(e) => setRating(Number(e.target.value))}
                            >
                                <option value={5}>⭐⭐⭐⭐⭐ Excellent</option>
                                <option value={4}>⭐⭐⭐⭐ Very Good</option>
                                <option value={3}>⭐⭐⭐ Good</option>
                                <option value={2}>⭐⭐ Fair</option>
                                <option value={1}>⭐ Poor</option>
                            </select>

                            <label>Your Review</label>
                            <textarea
                                value={review}
                                onChange={(e) => setReview(e.target.value)}
                                placeholder="Write your feedback..."
                                rows={4}
                                maxLength={1000}
                                required
                            />

                            <button
                                type="submit"
                                className="submit-review-button"
                                disabled={submitting}
                            >
                                {submitting ? "Submitting..." : "Submit Review"}
                            </button>

                            {reviewMessage && (
                                <p className={reviewSuccess ? "review-message success" : "review-message error"}>
                                    {reviewMessage}
                                </p>
                            )}

                        </form>
                    </div>
                </div>
            )}

            {/* Existing quote generator */}
            <div className="quote-card">

                <h1>✨ Motivational Quotes Generator</h1>

                <p className="subtitle">
                    A little motivation to brighten your day!
                </p>

                <button
                    className="quote-button"
                    onClick={handleClick}
                    disabled={loading}
                >
                    {loading ? "Loading..." : "Get Motivational Quote"}
                </button>

                {quote && (
                    <div className="quote-box">
                        <h2 className="quote-text">
                            "{quote}"
                        </h2>

                        {author && (
                            <p className="author">
                                - {author}
                            </p>
                        )}
                    </div>
                )}

            </div>
        </div>
    );
}

export default App;
