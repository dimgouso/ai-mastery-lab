import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Brain, ChartNoAxesCombined, Check, CircleHelp, Clock3, Crosshair, LockKeyhole, Orbit, Sparkles, SquareTerminal, Target } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useBilling } from './billing'
import { PageTitle } from './components'
import { courses, scoreQuiz, type Course } from './curriculum'
import { readLocal, writeLocal } from './storage'
import { exercises, Practice } from './practice'

const illustrations = [Brain, SquareTerminal, Sparkles, Orbit, ChartNoAxesCombined, Target]
export type CourseProgress = { lessons: number[]; passed: boolean; best: number }
export type Progress = Record<string, CourseProgress>
const emptyProgress: CourseProgress = { lessons: [], passed: false, best: 0 }
export function useProgress(id: string) {
  const storeKey = 'aml:progress:v1:' + id
  const [progress, setProgress] = useState(() => readLocal<Progress>(storeKey, {}))
  function update(courseId: string, updater: (current: CourseProgress) => CourseProgress) {
    setProgress(previous => {
      const next = { ...previous, [courseId]: updater(previous[courseId] ?? emptyProgress) }
      writeLocal(storeKey, next)
      return next
    })
  }
  return { progress, update }
}

function isComplete(course: Course, progress: Progress) {
  return progress[course.id]?.lessons.length === course.lessons.length && progress[course.id]?.passed
}

function CourseIllustration({ course }: { course: Course }) {
  const Icon = illustrations[courses.indexOf(course)]
  return <div className={'course-illustration art-' + course.color} aria-hidden="true">
    <i /><i /><i /><span className="art-cross art-cross-a">+</span><span className="art-cross art-cross-b">+</span>
    <span className="art-point" /><span className="art-chip"><Icon strokeWidth={1.45} /></span>
  </div>
}

function CourseCard({ course, progress, premium }: { course: Course; progress: Progress; premium: boolean }) {
  const locked = course.pro && !premium
  const completed = isComplete(course, progress)
  const done = progress[course.id]?.lessons.length ?? 0
  const action = locked ? 'Preview module' : completed ? 'Review module' : done ? 'Continue module' : 'Start learning'
  return <article className="course-card">
    <div className="course-art">
      <CourseIllustration course={course} />
      <span className={'course-tag ' + (locked ? 'pro-tag' : '')}>{completed ? <><Check size={12} /> Complete</> : locked ? <><LockKeyhole size={12} /> Pro</> : course.pro ? 'Pro access' : 'Free'}</span>
    </div>
    <div className="course-copy">
      <p className="course-category">{course.category}</p>
      <h3><Link to={'/learn/' + course.id}>{course.title}</Link></h3>
      <p>{course.description}</p>
      <div className="course-meta"><span><BookOpen size={14} /> {course.lessons.length} lessons</span><span><Clock3 size={14} /> {course.minutes} min</span>{done > 0 && <span>{done}/{course.lessons.length} read</span>}</div>
      <Link className="course-action" to={'/learn/' + course.id} aria-label={action + ' · ' + course.title}>
        <span>{action}</span>{locked ? <LockKeyhole size={17} /> : <ArrowRight size={18} />}
      </Link>
    </div>
  </article>
}

