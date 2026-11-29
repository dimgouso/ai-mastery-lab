import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Brain, ChartNoAxesCombined, Check, CircleHelp, Clock3, Crosshair, Lightbulb, LockKeyhole, Orbit, ShieldAlert, Sparkles, SquareTerminal, Target } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useBilling } from './billing'
import { PageTitle } from './components'
import { courses, scoreQuiz, type Course } from './curriculum'
import { readLocal, writeLocal } from './storage'
import { FirstConversation, fundamentalsId, LearningStart } from './first-steps'
import { AudienceExamples, LessonLab } from './lesson-labs'
import { LessonVisual } from './lesson-visuals'
import { WorkshopCover, workshopPath } from './workshop'
import { exercises, Practice } from './practice'
import './rich-lesson.css'

const courseCovers: Record<string, { src: string; alt: string }> = {
  'ai-fundamentals': {
    src: '/ai-fundamentals.webp',
    alt: 'Handmade forest-green and cream paper craft showing connected circles, speech bubbles, a brass compass, and a wooden pencil',
  },
  'prompt-engineering': {
    src: '/prompt-engineering.webp',
    alt: 'Four cream building-block recipe cards on forest-green paper with a brass fountain pen, speech bubbles, and a wooden magnifying glass',
  },
}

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
  const cover = courseCovers[course.id]
  return <article className="course-card">
    <div className="course-art">
      {cover ? <img className="course-card-photo" src={cover.src} alt="" loading="lazy" /> : <CourseIllustration course={course} />}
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
  const totalLessons = courses.reduce((sum, course) => sum + course.lessons.length, 0)
  const next = courses.find(course => (!course.pro || active) && !isComplete(course, progress)) ?? courses[0]
  const filtered = courses.filter(course => filter === 'All modules' || (filter === 'Free' ? !course.pro : course.pro))
  return <>
    {library ? <PageTitle eyebrow="CURRICULUM" title="Course library" description="Browse six modules across AI, statistics, and product analytics." /> :
      <>
        <PageTitle eyebrow="YOUR LEARNING SPACE" title="Learning dashboard" description="Build practical skills in AI, statistics, and product analytics." />
        <LearningStart nextId={next.id} hasProgress={lessons > 0} />
        <section className="progress-strip" aria-label="Learning progress">
          <div className="progress-item"><span className="progress-icon"><BookOpen size={20} /></span><div><strong>{lessons}<span> / {totalLessons}</span></strong><p>Lessons completed</p></div></div>
          <div className="progress-item"><span className="progress-icon lilac"><Crosshair size={20} /></span><div><strong>{complete}<span> / {courses.length}</span></strong><p>Modules completed</p></div></div>
          <div className="progress-item"><span className="progress-icon wheat"><CircleHelp size={20} /></span><div><strong>{courses.filter(course => progress[course.id]?.passed).length}<span> / {courses.length}</span></strong><p>Quizzes passed</p></div></div>
        </section>
      </>}
    {library && filter !== 'Pro' && <LearningStart nextId={next.id} hasProgress={lessons > 0} />}
    <section aria-labelledby="path-title">
      <div className="section-heading"><div><h2 id="path-title">{library ? 'Explore modules' : 'Your learning path'}</h2><p>Follow the curriculum or pick a topic to explore.</p></div>
        <div className="segmented" aria-label="Filter modules">{['All modules', 'Free', 'Pro'].map(value => <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}</div>
      </div>
      <div className="course-grid">{filtered.map(course => <CourseCard course={course} key={course.id} progress={progress} premium={active} />)}</div>
    </section>
    {filter !== 'Pro' && <WorkshopCover />}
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
    {course.furtherQuestions && <details className="lesson-deeper"><summary>Optional practice with technical terms</summary>{course.furtherQuestions.map(question => <details className="lesson-deeper" key={question.prompt}><summary>{question.prompt}</summary><p><strong>{question.choices[question.correct]}.</strong> {question.explanation}</p></details>)}</details>}
    {result.passed && course.id === fundamentalsId && <Link className="button primary" to="/learn/prompt-engineering">Continue to Prompt Engineering <ArrowRight size={16} /></Link>}
    {result.passed && course.id === 'prompt-engineering' && <Link className="button primary" to={workshopPath}>Apply this in the client workshop <ArrowRight size={16} /></Link>}
    <button className="button secondary" onClick={() => { setIndex(0); setAnswers({}); setFinished(false) }}>Retake quiz</button>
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
  const isFirstCourse = course.id === fundamentalsId
  const exercise = exercises[course.id]
  return <div className="lesson-layout">
    <aside className="panel lesson-nav" aria-label="Module topics">
      <h2>Module contents</h2>
      {course.lessons.map((item, index) => <button key={item.title} aria-current={selected === index ? 'step' : undefined} onClick={() => setSelected(index)}>{progress.lessons.includes(index) ? <Check size={17} /> : <BookOpen size={17} />}{item.title}</button>)}
      <button aria-current={selected === course.lessons.length ? 'step' : undefined} onClick={() => setSelected(course.lessons.length)}><CircleHelp size={17} /> Module quiz {progress.passed && <Check size={15} />}</button>
      {course.id === 'prompt-engineering' && <Link className="inline-link" to={workshopPath}><BookOpen size={16} /> Free client brief workshop</Link>}
      {exercise && <button aria-current={selected > course.lessons.length ? 'step' : undefined} onClick={() => setSelected(course.lessons.length + 1)}><Target size={17} /> Applied exercise</button>}
      <div className="lesson-nav-progress"><progress aria-label="Completed lessons" value={progress.lessons.length} max={course.lessons.length} /><small>{progress.lessons.length} of {course.lessons.length} lessons complete{progress.best > 0 && ' · Best quiz ' + progress.best + '/' + course.questions.length}</small></div>
    </aside>
    {current ? <section className="panel lesson-body lesson-stack">
      <div>
        <p className="eyebrow">LESSON {selected + 1} OF {course.lessons.length}</p>
        <h2>{current.title}</h2>
        <p className={current.story ? 'lesson-lead' : undefined}>{current.concept}</p>
      </div>
      {current.labId && <LessonVisual key={'viz-' + current.labId} labId={current.labId} />}
      {current.story && <div className="story-callout">
        <h3><Lightbulb size={16} aria-hidden="true" /> {current.story.heading}</h3>
        <p>{current.story.body}</p>
      </div>}
      {current.howItWorks && <div className="rich-block">
        <h3>How it works, step by step</h3>
        <ol className="how-list">{current.howItWorks.map((step, i) => <li key={step}><span>{i + 1}</span><div>{step}</div></li>)}</ol>
      </div>}
      <div className="example"><h3>Practical example</h3><p>{current.example}</p></div>
      {isFirstCourse && selected === 0 && <FirstConversation />}
      {current.labId && <LessonLab key={current.labId} labId={current.labId} />}
      {current.audienceExamples && <AudienceExamples key={current.title} examples={current.audienceExamples} />}
      {current.myths && <div className="rich-block">
        <h3>Common myths vs. reality</h3>
        <div className="myth-grid">{current.myths.map(item => <div className="myth-card" key={item.myth}>
          <span className="myth-label">Myth</span>
          <p>{item.myth}</p>
          <span className="reality-label">Reality</span>
          <p>{item.reality}</p>
        </div>)}</div>
      </div>}
      {current.safetyTip && <div className="safety-callout" role="note">
        <ShieldAlert size={18} aria-hidden="true" />
        <p>{current.safetyTip}</p>
      </div>}
      {current.takeaways && <div className="rich-block">
        <h3>Key takeaways</h3>
        <ul className="takeaway-list">{current.takeaways.map(point => <li key={point}><Check size={16} aria-hidden="true" /><span>{point}</span></li>)}</ul>
      </div>}
      {current.glossary && <details className="lesson-deeper">
        <summary>Plain-English glossary ({current.glossary.length} key terms)</summary>
        <dl className="glossary-list">{current.glossary.map(item => <div key={item.term}><dt>{item.term}</dt><dd>{item.plain}</dd></div>)}</dl>
      </details>}
      {current.furtherReading && <details className="lesson-deeper">
        <summary>Explore further (Technical) · {current.furtherReading.title}</summary>
        <p>{current.furtherReading.concept}</p>
        <p>{current.furtherReading.example}</p>
      </details>}
      <div>
        <button className="button primary" onClick={() => {
          update(previous => ({ ...previous, lessons: [...new Set([...previous.lessons, selected])] }))
          setSelected(selected + 1)
        }}>{progress.lessons.includes(selected) ? 'Continue' : 'Mark complete and continue'} <ArrowRight size={17} aria-hidden="true" /></button>
      </div>
    </section> : exercise && selected > course.lessons.length ? <Practice exercise={exercise} /> : <Quiz course={course} onFinish={(best, passed) => update(previous => ({ ...previous, best: Math.max(previous.best, best), passed: previous.passed || passed }))} />}
  </div>
}

