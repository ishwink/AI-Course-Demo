import { useEffect, useState } from "react";
import "./App.css";
import { supabase } from "./supabaseClient";

// Built-in demo answers, used when Supabase is not set up or cannot be reached.
const FALLBACK_FAQS = [
  {
    id: "order",
    question: "Where is my order?",
    keywords: ["order", "track", "shipment", "delivery"],
    answer:
      "Sample order MC-1042 left the Meadow & Co. workshop on Tuesday and is marked “on the way.” This is demo data, not a real shipment.",
  },
  {
    id: "return",
    question: "How do I return something?",
    keywords: ["return", "refund", "send back"],
    answer:
      "In this demo, returns are accepted within 30 days. A sample return label for order MC-1042 is ready. No real return is created.",
  },
  {
    id: "password",
    question: "I forgot my password.",
    keywords: ["password", "login", "sign in", "log in"],
    answer:
      "A sample reset note would go to priya@example.com. This demo does not send email or change any password.",
  },
];

const STARTER = [
  {
    from: "sahaay",
    text: "Hello, I’m Sahaay. Ask about an order, a return, or a password. Every answer on this page is demo data.",
  },
];

const STOP_WORDS = new Set(["where", "what", "when", "something", "about", "with", "have"]);

// Words to match on: the built-in keywords, or the longer words of a question from Supabase.
function keywordsFor(faq) {
  if (faq.keywords) return faq.keywords;
  return faq.question
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter((word) => word.length >= 4 && !STOP_WORDS.has(word));
}

function replyTo(text, faqs) {
  const question = text.toLowerCase();
  const match =
    faqs.find((faq) => faq.question.toLowerCase() === question) ??
    faqs.find((faq) => keywordsFor(faq).some((word) => question.includes(word)));
  if (match) return match.answer;
  return "I only have sample answers for the questions in the cards above. This is demo data.";
}

export default function App() {
  const [messages, setMessages] = useState(STARTER);
  const [draft, setDraft] = useState("");
  const [faqs, setFaqs] = useState(FALLBACK_FAQS);
  const [source, setSource] = useState(supabase ? "loading" : "fallback");

  useEffect(() => {
    if (!supabase) return;
    let ignore = false;
    supabase
      .from("faq_entries")
      .select("id, question, answer")
      .order("id")
      .then(({ data, error }) => {
        if (ignore) return;
        if (error || !data?.length) {
          if (error) console.warn("Supabase: could not load FAQs.", error.message);
          setSource("fallback");
          return;
        }
        setFaqs(data);
        setSource("supabase");
      });
    return () => {
      ignore = true;
    };
  }, []);

  function send(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((current) => [
      ...current,
      { from: "you", text: trimmed },
      { from: "sahaay", text: replyTo(trimmed, faqs) },
    ]);
    setDraft("");
  }

  function onSubmit(event) {
    event.preventDefault();
    send(draft);
  }

  return (
    <div className="page">
      <header className="top">
        <div>
          <p className="brand">Sahaay</p>
          <p className="tagline">Customer support for Meadow & Co., a made-up shop.</p>
        </div>
        <p className="demo-label">Demo data</p>
      </header>

      <main>
        <section className="faqs" aria-labelledby="faq-heading">
          <h1 id="faq-heading">How can we help?</h1>
          <p className="intro">
            Pick a sample question, or type your own. Nothing here is a live assistant.
          </p>
          <p className="source" aria-live="polite">
            {source === "loading" && "Loading FAQs from Supabase…"}
            {source === "supabase" && "FAQs loaded from Supabase (fictional demo data)."}
            {source === "fallback" && "Showing built-in sample FAQs (Supabase not connected)."}
          </p>
          <ul className="cards">
            {faqs.map((faq) => (
              <li key={faq.id}>
                <button type="button" className="card" onClick={() => send(faq.question)}>
                  <span className="demo-label">Demo data</span>
                  <span className="card-question">{faq.question}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="chat" aria-labelledby="chat-heading">
          <div className="chat-head">
            <h2 id="chat-heading">Chat</h2>
            <p className="demo-label">Demo data</p>
          </div>
          <ol className="transcript" aria-live="polite">
            {messages.map((message, index) => (
              <li key={index} className={message.from === "you" ? "mine" : "theirs"}>
                <span className="who">{message.from === "you" ? "You" : "Sahaay"}</span>
                <p>{message.text}</p>
              </li>
            ))}
          </ol>
          <form onSubmit={onSubmit}>
            <label htmlFor="message">Your message</label>
            <div className="composer">
              <input
                id="message"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ask about an order, a return, or a password"
                autoComplete="off"
              />
              <button type="submit">Send</button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
