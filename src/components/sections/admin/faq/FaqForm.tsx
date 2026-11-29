"use client";

import { useState, type FormEvent } from "react";
import type { FaqItem } from "@/types";

type FaqFormProps = {
  faq: FaqItem | null; // null = tambah baru
  onSave: (values: FaqItem) => void;
  onCancel: () => void;
};

type Errors = Partial<Record<keyof FaqItem, string>>;

const fieldClass =
  "w-full rounded-2xl bg-white/70 px-4 py-3 text-sm outline-none ring-1 ring-black/10 transition placeholder:text-neutral-400 focus:ring-black/40";
const labelClass = "mb-1.5 block text-xs font-medium text-neutral-700";
const errorClass = "mt-1 text-xs text-red-600";

const QUESTION_MAX = 150;
const ANSWER_MAX = 600;

function validate(values: FaqItem): Errors {
  const errors: Errors = {};

  if (values.question.length < 5 || values.question.length > QUESTION_MAX)
    errors.question = `Pertanyaan 5 sampai ${QUESTION_MAX} karakter.`;
  if (values.answer.length < 10 || values.answer.length > ANSWER_MAX)
    errors.answer = `Jawaban 10 sampai ${ANSWER_MAX} karakter.`;

  return errors;
}

export function FaqForm({ faq, onSave, onCancel }: FaqFormProps) {
  const [errors, setErrors] = useState<Errors>({});
  const [questionLength, setQuestionLength] = useState(faq?.question.length ?? 0);
  const [answerLength, setAnswerLength] = useState(faq?.answer.length ?? 0);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const values: FaqItem = {
      question: String(data.get("question") ?? "").trim(),
      answer: String(data.get("answer") ?? "").trim(),
    };

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSave(values);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="question" className={labelClass}>Pertanyaan</label>
        <input
          id="question"
          name="question"
          defaultValue={faq?.question}
          onChange={(event) => setQuestionLength(event.target.value.length)}
          className={fieldClass}
          placeholder="Berapa lama pengerjaan sebuah project?"
        />
        <div className="mt-1 flex justify-between">
          {errors.question ? (
            <p role="alert" className={errorClass.replace("mt-1 ", "")}>{errors.question}</p>
          ) : (
            <span />
          )}
          <span className="text-[0.7rem] tabular-nums text-neutral-400">
            {questionLength}/{QUESTION_MAX}
          </span>
        </div>
      </div>

      <div>
        <label htmlFor="answer" className={labelClass}>Jawaban</label>
        <textarea
          id="answer"
          name="answer"
          rows={5}
          defaultValue={faq?.answer}
          onChange={(event) => setAnswerLength(event.target.value.length)}
          className={`${fieldClass} resize-none`}
          placeholder="Tulis jawaban yang singkat dan jelas"
        />
        <div className="mt-1 flex justify-between">
          {errors.answer ? (
            <p role="alert" className={errorClass.replace("mt-1 ", "")}>{errors.answer}</p>
          ) : (
            <span />
          )}
          <span className="text-[0.7rem] tabular-nums text-neutral-400">
            {answerLength}/{ANSWER_MAX}
          </span>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="rounded-full px-5 py-2.5 text-sm text-neutral-600 transition hover:bg-black/5">
          Batal
        </button>
        <button type="submit" className="rounded-full bg-neutral-950 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800">
          Simpan
        </button>
      </div>
    </form>
  );
}