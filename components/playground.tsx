"use client";
import { useRef, useState } from "react";
import { ArrowRight, Check, Database, Monitor, RotateCcw, Server, X } from "lucide-react";
import { type Attempt, questions, passed, trace } from "@/lib/practice";

export default function Playground() {
  const [history, setHistory] = useState<Attempt[]>([]);
  const [answer, setAnswer] = useState<number | null>(null);
  const [view, setView] = useState<"request" | "response">("request");
  const [inspecting, setInspecting] = useState(0);
  const [result, setResult] = useState<Attempt | null>(null);
  const [index, setIndex] = useState(0);
  const question = questions[index];
  const current = history[inspecting];
  const heading = useRef<HTMLLegendElement>(null);
  const flow = [
    ["Browser", Monitor],
    ["FastAPI", Server],
    ["PostgreSQL", Database],
  ] as const;

  function submit() {
    if (result || answer === null) return;
    const item: Attempt = {
      question: index,
      quiz: 41 + history.length,
      answer,
      kind: history.length ? "retry" : "initial",
    };
    setHistory([...history, item]);
    setResult(item);
    setInspecting(history.length);
    setView("response");
  }

  function restart(reset: boolean) {
    setIndex(reset ? 0 : (index + 1) % questions.length);
    setAnswer(null);
    setInspecting(reset ? 0 : history.length);
    setView("request");
    setResult(null);
    if (reset) setHistory([]);
    requestAnimationFrame(() => heading.current?.focus());
  }

  return (
    <section className="section wrap" id="playground">
      <span className="section-light" aria-hidden="true" />
      <div data-reveal>
        <span className="eyebrow micro">StudyPilot demo</span>
        <h2>
          Backend playground<span>.</span>
        </h2>
        <p className="lead">
          Answer a SQL question and inspect the API exchange. This simulation runs in your browser
          with sample data.
        </p>
      </div>
      <div className="flow" key={history.length} data-running={!!history.length}>
        {flow.map(([label, Icon]) => (
          <div key={label}>
            <Icon size={19} />
            {label}
          </div>
        ))}
      </div>
      <div className="lab" data-reveal>
        <div className="question">
          <div className="flex items-center justify-between">
            <span className="micro">
              SQL joins &nbsp; / &nbsp; Attempt {result ? history.length : history.length + 1}
            </span>
            <button
              className="reset"
              onClick={() => restart(true)}
              disabled={!history.length && answer === null}
            >
              <RotateCcw size={14} />
              Reset
            </button>
          </div>
          <fieldset>
            <legend ref={heading} tabIndex={-1}>
              {question.prompt}
            </legend>
            {question.choices.map((choice, i) => (
              <label
                key={choice}
                className={
                  result && i === question.correct
                    ? "right"
                    : answer === i
                      ? result
                        ? "wrong"
                        : "picked"
                      : ""
                }
              >
                <input
                  type="radio"
                  name="answer"
                  checked={answer === i}
                  disabled={!!result}
                  onChange={() => setAnswer(i)}
                />
                <span>{choice}</span>
                {result && i === question.correct && <Check size={18} />}
                {result && answer === i && i !== question.correct && <X size={18} />}
              </label>
            ))}
          </fieldset>
          <div role="status">
            {result && (
              <p className="feedback">
                <b>{passed(result) ? "Correct. " : "Needs review. "}</b>
                {question.reason}
              </p>
            )}
          </div>
          {!result ? (
            <button className="button primary" disabled={answer === null} onClick={submit}>
              Submit answer <ArrowRight size={17} />
            </button>
          ) : (
            <button className="button primary" onClick={() => restart(passed(result))}>
              {passed(result) ? "Start over" : "Retry concept"}
              <RotateCcw size={16} />
            </button>
          )}
        </div>
        <div className="trace">
          <div className="trace-tabs">
            {(["request", "response"] as const).map((tab) => (
              <button key={tab} aria-pressed={view === tab} onClick={() => setView(tab)}>
                {tab}
              </button>
            ))}
            {current && <span>Attempt {inspecting + 1}</span>}
          </div>
          <div className="path">
            <b>POST</b> /study/quizzes/{current?.quiz ?? 41 + history.length}/submit
          </div>
          <pre tabIndex={0} key={view + inspecting} aria-label={"Sample " + view}>
            {current
              ? JSON.stringify(trace(current)[view], null, 2)
              : view === "request" && answer !== null
                ? JSON.stringify(
                    { answers: [{ question_index: 0, selected_choice_index: answer }] },
                    null,
                    2,
                  )
                : view === "request"
                  ? "Select an answer to preview the request."
                  : "Submit an answer to see the response."}
          </pre>
          <h3 className="micro">Attempt history</h3>
          {!history.length && <p>Your attempts will appear here.</p>}
          <div className="history">
            {history.map((item, i) => (
              <button
                key={item.quiz}
                aria-pressed={i === inspecting}
                onClick={() => setInspecting(i)}
              >
                <span>
                  #{i + 1} &nbsp; {item.kind === "initial" ? "Initial quiz" : "Retry"}
                </span>
                <span>{passed(item) ? "Correct" : "Needs review"}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