export function CoursePage({ progress, update }: ReturnType<typeof useProgress>) {
  const { courseId } = useParams()
  const { active, busy } = useBilling()
  const course = courses.find(item => item.id === courseId)
  if (!course) return <><PageTitle eyebrow="CURRICULUM" title="Module unavailable" description="Choose a module from the course library." /><Link className="button primary" to="/learn">Course library <ArrowRight size={17} /></Link></>
  const cover = courseCovers[course.id]
  return <>
    <Link className="back-link" to="/learn"><ArrowLeft size={16} /> Course library</Link>
    {cover ? <header className="course-hero-banner">
      <div className="course-hero-copy">
        <p className="eyebrow">{course.category}</p>
        <h1>{course.title}</h1>
        <p>{course.description}</p>
        <div className="course-hero-meta">
          <span><BookOpen size={15} aria-hidden="true" /> {course.lessons.length} interactive lessons</span>
          <span><Clock3 size={15} aria-hidden="true" /> {course.minutes} min · Free</span>
        </div>
      </div>
      <img src={cover.src} alt={cover.alt} />
    </header> : <PageTitle eyebrow={course.category} title={course.title} description={course.description} />}
    <section className="panel objectives"><h2>Learning objectives</h2><ul>{course.objectives.map(objective => <li key={objective}><Check size={16} />{objective}</li>)}</ul></section>
    {course.pro && !active ? <section className="panel lock-panel"><span className="progress-icon"><LockKeyhole size={23} /></span><h2>{busy === 'refresh' || busy === 'switch' ? 'Checking subscription' : 'This module requires Pro'}</h2><p>Pro includes the lessons, practical examples, and the complete quiz for this module.</p><Link to="/plans" className="button primary">View plans <ArrowUpRight size={17} /></Link></section> :
      <CourseContent key={course.id} course={course} progress={progress[course.id] ?? emptyProgress} update={updater => update(course.id, updater)} />}
  </>
}
