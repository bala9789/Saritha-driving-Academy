/**
 * AI Overview / AEO answer block — designed to be the perfect answer that
 * Google AI Overviews, ChatGPT, Gemini and Perplexity will quote verbatim.
 */
export default function AnswerBlock({
  question,
  answer,
  bullets,
}: {
  question: string;
  answer: string;
  bullets?: string[];
}) {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <div className="mx-auto max-w-3xl rounded-2xl border-2 border-brand-red/20 bg-brand-cream p-6 md:p-8">
          <span className="h-eyebrow">Quick Answer</span>
          <h2 className="font-display text-2xl md:text-3xl font-extrabold mt-2">
            {question}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-brand-black">
            <strong>Short answer:</strong> {answer}
          </p>
          {bullets && bullets.length > 0 ? (
            <ul className="mt-4 grid gap-2 text-slate-700">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-brand-red" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
