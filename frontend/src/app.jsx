import { useState } from "react";
import "./App.css";

function App() {

    const [quote, setQuote] = useState("");
    const [author, setAuthor] = useState("");
    const [loading, setLoading] = useState(false);
    const API_URL = import.meta.env.VITE_API_URL;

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

    return (
        <div className="container">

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
