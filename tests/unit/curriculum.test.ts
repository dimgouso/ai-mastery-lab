import { describe, expect, it } from 'vitest'
import { courses, scoreQuiz } from '../../src/curriculum'

describe('curriculum', () => {
  it('contains six modules, two free, with 18 lessons and 30 valid questions', () => {
    expect(courses).toHaveLength(6)
    expect(courses.filter(course => !course.pro)).toHaveLength(2)
    expect(courses.flatMap(course => course.lessons)).toHaveLength(18)
    const questions = courses.flatMap(course => course.questions)
    expect(questions).toHaveLength(30)
    expect(new Set(questions.map(question => question.prompt)).size).toBe(30)
    questions.forEach(question => {
      expect(question.choices[question.correct]).toBeTruthy()
      expect(new Set(question.choices).size).toBe(3)
      expect(question.explanation).not.toBe('')
    })
  })
  it('requires at least 80% and an answer to each question', () => {
    const questions = courses[0].questions
    const four = Object.fromEntries(questions.slice(0, 4).map((question, index) => [index, question.correct]))
    expect(scoreQuiz(questions, four)).toEqual({ answered: 4, correct: 4, passed: false })
    expect(scoreQuiz(questions, { ...four, 4: (questions[4].correct + 1) % 3 })).toEqual({ answered: 5, correct: 4, passed: true })
    expect(scoreQuiz(questions, { ...four, 0: -1, 4: 99 })).toEqual({ answered: 3, correct: 3, passed: false })
  })
})