export function LearningHome({ progress, library = false }: { progress: Progress; library?: boolean }) {
  const { active } = useBilling()
  const [filter, setFilter] = useState('All modules')
  const complete = courses.filter(course => isComplete(course, progress)).length
  const lessons = courses.reduce((sum, course) => sum + (progress[course.id]?.lessons.length ?? 0), 0)
  const next = courses.find(course => (!course.pro || active) && !isComplete(course, progress)) ?? courses[0]
  const filtered = courses.filter(course => filter === 'All modules' || (filter === 'Free' ? !course.pro : course.pro))
  return <>
    {library ? <PageTitle eyebrow="CURRICULUM" title="Course library" description="Browse six modules across AI, statistics, and product analytics." /> :
      <>
        <PageTitle eyebrow="YOUR LEARNING SPACE" title="Learning dashboard" description="Build practical skills in AI, statistics, and product analytics." />
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-art" aria-hidden="true">
            <div className="orbit-rings"><i /><i /><i /><i /><span className="orbit-node node-a" /><span className="orbit-node node-b" /><span className="orbit-node node-c" /><span className="orbit-node node-d" /><span className="orbit-center"><Orbit size={52} strokeWidth={1.15} /></span></div>
            <span className="hero-cross cross-a">+</span><span className="hero-cross cross-b">+</span><span className="hero-cross cross-c">+</span><span className="hero-cross cross-d">+</span>
          </div>
          <div className="hero-content"><p className="hero-label"><span /> THE CORE CURRICULUM</p><h2 id="hero-title">Learn AI by doing.</h2><p>Take short lessons, test your understanding, and put the concepts to work in interactive labs.</p><Link className="button hero-button" to={'/learn/' + next.id}>{lessons ? 'Continue learning' : 'Start learning'} <ArrowRight size={17} /></Link></div>
        </section>
        <section className="progress-strip" aria-label="Learning progress">
          <div className="progress-item"><span className="progress-icon"><BookOpen size={20} /></span><div><strong>{lessons}<span> / 18</span></strong><p>Lessons completed</p></div></div>
          <div className="progress-item"><span className="progress-icon lilac"><Crosshair size={20} /></span><div><strong>{complete}<span> / 6</span></strong><p>Modules completed</p></div></div>
          <div className="progress-item"><span className="progress-icon wheat"><CircleHelp size={20} /></span><div><strong>{courses.filter(course => progress[course.id]?.passed).length}<span> / 6</span></strong><p>Quizzes passed</p></div></div>
        </section>
      </>}
    <section aria-labelledby="path-title">
      <div className="section-heading"><div><h2 id="path-title">{library ? 'Explore modules' : 'Your learning path'}</h2><p>Follow the curriculum or pick a topic to explore.</p></div>
        <div className="segmented" aria-label="Filter modules">{['All modules', 'Free', 'Pro'].map(value => <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}</div>
      </div>
      <div className="course-grid">{filtered.map(course => <CourseCard course={course} key={course.id} progress={progress} premium={active} />)}</div>
    </section>
  </>
}

function Quiz({ course, onFinish }: { course: Course; onFinish: (score: number, passed: boolean) => void }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [finished, setFinished] = useState(false)
  const current = course.questions[index]
  const selected = answers[index]
  const result = scoreQuiz(course.questions, answers)
  if (finished) return <section className="panel lesson-body">
    <p className="eyebrow">QUIZ RESULTS</p><h2>{result.correct} of {course.questions.length} correct</h2>
    <p>{result.passed ? 'You passed. Finish any remaining lessons to complete the module.' : 'You need four correct answers to pass. Review the explanations and try again.'}</p>
    <button className="button primary" onClick={() => { setIndex(0); setAnswers({}); setFinished(false) }}>Retake quiz</button>
  </section>
  return <section className="panel lesson-body">
    <p className="eyebrow">QUESTION {index + 1} OF {course.questions.length}</p><h2>{current.prompt}</h2>
    <div className="quiz-choices" aria-label="Answer options">{current.choices.map((choice, position) => <button key={choice}
      aria-disabled={selected !== undefined} className={selected !== undefined ? position === current.correct ? 'correct' : position === selected ? 'incorrect' : '' : ''}
      onClick={() => { if (selected === undefined) setAnswers({ ...answers, [index]: position }) }}><span>{String.fromCharCode(65 + position)}</span>{choice}</button>)}</div>
    {selected !== undefined && <div className={'notice ' + (selected === current.correct ? 'success' : 'info')} role="status">
      <div><strong>{selected === current.correct ? 'Correct' : 'Review this answer'}</strong><p>{current.explanation}</p></div>
    </div>}
    <button className="button primary" disabled={selected === undefined} onClick={() => {
      if (index + 1 < course.questions.length) setIndex(index + 1)
      else { onFinish(result.correct, result.passed); setFinished(true) }
    }}>{index + 1 < course.questions.length ? 'Next question' : 'See results'} <ArrowRight size={16} /></button>
  </section>
}

function CourseContent({ course, progress, update }: { course: Course; progress: CourseProgress; update: (updater: (previous: CourseProgress) => CourseProgress) => void }) {
  const firstUnread = course.lessons.findIndex((_, index) => !progress.lessons.includes(index))
  const [selected, setSelected] = useState(firstUnread < 0 ? 0 : firstUnread)
  const current = course.lessons[selected]
  const exercise = exercises[course.id]
  return <div className="lesson-layout">
    <aside className="panel lesson-nav" aria-label="Module topics">
      <h2>Module contents</h2>
      {course.lessons.map((item, index) => <button key={item.title} aria-current={selected === index ? 'step' : undefined} onClick={() => setSelected(index)}>{progress.lessons.includes(index) ? <Check size={17} /> : <BookOpen size={17} />}{item.title}</button>)}
      <button aria-current={selected === course.lessons.length ? 'step' : undefined} onClick={() => setSelected(course.lessons.length)}><CircleHelp size={17} /> Module quiz {progress.passed && <Check size={15} />}</button>
      {exercise && <button aria-current={selected > course.lessons.length ? 'step' : undefined} onClick={() => setSelected(course.lessons.length + 1)}><Target size={17} /> Applied exercise</button>}
      <div className="lesson-nav-progress"><progress aria-label="Completed lessons" value={progress.lessons.length} max={course.lessons.length} /><small>{progress.lessons.length} of {course.lessons.length} lessons complete{progress.best > 0 && ' · Best quiz ' + progress.best + '/' + course.questions.length}</small></div>
    </aside>
    {current ? <section className="panel lesson-body">
      <p className="eyebrow">LESSON {selected + 1} OF {course.lessons.length}</p>
      <h2>{current.title}</h2><p>{current.concept}</p>
      <div className="example"><h3>Practical example</h3><p>{current.example}</p></div>
      <button className="button primary" onClick={() => {
        update(previous => ({ ...previous, lessons: [...new Set([...previous.lessons, selected])] }))
        setSelected(selected + 1)
      }}>{progress.lessons.includes(selected) ? 'Continue' : 'Mark complete and continue'} <ArrowRight size={17} /></button>
    </section> : exercise && selected > course.lessons.length ? <Practice exercise={exercise} /> : <Quiz course={course} onFinish={(best, passed) => update(previous => ({ ...previous, best: Math.max(previous.best, best), passed: previous.passed || passed }))} />}
  </div>
}

export function CoursePage({ progress, update }: ReturnType<typeof useProgress>) {
  const { courseId } = useParams()
  const { active, busy } = useBilling()
  const course = courses.find(item => item.id === courseId)
  if (!course) return <><PageTitle eyebrow="CURRICULUM" title="Module unavailable" description="Choose a module from the course library." /><Link className="button primary" to="/learn">Course library <ArrowRight size={17} /></Link></>
  return <>
    <Link className="back-link" to="/learn"><ArrowLeft size={16} /> Course library</Link>
    <PageTitle eyebrow={course.category} title={course.title} description={course.description} />
    <section className="panel objectives"><h2>Learning objectives</h2><ul>{course.objectives.map(objective => <li key={objective}><Check size={16} />{objective}</li>)}</ul></section>
    {course.pro && !active ? <section className="panel lock-panel"><span className="progress-icon"><LockKeyhole size={23} /></span><h2>{busy === 'refresh' || busy === 'switch' ? 'Checking subscription' : 'This module requires Pro'}</h2><p>Pro includes the lessons, practical examples, and the complete quiz for this module.</p><Link to="/plans" className="button primary">View plans <ArrowUpRight size={17} /></Link></section> :
      <CourseContent key={course.id} course={course} progress={progress[course.id] ?? emptyProgress} update={updater => update(course.id, updater)} />}
  </>
}
