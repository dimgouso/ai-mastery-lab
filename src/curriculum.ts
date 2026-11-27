export interface Lesson {
  title: string
  concept: string
  example: string
}
export interface Question {
  prompt: string
  choices: [string, string, string]
  correct: number
  explanation: string
}
export interface Course {
  id: string
  title: string
  category: string
  description: string
  minutes: number
  color: string
  pro: boolean
  objectives: string[]
  lessons: Lesson[]
  questions: Question[]
}
const lesson = (title: string, concept: string, example: string): Lesson => ({ title, concept, example })
const q = (prompt: string, choices: Question['choices'], correct: number, explanation: string): Question => ({ prompt, choices, correct, explanation })
export const courses: Course[] = [
  {
    id: 'ai-fundamentals', title: 'Artificial Intelligence Fundamentals', category: 'AI & MACHINE LEARNING', description: 'Understand how AI systems learn, where they excel, and where human judgment still matters.', minutes: 25, color: 'mint', pro: false,
    objectives: ['Distinguish rules, supervised models, and generative systems.', 'Choose an evaluation metric and detect data leakage.', 'Identify when to keep a human in the workflow.'],
    lessons: [
      lesson('What makes a system intelligent?', 'AI systems perform tasks such as recognizing patterns, predicting outcomes, or generating content. A rule-based system uses instructions written by humans. A supervised model estimates a relationship from labeled examples. Generative AI learns patterns it can use to create new content.', 'A support team uses rules to route VIP tickets, a supervised classifier to predict urgency, and a generative model to draft replies. Each solves a different problem.'),
      lesson('Training, validation, and evaluation', 'Training data fits model parameters. Validation data helps choose a model and tune it. A held-out test set estimates performance on unseen data. For events that arrive over time, hold out the newest period and avoid features that only become available after prediction.', 'A fraud model scores transactions before settlement. Chargeback status becomes known weeks later and belongs in the label. Including it as a feature would inflate test results through leakage.'),
      lesson('Build a human review loop', 'Set different thresholds when false positives and false negatives carry different costs. Track failure patterns after rollout and define when a person can override the model. Review errors by relevant segment because average performance can hide uneven quality.', 'A spam filter routes low-confidence messages to a review queue. The team monitors precision among blocked messages and checks how often legitimate customer emails disappear.'),
    ],
    questions: [
      q('Which approach learns from tickets labeled urgent or routine?', ['A fixed keyword rule', 'Supervised classification', 'Random assignment'], 1, 'Supervised learning uses labeled examples to predict labels for new tickets.'),
      q('Which feature leaks information into a pre-settlement fraud prediction?', ['Order amount', 'Account age at checkout', 'A later chargeback outcome'], 2, 'The chargeback has yet to occur at prediction time, so using it as a feature leaks the future.'),
      q('Which set should estimate generalization after model selection?', ['Held-out test set', 'Training set', 'The best-performing validation slice'], 0, 'The held-out test set stays outside training and model selection.'),
      q('Which metric answers “of emails flagged as spam, how many were truly spam?”', ['Recall', 'Precision', 'Latency'], 1, 'Precision divides true positives by all predicted positives.'),
      q('What helps manage uncertainty in a high-impact workflow?', ['Automatically act on every score', 'Select only favorable examples', 'Route uncertain cases to a reviewer'], 2, 'Human escalation lets ambiguous cases receive additional scrutiny.'),
    ],
  },
  {
    id: 'prompt-engineering', title: 'Prompt Engineering', category: 'APPLIED AI', description: 'Write structured prompts, evaluate responses, and build repeatable AI workflows.', minutes: 30, color: 'blue', pro: false,
    objectives: ['Specify purpose, context, constraints, and output format.', 'Use examples to clarify edge cases.', 'Evaluate prompt revisions on a stable example set.'],
    lessons: [
      lesson('Write a task brief', 'A prompt is a task specification. State what to do, provide the input, list constraints, and define a useful output. Separate instructions from source material and state how to handle missing information.', 'Ask for a summary of a meeting transcript with three fields: decisions, action items, and open questions. Require “unassigned” when the transcript gives no owner.'),
      lesson('Use examples with intention', 'A few representative input-output examples anchor the format and boundary cases. Include at least one case where the correct output expresses uncertainty. Keep examples consistent with the written instructions.', 'For extracting invoices, provide one complete invoice and one without a purchase order. In the second example, the output shows purchase_order as null.'),
      lesson('Evaluate and iterate', 'Use a fixed evaluation set, with common cases and known failure cases. Score correctness, completeness, and format separately. Compare revisions against the same criteria and investigate regressions before replacing the baseline.', 'Score 20 summaries for unsupported claims and missing decisions. A prompt revision that fixes output structure can still regress on factual grounding.'),
    ],
    questions: [
      q('Which instruction handles missing source information?', ['Make a likely guess', 'Always fill every field with prose', 'Return null for absent fields'], 2, 'An explicit missing-value rule reduces invented values and makes the output easier to validate.'),
      q('What does a few-shot example most directly clarify?', ['The desired mapping from input to output', 'The model’s training data', 'The exact inference cost'], 0, 'Examples demonstrate the intended format and behavior on representative inputs.'),
      q('How should you compare two prompt versions?', ['Use whichever sounds more polished', 'Apply the same rubric to the same cases', 'Use unrelated cases for each'], 1, 'A controlled comparison keeps the evaluation set and rubric consistent.'),
      q('Which failure can JSON schema validation detect?', ['A well-formed but invented date', 'An incomplete training corpus', 'A missing required key'], 2, 'Schema checks can enforce shape and types. Source checks are needed for factual claims.'),
      q('What belongs in a good extraction evaluation set?', ['Common cases and boundary cases', 'Only cases solved by both prompts', 'Only the examples already in the prompt'], 0, 'A representative set probes both routine use and known sources of error.'),
    ],
  },
  {
    id: 'generative-ai', title: 'Generative AI for Professionals', category: 'APPLIED AI', description: 'Apply generative AI to everyday work with grounded answers and reliable review.', minutes: 35, color: 'peach', pro: true,
    objectives: ['Use retrieval to ground document-based answers.', 'Design review and escalation steps.', 'Measure task success alongside time and cost.'],
    lessons: [
      lesson('Map a high-value workflow', 'Choose a frequent task with clear acceptance criteria. Record the current time, quality, and error rate. Identify inputs that can be safely processed and decisions that need an accountable owner.', 'An operations team pilots first drafts of weekly updates from approved notes. A person verifies names, figures, and decisions before distribution.'),
      lesson('Ground answers with retrieval', 'A retrieval workflow finds relevant documents and gives the model those passages as context. Track retrieval quality separately from answer quality. Require a reference for important claims and a clear fallback when sources are incomplete.', 'An internal handbook assistant cites the policy revision date and asks the user to consult HR when two current policies conflict.'),
      lesson('Evaluate the pilot', 'Measure accepted output per task, correction time, latency, and cost. Sample failures by task type. Restrict sensitive inputs and log enough information to investigate recurring errors within the organization’s data rules.', 'A drafting assistant saves ten minutes on routine requests but adds review time on exceptions. Keep the pilot for routine requests and route exceptions to staff.'),
    ],
    questions: [
      q('Which task makes a strong first pilot?', ['An irreversible decision with no review', 'A frequent task with clear acceptance criteria', 'A task without any baseline'], 1, 'Repeatable tasks with measurable quality provide a clear evaluation target.'),
      q('What should happen when retrieved sources do not answer a policy question?', ['Invent a policy', 'Remove all source references', 'Declare insufficient evidence and escalate'], 2, 'A grounded assistant surfaces gaps rather than producing unsupported policy.'),
      q('Which measure captures the value of automating drafting?', ['Time per accepted draft including review', 'Number of words produced', 'Number of available prompts'], 0, 'The total cost of a usable output includes the human review step.'),
      q('What should you check first when the model cannot find a policy clause?', ['Increase response length', 'Whether retrieval surfaced the right passage', 'Remove citation requirements'], 1, 'Retrieval failure and poor use of retrieved evidence require different fixes.'),
      q('Who owns approval for a customer-facing policy response?', ['The text generator', 'The embedding index', 'A designated reviewer or policy owner'], 2, 'Assign accountability to a person or team with authority to approve the response.'),
    ],
  },
  {
    id: 'statistics', title: 'Statistics and Probability', category: 'QUANTITATIVE METHODS', description: 'Develop the statistical intuition needed to interpret uncertainty and experiments.', minutes: 40, color: 'lavender', pro: true,
    objectives: ['Interpret conditional probability and base rates.', 'Distinguish sampling uncertainty from bias.', 'Explain a confidence interval and a p-value.'],
    lessons: [
      lesson('Probability and base rates', 'Conditional probability updates a proportion after conditioning on new information. Begin with frequencies if the direction of conditioning is unclear. Rare events can generate many false alarms even when a detector has high sensitivity.', 'Among 1,000 customers, 10 churn next month. A detector flags 8 churners and 99 retained customers. Its precision is 8/107, even though it detects 8/10 actual churners.'),
      lesson('Confidence intervals', 'A confidence interval is constructed by a procedure that covers the true parameter a specified proportion of the time over repeated samples under its assumptions. More data often narrows sampling intervals, while systematic selection bias remains.', 'If 100 of 2,000 visitors subscribe, the observed rate is 5%. An interval estimates the precision of that rate if the sampled visitors reflect the target population.'),
      lesson('Design an A/B test', 'Randomly assign eligible users to variants at the user level. Predefine a primary metric, minimum worthwhile effect, sample size, and stopping rule. Compare absolute percentage-point differences first, then consider whether the impact is worth shipping.', 'A paywall increases conversion from 5% to 6%. That is +1 percentage point and +20% relative lift. Check the interval and retention before making a rollout decision.'),
    ],
    questions: [
      q('What is precision if 8 true churners are found among 107 flagged users?', ['8/107', '8/10', '107/1,000'], 0, 'Precision conditions on being flagged, so its denominator is the 107 flagged users.'),
      q('What usually narrows a sampling interval, all else equal?', ['Changing the chart scale', 'Increasing sample size', 'Selecting favorable observations'], 1, 'Standard errors generally decrease as the sample size grows.'),
      q('What is the absolute change from 5% to 6%?', ['20 percentage points', '0.2 percentage points', '1 percentage point'], 2, 'Subtract 5% from 6% to get 1 percentage point. Relative lift is 20%.'),
      q('What does a p-value measure under the null and test assumptions?', ['Probability of data at least as extreme as observed', 'Probability the null hypothesis is true', 'Probability a rollout will earn money'], 0, 'The p-value is a tail probability conditional on the null model.'),
      q('What can random assignment reduce?', ['All measurement error', 'Confounding from systematic group differences', 'The cost of every experiment'], 1, 'Randomization balances confounders in expectation when assignment and measurement are sound.'),
    ],
  },
  {
    id: 'data-analytics', title: 'Data Analytics and Visualization', category: 'PRODUCT ANALYTICS', description: 'Define trustworthy metrics, select useful charts, and turn data into decisions.', minutes: 40, color: 'sand', pro: true,
    objectives: ['Define grain and denominators before querying.', 'Choose charts that match an analytical question.', 'Diagnose mix shifts using segments.'],
    lessons: [
      lesson('Define the measurement first', 'Write each metric as a numerator, denominator, population, time window, and observation grain. Validate event uniqueness and flag delayed ingestion. Track subscription activity by user when your question is about users.', 'For paywall conversion, count unique exposed users who subscribe within seven days, divided by unique exposed users whose observation window has closed.'),
      lesson('Choose the right visual', 'Use lines for trends and bars for comparisons across categories. Label units and time windows. Keep missing values visible as gaps and start bar axes at zero when lengths express magnitude.', 'Use a line chart for monthly MRR and a horizontal bar chart for subscriber counts by acquisition channel. Annotate launch dates when they explain a visible change.'),
      lesson('Break down the aggregate', 'A change in segment weights can move an overall metric even if every segment is stable. Compare like-for-like segment rates and segment sizes before attributing an aggregate movement to product quality.', 'Organic users convert at 8% and paid users at 2%. If paid traffic rises from 20% to 70% of visits, total conversion falls even when both rates stay fixed.'),
    ],
    questions: [
      q('What is the best denominator for seven-day paywall conversion?', ['All page views', 'Current paid subscriptions', 'Unique exposed users with a full seven-day window'], 2, 'The denominator should represent eligible users with enough time to convert.'),
      q('Which chart fits a monthly MRR trend?', ['Line chart', 'A pie chart for each month', 'An unlabeled scatterplot'], 0, 'A line chart uses chronological position to reveal trend, spikes, and seasonality.'),
      q('Why might total conversion fall while both segment rates are stable?', ['A different currency symbol', 'More traffic comes from the lower-converting segment', 'The chart title changed'], 1, 'The aggregate is a weighted average and shifts as the segment mix changes.'),
      q('What should you check when a join doubles revenue?', ['Whether the title uses the right currency', 'The font size on the dashboard', 'Whether the tables have compatible grain and join keys'], 2, 'A one-to-many join can multiply revenue records before aggregation.'),
      q('How should you display missing MRR observations?', ['Show a gap with an explanation', 'Set them to zero by default', 'Interpolate without disclosure'], 0, 'A gap communicates that the observation is unavailable.'),
    ],
  },
  {
    id: 'business-decisions', title: 'AI-Powered Business Decision Making', category: 'PRODUCT STRATEGY', description: 'Connect evidence, unit economics, and AI recommendations to business outcomes.', minutes: 35, color: 'aqua', pro: true,
    objectives: ['Use unit economics to prioritize experiments.', 'Separate recognized revenue from cash collection.', 'Create guardrails and ownership for AI-supported decisions.'],
    lessons: [
      lesson('Start with a decision', 'Write down the decision, available actions, evidence, and cost of being wrong. Use AI to collect alternatives and assumptions. Assign a decision owner, trigger conditions, and the next review date.', 'A subscription team can adjust onboarding or increase discounts. It chooses onboarding first after measuring that most visitors leave before seeing the premium value proposition.'),
      lesson('Model subscription economics', 'Normalize annual subscriptions to a monthly contribution when reporting MRR. Annual up-front cash is recognized over the service period in a simplified model. Separate new customers, renewal cohorts, and churn when projecting revenue.', 'An $84 annual plan contributes $7 to MRR. It generates $84 of modeled cash at purchase, with $7 of modeled revenue in each service month.'),
      lesson('Use experiments and guardrails', 'Estimate the impact needed to justify a change, then track possible negative effects. Define a rollback rule and document what remains uncertain. Compare scenario outcomes across plausible churn and acquisition assumptions.', 'Annual-first messaging increases initial cash and reduces monthly conversion. The team compares revenue per visitor and tracks refund rate before broadening the change.'),
    ],
    questions: [
      q('What is the MRR contribution of a $84 annual subscription?', ['$84', '$7', '$12'], 1, 'MRR monthly-normalizes the annual value by dividing it by 12.'),
      q('Which is a sensible guardrail for an annual-first offer?', ['Button label length', 'Number of dashboard tiles', 'Refund rate'], 2, 'Refund rate can reveal regret or confusion after payment.'),
      q('Which outcome best compares different plan prices and conversion rates?', ['Revenue per exposed visitor over a fixed window', 'The number of paywall colors', 'Raw signups without exposure counts'], 0, 'Revenue per visitor combines participation and monetization over a defined time window.'),
      q('What should a decision owner document before an experiment?', ['A winning variant', 'A minimum worthwhile effect and a stop rule', 'Only the most optimistic scenario'], 1, 'A predefined threshold and stopping rule reduce decision bias.'),
      q('What belongs in a responsible AI recommendation?', ['An instruction to skip review', 'A single unsupported numerical prediction', 'Sources, uncertainty, alternatives, and a decision owner'], 2, 'Decision-makers need evidence and responsibility to assess trade-offs.'),
    ],
  },
]

export function scoreQuiz(questions: Question[], answers: Record<number, number>) {
  const answered = questions.filter((question, index) => question.choices[answers[index]] !== undefined).length
  const correct = questions.filter((question, index) => answers[index] === question.correct).length
  return { answered, correct, passed: answered === questions.length && correct >= Math.ceil(questions.length * 0.8) }
}
