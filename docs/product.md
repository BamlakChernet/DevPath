# DevPath — Product Document

## Tagline
**Find your way through Software Engineering.**

---

## Vision

DevPath is a Software Engineering learning and career navigation platform for:
- University students studying Software Engineering
- Beginners interested in becoming software engineers

It exists to answer the questions students never get answered in class:

| Question | DevPath Answer |
|---|---|
| What am I learning? | Course overview with concrete concepts |
| Why does it matter? | Real-world relevance and career connections |
| Where will I use it? | Practical applications and industry context |
| What does it connect to? | Visual relationship graph |
| What should I learn next? | Guided next steps and unlocked paths |
| How does this help my career? | Career path mapping |
| How do I actually practice it? | DSA topics, projects, resources |

---

## What DevPath Is NOT

- A generic LMS or course marketplace (not Coursera, Udemy)
- A LeetCode clone (we guide you *to* LeetCode, not replace it)
- A generic AI chatbot
- A job board
- A university management system

---

## Core Connection Model

```
University Courses
      ↓
  Concepts & Skills
      ↓
 Practical Applications
      ↓
   Career Paths
      ↓
Industry Expectations
      ↓
Projects + DSA + Interview Prep
      ↓
      Progress
```

Every course must answer all seven questions in the DevPath course detail view.

---

## The Hackathon Demo Story

> This is the north star for MVP priorities. Every feature decision should support this flow.

**Scenario:** A student says: *"I don't understand why I'm learning DSA."*

1. They open DevPath.
2. They find **Data Structures & Algorithms** in the course explorer.
3. DevPath shows:
   - **Prerequisites:** Programming Fundamentals → OOP → DSA
   - **Why it matters:** Problem solving + algorithmic thinking
   - **Used in:** Software Engineering, Backend, Systems, Technical Interviews
   - **Interview relevance:** High for most software engineering roles
4. DevPath prompts: *"New to LeetCode? Here's how to start."*
5. The student begins DSA — progress moves: `Not Started → Started → In Progress → Completed`
6. DevPath recommends the next step.

**This demo must work end-to-end for the hackathon.**

---

## Target Users

### Primary: SE University Student
- Year 2–4 of a Software Engineering or Computer Science degree
- Has completed some courses but doesn't see the full picture
- Wants to understand how their courses connect to real jobs
- Unsure when/how to start interview prep

### Secondary: Beginner / Career Switcher
- Interested in Software Engineering but doesn't know where to start
- No formal university context
- Needs a guided entry point

---

## Course Philosophy

Every course in DevPath must document:

| Field | Description |
|---|---|
| Overview | What the course is about |
| Why it matters | Real-world and career significance |
| Prerequisites | What to know first |
| Concepts | What you learn |
| Builds | What knowledge/skills it develops |
| Practical use | Where it's used in real software |
| Careers | Which SE careers benefit from it |
| Industry | How it appears in professional work |
| Interview | Relevance to technical interviews |
| Practice | How to practice it |
| Projects | What you can build |
| Next | What to learn after |

---

## Initial Scope: Software Engineering Only

MVP career paths:
- Software Engineer (general)
- Frontend Engineer
- Backend Engineer
- Full-Stack Engineer
- Mobile Developer
- Systems Engineer
- Cloud / DevOps Engineer
- ML Engineer

The architecture must allow more careers to be added without structural changes.

---

## Initial University Curriculum

> This is one example curriculum, not a universal requirement. The system must support multiple curricula.

### Year 2 — Foundation
- Fundamentals of Programming I
- Fundamentals of Programming II
- Data Communication
- Database
- Digital Logic Design
- Discrete Mathematics

### Year 3 — Core
- Internet Programming I
- Internet Programming II
- Computer Organization & Architecture
- Advanced Programming
- Data Structures & Algorithms
- Systems Analysis & Modeling
- Object-Oriented Programming
- Software Requirements Engineering
- Formal Languages & Automata Theory
- Operating Systems

### Year 4 — Advanced & Professional
- Selected Topics in Software Engineering
- Software Evolution & Maintenance
- Software Project Management
- Introduction to Machine Learning
- Software Quality Assurance & Testing
- Introduction to Cloud Computing
- Human-Computer Interaction
- Research Methods in Software Engineering
- Embedded Systems
- Software-Defined Systems

---

## Course Relationship Examples

These are educational relationships, not rigid universal rules.

```
Fundamentals of Programming
        ↓
Object-Oriented Programming
        ↓
Data Structures & Algorithms
        ↓
     Problem Solving
        ↓
   LeetCode Practice
        ↓
Technical Interview Preparation
        ↓
  Software Engineering Jobs
```

