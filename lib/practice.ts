export const questions = [
  {
    prompt:
      "Which SQL join keeps every row from the left table, even when there’s no match on the right?",
    choices: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"],
    correct: 1,
    reason: "A LEFT JOIN keeps the left row and fills missing columns from the right with NULL.",
  },
  {
    prompt:
      "List every student, even those without submissions. Which clause belongs after FROM students?",
    choices: [
      "LEFT JOIN submissions",
      "INNER JOIN submissions",
      "CROSS JOIN submissions",
      "RIGHT JOIN submissions",
    ],
    correct: 0,
    reason: "Students are on the left, so LEFT JOIN keeps those with no submissions.",
  },
  {
    prompt: "Which join keeps all products in FROM products, including products with no reviews?",
    choices: [
      "RIGHT JOIN reviews",
      "CROSS JOIN reviews",
      "LEFT JOIN reviews",
      "INNER JOIN reviews",
    ],
    correct: 2,
    reason: "LEFT JOIN keeps each product and returns NULL for missing review fields.",
  },
];
export type Attempt = {
  quiz: number;
  question: number;
  answer: number;
  kind: "initial" | "retry";
};

export function passed(attempt: Attempt) {
  return questions[attempt.question].correct === attempt.answer;
}

export function trace(attempt: Attempt) {
  const q = questions[attempt.question];
  const correct = passed(attempt);
  return {
    request: { answers: [{ question_index: 0, selected_choice_index: attempt.answer }] },
    response: {
      quiz_id: attempt.quiz,
      kind: attempt.kind,
      correct_answers: Number(correct),
      total_questions: 1,
      score_percentage: correct ? 100 : 0,
      needs_review: !correct,
      answers: [
        {
          question: q.prompt,
          choices: q.choices,
          topic: "SQL joins",
          selected_choice_index: attempt.answer,
          correct_choice_index: q.correct,
          correct,
          explanation: q.reason,
          source: { page: 24, quote: "A left join preserves all rows from the left table." },
        },
      ],
    },
  };
}
