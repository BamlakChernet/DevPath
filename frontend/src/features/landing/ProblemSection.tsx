import { HelpCircle, Compass, GitBranch, Target } from 'lucide-react';
import { cn } from '@/utils/cn';

interface ProblemCard {
  icon: React.ElementType;
  question: string;
  detail: string;
  color: string;
  bg: string;
}

const PROBLEM_CARDS: ProblemCard[] = [
  {
    icon: HelpCircle,
    question: 'Why am I learning this?',
    detail: 'You can follow the lecture, pass the exam — and still have no idea when or where you would ever use this in a real job.',
    color: 'text-violet-600',
    bg: 'bg-violet-50',
  },
  {
    icon: Compass,
    question: 'What will I actually use this for?',
    detail: 'University courses teach concepts. But the gap between a textbook algorithm and a deployed application is rarely explained.',
    color: 'text-brand-600',
    bg: 'bg-brand-50',
  },
  {
    icon: GitBranch,
    question: 'What should I learn next?',
    detail: 'There are so many paths — DSA, web dev, databases, cloud, ML. Without a map, you either pick randomly or freeze.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: Target,
    question: 'Am I preparing for the career I want?',
    detail: 'You finish your degree and realise you don\'t know if your coursework actually prepared you for the role you\'re applying to.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
  },
];

export function ProblemSection() {
  return (
    <section className="bg-muted/40 py-20 md:py-28 border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">

        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center mb-14">
          <p className="text-sm font-medium text-brand-600 uppercase tracking-widest mb-3">
            The problem
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance mb-5">
            Ever studied a course just to pass the exam?
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            You memorise the material. You pass the exam. A few months later,
            you wonder why you ever learned it.
          </p>
        </div>

        {/* The actual problem statement */}
        <div className="max-w-3xl mx-auto bg-card rounded-2xl border border-border p-6 sm:p-8 mb-12 shadow-sm">
          <p className="text-foreground leading-relaxed">
            The problem isn't that students don't work hard. Most do. The problem is that
            university courses are often taught as isolated subjects — and students don't
            always see the connection between what they're learning in lectures and the
            software engineering career they want to build.
          </p>
          <p className="text-muted-foreground leading-relaxed mt-3">
            The questions that matter — <em className="text-foreground">why does this matter, where will I use it,
            what should I do next</em> — often go unanswered until it's too late.
          </p>
        </div>

        {/* 4 problem cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROBLEM_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.question}
                className="rounded-xl border border-border bg-card p-5 flex flex-col gap-3 shadow-sm"
              >
                <span className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-xl flex-shrink-0',
                  card.bg,
                )}>
                  <Icon className={cn('h-5 w-5', card.color)} aria-hidden="true" />
                </span>
                <p className="font-semibold text-foreground text-sm leading-snug">
                  "{card.question}"
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {card.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