```
Database
   ↓
  SQL
   ↓
Backend Development
   ↓
  APIs
   ↓
Full-Stack Applications
   ↓
System Design
```

```
Operating Systems
      ↓
   Processes
      ↓
   Threads
      ↓
 Concurrency
      ↓
Backend / Systems / Cloud
```

---

## Progress Tracking

Progress states (applies to courses, skills, DSA topics, projects):
- `not_started`
- `started`
- `in_progress`
- `completed`
- `needs_review`

Dashboard example:
```
Software Engineering Journey  ████████░░ 78%

Courses    ████████░░
Skills     ██████░░░░
DSA        ████░░░░░░
Projects   ███░░░░░░░
```

---

## DSA + LeetCode Philosophy

DevPath does not just say "learn DSA." It:
1. Shows how DSA connects to courses the student already took
2. Shows career and interview relevance
3. Onboards beginners to LeetCode with a guided introduction
4. Tracks a progression through DSA topics
5. Promotes **understanding and consistency** over problem count

### LeetCode Onboarding Topics
- What LeetCode is and why people use it
- When to start
- Prerequisites
- Easy vs Medium vs Hard
- How to read a problem
- How to understand constraints
- When to use hints vs. look at solutions
- How to learn from mistakes
- How to review problems
- Avoiding the "problem count obsession"

### DSA Progression
```
Arrays → Strings → Hash Maps → Two Pointers → Sliding Window
→ Linked Lists → Stacks/Queues → Trees → Graphs → Dynamic Programming
```

---

## Beginner Onboarding Flow

For users who say "I'm interested in SE but don't know where to start":

**Onboarding questions:**
1. Have you programmed before?
2. What interests you?
3. What is your current level?
4. What is your goal?
5. How much time can you study?
6. Do you have a preferred programming language?

**Generated beginner path:**
```
What is Software Engineering?
        ↓
Programming Fundamentals
        ↓
Choose a Programming Language
        ↓
   Git & GitHub
        ↓
      OOP
        ↓
      DSA
        ↓
    Projects
        ↓
 Choose a Specialization
        ↓
  Internships / Jobs
```

---

## Career Connection Examples

> These are educational relationships, not claims about any specific company's requirements.

**Backend Engineer:**
Programming → OOP → DSA → Database → Networking → APIs → Backend Framework → System Design

**Frontend Engineer:**
Programming → HTML/CSS → JavaScript → Git → Frontend Framework → APIs → Testing → Performance

**Cloud / DevOps:**
Programming → Operating Systems → Networking → Git → Containers → CI/CD → Cloud

---

## Industry Skills (MVP Mock Data)

The platform should help answer: *"What do software companies expect?"*

Core skills tracked:
- Programming
- DSA
- Databases
- Git / GitHub
- APIs
- Testing
- System Design
- Cloud
- Networking
- Operating Systems
- Communication
- Teamwork

> All industry data in the MVP is sample/educational content. It is NOT live job posting data.

---

## AI Personalized Roadmap (Future)

User inputs:
- Current level
- University year
- Courses completed
- Current skills
- Career goal
- Available study time
- Weak areas
- Target timeframe

AI output:
- Current position assessment
- Strengths
- Skill gaps
- Recommended courses
- Recommended skills
- Recommended projects
- DSA preparation plan
- Interview preparation plan
- Next milestone
- Weekly learning plan

> The AI layer is designed for future integration. The architecture must support it via a clean service abstraction.

---

## Design Principles

DevPath should feel:
- Modern and clean
- Friendly and motivating
- Technical but approachable
- Trustworthy
- Student-focused

Avoid:
- Generic LMS appearance
- Excessive gradients or animations
- Overly corporate SaaS look
- Cluttered dashboards

The roadmap/relationship visualization is the primary visual feature.

The emotional goal: *"I finally understand where I am and what comes next."*

---

## MVP Priority

### MUST HAVE
- [ ] Landing page
- [ ] Course roadmap (visual)
- [ ] Course Explorer
- [ ] Course Detail pages
- [ ] Course Relationships
- [ ] Career Connections
- [ ] Progress Tracking
- [ ] DSA / LeetCode Guidance
- [ ] 5 deeply developed course examples

### SHOULD HAVE
- [ ] Full curriculum data (all 26 courses)
- [ ] More career paths
- [ ] Projects section
- [ ] Resources section
- [ ] Authentication
- [ ] Beginner onboarding flow

### NICE TO HAVE
- [ ] AI personalized roadmap
- [ ] GitHub integration
- [ ] Company/job requirements (live data)
- [ ] Advanced analytics
- [ ] Notifications
