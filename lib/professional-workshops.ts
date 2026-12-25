export type ProfessionalWorkshop = {
  slug: string
  title: string
  tagline: string
  supportingTagline: string
  overview: string[]
  image: string
  imageAlt: string
  learningComponents: {
    title: string
    points: string[]
    outcome: string
  }[]
  activities: { title: string; description: string }[]
  benefits: string[]
  audience: string[]
  approach: string[]
  approachIntro: string
  approachClosing?: string
  closingStatement: string
  closingSupport: string
}

export const professionalWorkshopFormats = [
  { title: '1-Hour Session', description: 'A focused and engaging session introducing participants to a specific mindset or life-skill topic.' },
  { title: '2–3 Hour Workshop', description: 'A deeper experiential workshop incorporating activities, discussions, reflection, and practical application.' },
  { title: 'Full-Day Workshop', description: 'An immersive experience covering one or multiple topics through a combination of learning and experiential activities.' },
  { title: 'Multi-Day Workshop Series', description: 'A customized learning journey designed around the specific objectives and requirements of the institution or organization.' },
] as const

export const professionalWorkshops: Record<string, ProfessionalWorkshop> = {
  'emotional-intelligence-and-relationship-skills': {
    slug: 'emotional-intelligence-and-relationship-skills',
    title: 'Emotional Intelligence and Relationship Skills',
    tagline: 'Understand Yourself. Manage Your Emotions. Build Meaningful Professional Relationships.',
    supportingTagline: 'Be Aware. Respond Intelligently. Connect Meaningfully.',
    overview: [
      'Emotional intelligence is not about being emotional; it is about being emotionally aware and responding intelligently. It is the ability to recognise and understand emotions, manage our responses, stay motivated, empathise with others, and build effective relationships.',
      'In the workplace, technical expertise may help us perform our tasks, but emotional intelligence influences how we handle pressure, communicate with colleagues, navigate disagreements, receive feedback, and collaborate with others.',
      "EduMindWell’s workshop is based on Daniel Goleman's five core components of emotional intelligence. It helps professionals understand their emotional patterns, strengthen interpersonal skills, and develop healthier, more productive workplace relationships.",
    ],
    image: '/professional-emotional-intelligence.jpg',
    imageAlt: 'Professionals discussing ideas together around a meeting table',
    learningComponents: [
      { title: 'Self-Awareness', points: ['Recognising emotional triggers and personal response patterns.', 'Identifying personal strengths, limitations, and emotional tendencies.', 'Understanding how emotions influence workplace decisions and interactions.', 'Becoming aware of how your words, tone, and behaviour affect others.'], outcome: 'Greater clarity about yourself and the ability to recognise what you are feeling before it influences how you respond.' },
      { title: 'Self-Regulation', points: ['Managing frustration, anger, anxiety, and workplace pressure.', 'Pausing before reacting to criticism, disagreement, or unexpected situations.', 'Responding constructively to feedback and difficult conversations.', 'Developing flexibility and maintaining professionalism under pressure.'], outcome: 'Greater composure, better decision-making, and the ability to respond rather than react impulsively.' },
      { title: 'Motivation', points: ['Identifying personal and professional sources of motivation.', 'Maintaining a positive, solution-oriented approach to challenges.', 'Building resilience when facing setbacks or changing priorities.', 'Strengthening accountability, initiative, and commitment to continuous growth.'], outcome: 'Greater personal ownership, sustained effort, and a constructive approach to professional challenges.' },
      { title: 'Empathy', points: ['Recognising emotional cues and understanding different viewpoints.', 'Practising active listening without interrupting or making assumptions.', "Responding sensitively to colleagues' concerns and experiences.", 'Appreciating diverse personalities, communication styles, and working needs.'], outcome: 'Stronger interpersonal understanding, more considerate communication, and greater trust among colleagues.' },
      { title: 'Social and Relationship Skills', points: ['Communicating with clarity, sensitivity, and respect.', 'Managing disagreements and difficult conversations constructively.', 'Giving and receiving feedback without damaging relationships.', 'Building trust, cooperation, and productive professional connections.', 'Strengthening teamwork, collaboration, and relationship management.'], outcome: 'More effective communication, stronger professional relationships, and improved collaboration across teams.' },
    ],
    activities: [
      { title: 'Emotional Self-Awareness Check', description: 'Identify personal triggers and recognise patterns in emotional responses.' },
      { title: 'Pause, Reflect, Respond', description: 'Practise techniques to manage impulses and handle stressful situations more constructively.' },
      { title: 'What Drives Me?', description: 'Reflect on personal motivators, professional goals, and ways to maintain commitment during setbacks.' },
      { title: 'The Empathy Challenge', description: "Explore a workplace situation from another person's perspective and practise active listening." },
      { title: 'Conflict to Collaboration', description: 'Work through realistic workplace disagreements and identify respectful, solution-focused responses.' },
      { title: 'My Emotional Intelligence Action Plan', description: "Create an individual plan to strengthen one or more of Goleman's five components in daily professional life." },
    ],
    benefits: [
      'Understand their emotions and recognise personal behavioural patterns.',
      'Manage emotional reactions and respond thoughtfully under pressure.',
      'Strengthen self-motivation, accountability, and resilience.',
      "Listen actively and understand others' perspectives.",
      'Communicate with greater empathy, clarity, and confidence.',
      'Handle disagreements and difficult conversations constructively.',
      'Build trust and maintain stronger professional relationships.',
      'Collaborate more effectively and contribute to a positive workplace culture.',
    ],
    audience: [
      'This workshop is suitable for professionals across industries and experience levels, including employees, team leaders, managers, HR professionals, project managers, business owners, client-facing professionals, and emerging leaders.',
      'It is especially valuable for individuals who want to strengthen self-awareness, improve workplace communication, manage interpersonal challenges, and become more effective in collaborative environments.',
    ],
    approach: ['Practical learning', 'Interactive exercises', 'Real-life workplace situations', 'Discussions', 'Reflective activities', 'Emotional awareness', 'Alternative perspectives', 'Everyday application'],
    approachIntro: 'At EduMindWell, we believe that professional growth begins with understanding yourself and extends to how you understand and work with others. Our workshops combine practical learning with interactive exercises, real-life workplace situations, discussions, and reflective activities. Participants are encouraged to examine their emotional responses, explore alternative perspectives, and identify practical ways to apply emotional intelligence in everyday interactions.',
    approachClosing: 'The focus is on translating the five components into action: knowing yourself, managing yourself, motivating yourself, understanding others, and building effective relationships.',
    closingStatement: 'Strengthen Emotional Intelligence. Transform Professional Relationships.',
    closingSupport: 'Equip yourself and your team with the skills to navigate workplace challenges, communicate constructively, and build a culture of trust, empathy, and collaboration.',
  },
  'team-bonding': {
    slug: 'team-bonding',
    title: 'Team Bonding',
    tagline: 'Build Trust. Strengthen Connections. Achieve More Together.',
    supportingTagline: 'One Team. Shared Goals. Collective Success.',
    overview: [
      'A successful team is built on more than individual talent. It thrives when people trust one another, communicate openly, respect differences, and work towards a common purpose.',
      "In today's workplace, teams often comprise individuals with different personalities, strengths, working styles, and perspectives. While these differences can bring valuable ideas and creativity, they can also lead to misunderstandings, communication gaps, and coordination challenges if not managed effectively.",
      'EduMindWell’s Team Bonding workshop helps professionals build stronger connections, appreciate individual strengths, improve collaboration, and develop a culture of trust, mutual respect, and shared responsibility. Through engaging team-building activities, interactive challenges, and guided reflection, participants discover how individual contributions come together to create a more connected, cooperative, and effective team.',
    ],
    image: '/professional-team-bonding.jpg',
    imageAlt: 'A team collaborating around a table during a workshop',
    learningComponents: [
      { title: 'Understanding Individual Strengths and Team Dynamics', points: ['Recognise the different strengths, skills, and perspectives each team member brings.', 'Understand how diverse personalities and working styles influence team interactions.', 'Appreciate individual contributions while identifying opportunities for collective growth.', 'Explore how team members can complement one another to achieve better outcomes.'], outcome: 'Recognise that every team member has something valuable to contribute, and collective strength grows when individual differences are respected.' },
      { title: 'Building Trust, Collaboration, and Mutual Respect', points: ['Understand the role of trust in creating effective working relationships.', 'Practise reliability, accountability, and respect in everyday team interactions.', 'Appreciate the importance of psychological safety, where team members feel comfortable sharing ideas and raising concerns.', 'Encourage a supportive environment where individuals help one another succeed.'], outcome: 'Build a team culture where people feel valued, supported, and confident working together.' },
      { title: 'Improving Communication and Coordination', points: ['Identify common communication gaps and misunderstandings within teams.', 'Strengthen active listening, clarity, and constructive feedback.', 'Understand the importance of sharing information and aligning expectations.', 'Improve coordination by clarifying roles, responsibilities, and ways of working.', 'Learn to address differences constructively rather than allowing them to affect team relationships.'], outcome: 'Communicate clearly, listen actively, and coordinate effectively to minimise misunderstandings and work towards shared outcomes.' },
      { title: 'Aligning Around Common Goals and Shared Responsibilities', points: ['Understand how individual tasks contribute to broader team objectives.', 'Identify shared goals, priorities, and expected outcomes.', 'Encourage ownership, accountability, and follow-through.', 'Recognise the importance of supporting colleagues and sharing responsibility for team results.', 'Shift the mindset from “my task” to “our collective success.”'], outcome: 'Create a stronger sense of purpose, ownership, and commitment towards common goals.' },
      { title: 'Strengthening Team Spirit Through Shared Experiences', points: ['Participate in activities that encourage cooperation and problem-solving.', 'Explore how teams respond to challenges, differences, and time pressures.', 'Recognise the value of different ideas and collaborative decision-making.', 'Reflect on team behaviours that strengthen or weaken collective performance.', 'Identify practical ways to maintain positive team relationships beyond the workshop.'], outcome: 'Turn shared experiences into meaningful lessons that can be applied to everyday teamwork.' },
    ],
    activities: [
      { title: 'The Strengths Circle', description: 'Identify individual strengths and explore how they complement those of other team members.' },
      { title: 'The Trust Challenge', description: 'Participate in an activity that highlights reliability, communication, and mutual support.' },
      { title: 'Build It Together', description: 'Work collaboratively on a challenge that requires planning, coordination, creative thinking, and collective decision-making.' },
      { title: 'Communication Under Pressure', description: 'Discover how assumptions and communication gaps affect teamwork, and practise more effective approaches.' },
      { title: 'One Goal, One Team', description: 'Align individual contributions with a common objective and identify opportunities for shared ownership.' },
      { title: 'Team Reflection Circle', description: 'Discuss what the team does well, what could improve, and which behaviours will strengthen collaboration going forward.' },
    ],
    benefits: ['Build stronger interpersonal connections and mutual trust.', 'Appreciate individual strengths and diverse working styles.', 'Communicate more openly and effectively.', 'Improve coordination and collaboration across the team.', 'Handle differences and misunderstandings more constructively.', 'Develop a stronger sense of accountability and shared responsibility.', 'Encourage a supportive, inclusive, and cooperative team culture.', 'Work with greater alignment towards common goals.'],
    audience: ['This workshop is suitable for corporate teams, employees, managers, team leaders, project teams, cross-functional departments, and newly formed or existing teams seeking to improve collaboration and strengthen working relationships.', 'It is particularly useful during team development initiatives, organisational transitions, onboarding programmes, off-site meetings, and employee engagement events.'],
    approach: ['Experiential learning', 'Collaborative challenges', 'Group activities', 'Discussions', 'Guided reflection', 'Shared experiences', 'Open communication', 'Collective ownership'],
    approachIntro: 'At EduMindWell, we believe that a strong team is not simply a group of people working together; it is a group of people who understand, respect, and support one another while working towards a shared purpose. Our workshops are experiential, engaging, and practical. Through collaborative challenges, group activities, discussions, and guided reflection, participants learn by doing—not just by listening.',
    approachClosing: 'The emphasis is on creating meaningful shared experiences and translating the lessons into everyday workplace behaviours, from communicating more openly to taking greater ownership of collective outcomes.',
    closingStatement: 'Stronger Teams Begin with Stronger Connections!',
    closingSupport: 'Bring your people together, strengthen trust, celebrate individual strengths, and create a culture where collaboration becomes a shared commitment.',
  },
  'overcoming-limiting-beliefs': {
    slug: 'overcoming-limiting-beliefs',
    title: 'Overcoming Limiting Beliefs',
    tagline: 'Challenge Your Inner Barriers. Strengthen Your Confidence. Unlock Your Potential.',
    supportingTagline: 'Change the Way You Think. Expand the Way You Act. Transform the Way You Grow.',
    overview: [
      'Sometimes, the biggest barriers to professional growth are not external circumstances, but the assumptions we make about ourselves, our abilities, and what is possible.',
      'Limiting beliefs are deeply held thoughts or assumptions that may restrict how we see ourselves, approach challenges, make decisions, and respond to opportunities. Beliefs such as “I am not capable enough,” “I am too old to change careers,” “I must be perfect to succeed,” or “People like me don\'t get these opportunities” can influence behaviour—even when they have not been fully examined.',
      'EduMindWell’s Overcoming Limiting Beliefs workshop helps professionals identify unhelpful beliefs, examine the evidence behind them, develop more balanced perspectives, and take practical steps towards personal and professional growth. The objective is not to replace every negative thought with unrealistic positivity. It is to develop a more flexible, evidence-based mindset that allows you to recognise your abilities, acknowledge challenges, and explore possibilities with greater confidence.',
    ],
    image: '/professional-limiting-beliefs.jpg',
    imageAlt: 'A professional arranging ideas on a wall of sticky notes',
    learningComponents: [
      { title: 'Recognising Limiting Beliefs and Their Possible Origins', points: ['Identify recurring thoughts and assumptions that may hold you back at work or in life.', 'Explore how past experiences, criticism, social expectations, comparison, and fear of failure can influence beliefs.', 'Recognise patterns such as imposter feelings, perfectionism, people-pleasing, and fear of rejection.', 'Understand the difference between a genuine limitation, a skill gap that can be addressed, and an assumption that deserves further examination.'], outcome: 'Become more aware of the beliefs influencing your decisions and recognise which ones may need to be reconsidered.' },
      { title: 'Understanding How Beliefs Influence Thoughts, Actions, and Choices', points: ['Explore the connection between beliefs, emotions, behaviour, and outcomes.', 'Recognise how fear of failure may lead to procrastination, avoidance, or missed opportunities.', 'Understand how assumptions about competence, success, and acceptance can influence professional interactions.', 'Identify how repeated patterns of behaviour may reinforce existing beliefs.', 'Reflect on how alternative interpretations can open up new choices.'], outcome: 'Understand how what you believe about yourself may influence what you attempt, how you respond, and which opportunities you pursue.' },
      { title: 'Challenging Unhelpful Assumptions with Evidence', points: ['Learn to question automatic thoughts rather than accepting them as facts.', 'Distinguish between evidence, assumptions, interpretations, and predictions.', 'Examine beliefs such as “I always fail,” “I cannot speak confidently,” or “I am not leadership material.”', 'Consider alternative explanations and perspectives.', 'Develop realistic, balanced beliefs that acknowledge both strengths and areas for improvement.'], outcome: 'Replace rigid assumptions with more flexible thinking grounded in evidence and experience.' },
      { title: 'Developing Empowering Self-Talk and a Growth Mindset', points: ['Recognise the impact of inner dialogue on confidence, motivation, and decision-making.', 'Practise replacing harsh self-criticism with constructive and realistic self-talk.', 'Shift from fixed conclusions such as “I cannot do this” to learning-oriented statements such as “I can develop this skill with practice.”', 'Build a healthier relationship with mistakes, feedback, and uncertainty.', 'Focus on progress, learning, and consistent effort rather than perfection.'], outcome: 'Develop an inner voice that supports learning, resilience, and constructive action without ignoring real challenges.' },
      { title: 'Taking Action Beyond Your Comfort Zone', points: ['Identify situations where fear or self-doubt prevents you from taking meaningful action.', 'Break intimidating goals into smaller, achievable steps.', 'Practise taking calculated risks while considering potential benefits, challenges, and available support.', 'Build confidence through preparation, practice, and real-world experience.', 'Create an action plan to explore opportunities that align with your personal or professional goals.'], outcome: 'Move from awareness to action by taking manageable steps that help you test assumptions and build confidence through experience.' },
    ],
    activities: [
      { title: 'My Inner Script', description: 'Identify recurring self-talk patterns and explore how they influence decisions and behaviour.' },
      { title: 'Fact or Assumption?', description: 'Examine common workplace beliefs and practise separating evidence from interpretation.' },
      { title: 'Reframe the Belief', description: 'Transform unhelpful assumptions into realistic, constructive alternatives.' },
      { title: 'The Evidence Challenge', description: 'Identify past experiences, strengths, and examples that support a more balanced view of personal capabilities.' },
      { title: 'One Step Beyond', description: 'Choose a manageable action that challenges an unhelpful assumption, such as sharing an idea, requesting feedback, or exploring a new responsibility.' },
      { title: 'My Growth Action Plan', description: 'Develop a practical plan with a target belief, a small action, possible obstacles, and ways to measure progress.' },
    ],
    benefits: ['Recognise beliefs that may limit confidence and professional growth.', 'Develop greater self-awareness and a more balanced view of their abilities.', 'Challenge unhelpful assumptions using evidence and alternative perspectives.', 'Manage self-doubt and fear of failure more constructively.', 'Approach feedback, mistakes, and new challenges with a learning mindset.', 'Communicate ideas and express their capabilities with greater confidence.', 'Become more willing to explore opportunities and take calculated risks.', 'Set realistic goals and translate intentions into practical action.', 'Develop greater adaptability and openness to change.'],
    audience: ['This workshop is suitable for professionals across industries and experience levels, including employees, managers, team leaders, entrepreneurs, business owners, emerging leaders, and individuals navigating career transitions or new responsibilities.', 'It is particularly valuable for those who experience self-doubt, hesitate to pursue opportunities, struggle with perfectionism, fear criticism, or wish to develop a more confident and growth-oriented approach to work and life.'],
    approach: ['Reflective exercises', 'Real-life scenarios', 'Group discussions', 'Guided activities', 'Self-awareness', 'Evidence-based reflection', 'Skill development', 'Practical action'],
    approachIntro: 'At EduMindWell, we believe that personal growth begins when we become willing to question the assumptions that shape our choices. Our workshops are interactive, experiential, and practical. Through reflective exercises, real-life scenarios, group discussions, and guided activities, participants learn to identify unhelpful beliefs, examine them objectively, and explore more constructive ways of thinking and acting.',
    approachClosing: 'The focus is not on unrealistic positive thinking or suggesting that mindset alone can overcome every obstacle. Instead, participants learn to combine self-awareness with evidence, skill development, practical action, and appropriate support. Because meaningful change happens when new perspectives are translated into everyday choices.',
    closingStatement: 'Your Beliefs Need Not Define Your Boundaries.',
    closingSupport: 'Recognise the thoughts that may be holding you back, challenge the assumptions behind them, and take purposeful steps towards the opportunities you want to explore.',
  },
  'time-and-priority-management': {
    slug: 'time-and-priority-management',
    title: 'Time and Priority Management',
    tagline: 'Take Control of Your Time. Prioritise What Matters. Achieve More with Less Stress.',
    supportingTagline: 'Plan with Purpose. Work with Focus. Make Every Moment Count.',
    overview: [
      "In today's fast-paced professional environment, managing time effectively is about more than maintaining a busy schedule. It is about knowing what matters most, making informed choices, managing competing priorities, and using available time productively without compromising well-being.",
      'Professionals often juggle multiple responsibilities, meetings, deadlines, interruptions, and personal commitments. When everything feels urgent, it can become difficult to focus on high-priority tasks, maintain momentum, and achieve a healthy balance between work and life.',
      'EduMindWell’s Time Management and Productivity workshop equips professionals with practical strategies to prioritise responsibilities, plan realistically, overcome avoidable procrastination, manage interruptions, and improve everyday productivity. The focus is not on doing more at every moment, but on working smarter, focusing on what matters, and creating sustainable habits that support consistent performance.',
    ],
    image: '/professional-time-priority.jpg',
    imageAlt: 'A facilitator presenting to professionals in a meeting room',
    learningComponents: [
      { title: 'Prioritising Tasks and Responsibilities', points: ['Distinguish between urgent tasks and important responsibilities.', 'Identify activities that contribute most to your professional goals.', 'Use practical prioritisation techniques to organise competing demands.', 'Recognise low-value activities that consume time without meaningful results.', 'Make informed decisions about what to do now, schedule for later, delegate, or reconsider.'], outcome: 'Focus your time and energy on the tasks that make the greatest difference.' },
      { title: 'Planning Schedules and Setting Realistic Deadlines', points: ['Create structured daily and weekly plans aligned with your responsibilities.', 'Break large projects into smaller, manageable steps.', 'Estimate the time required for tasks more realistically.', 'Set achievable deadlines while allowing room for unexpected demands.', 'Use calendars, task lists, time blocking, and planning routines effectively.'], outcome: 'Replace last-minute scrambling with purposeful planning and realistic commitments.' },
      { title: 'Overcoming Distractions and Avoidable Procrastination', points: ['Identify personal and workplace distractions that interrupt concentration.', 'Understand common reasons for procrastination, including task overwhelm, uncertainty, and fear of getting started.', 'Use practical techniques to begin difficult tasks and maintain momentum.', 'Create focused work periods and reduce unnecessary digital interruptions.', 'Develop routines that support consistency and completion.'], outcome: 'Improve your ability to focus, get started, and follow through on important work.' },
      { title: 'Delegating, Setting Boundaries, and Managing Interruptions', points: ['Understand when to delegate tasks and how to communicate expectations clearly.', 'Recognise the difference between being helpful and taking on more than you can reasonably manage.', 'Set respectful boundaries around time, availability, and workload.', 'Handle unplanned requests and interruptions without losing sight of priorities.', 'Communicate deadlines and competing commitments proactively.'], outcome: 'Protect time for meaningful work while maintaining effective professional relationships.' },
      { title: 'Building Sustainable Productivity Habits', points: ['Identify personal productivity patterns, strengths, and time-management challenges.', 'Establish routines for planning, reviewing progress, and completing tasks.', 'Balance focused work with appropriate breaks and recovery time.', 'Monitor progress and adjust plans when priorities change.', 'Create an action plan for improving productivity at work and managing personal responsibilities.'], outcome: 'Turn time-management techniques into practical habits that support consistency, clarity, and sustainable performance.' },
    ],
    activities: [
      { title: 'Where Does My Time Go?', description: 'Reflect on how time is currently spent and identify opportunities to use it more effectively.' },
      { title: 'The Priority Challenge', description: 'Organise a set of competing tasks and decide what to do first, schedule, delegate, or reconsider.' },
      { title: 'Beat the Procrastination Loop', description: 'Identify a task you have been postponing and break it into achievable next steps.' },
      { title: 'Distraction Audit', description: 'Recognise common interruptions and create strategies to protect focused work time.' },
      { title: 'The Delegation Dilemma', description: 'Explore realistic workplace situations involving workload, boundaries, and delegation.' },
      { title: 'My Productivity Blueprint', description: 'Develop a personalised daily or weekly action plan with priorities, time blocks, deadlines, and review points.' },
    ],
    benefits: ['Organise tasks and responsibilities more effectively.', 'Prioritise high-impact activities and manage competing demands.', 'Plan schedules and set realistic deadlines.', 'Reduce avoidable procrastination and unnecessary distractions.', 'Improve focus, task completion, and follow-through.', 'Delegate appropriately and manage interruptions constructively.', 'Establish healthier boundaries around workload and availability.', 'Reduce avoidable overwhelm through better planning and clearer priorities.', 'Balance professional commitments with personal responsibilities.', 'Build sustainable productivity habits that support consistent performance.'],
    audience: ['This workshop is suitable for professionals across industries and experience levels, including employees, managers, team leaders, entrepreneurs, business owners, project managers, and individuals managing multiple responsibilities or deadlines.', 'It is particularly valuable for professionals who feel overwhelmed by competing priorities, struggle to stay organised, frequently postpone important tasks, or want to make more effective use of their time.'],
    approach: ['Interactive exercises', 'Workplace scenarios', 'Self-assessment', 'Practical planning tools', 'Prioritisation exercises', 'Discussions', 'Guided reflection', 'Practical application'],
    approachIntro: 'At EduMindWell, we believe that effective time management begins with clarity about priorities and grows through consistent, intentional action. Our workshops are interactive, experiential, and practical. Through real-life workplace scenarios, prioritisation exercises, discussions, and guided reflection, participants explore their current habits and identify strategies suited to their roles and working styles.',
    approachClosing: 'The emphasis is on practical application—not simply filling calendars or creating longer to-do lists. Participants learn to make better choices about how they use their time, manage their responsibilities, and protect their capacity to perform effectively.',
    closingStatement: 'Take Charge of Your Time. Create Space for What Matters.',
    closingSupport: 'Empower yourself and your team with the skills to prioritise effectively, improve productivity, manage competing demands, and work with greater focus and confidence.',
  },
  'creative-visualization-for-goal-achievement': {
    slug: 'creative-visualization-for-goal-achievement',
    title: 'Creative Visualization for Goal Achievement',
    tagline: 'Visualize Your Goals. Strengthen Your Focus. Turn Intentions into Action.',
    supportingTagline: 'See the Possibilities. Believe in Your Progress. Take Purposeful Action.',
    overview: [
      'Achieving meaningful goals begins with clarity about what we want and a commitment to the actions required to get there. Yet, even capable and motivated professionals can struggle with unclear priorities, self-doubt, competing responsibilities, or difficulty maintaining consistency.',
      'Creative visualization is a mental practice in which individuals imagine themselves taking purposeful actions and working towards desired outcomes. When combined with realistic planning, preparation, and consistent effort, it can help people clarify their goals, mentally rehearse important situations, and strengthen their focus on the steps ahead.',
      'EduMindWell’s Creative Visualization for Goal Achievement workshop helps professionals connect their aspirations with practical action. Participants explore guided visualization, goal-setting techniques, obstacle planning, and habit-building strategies to create a clearer path towards their personal and professional objectives. The focus is not simply on imagining success, but on using visualization as a tool to prepare, plan, and take meaningful action.',
    ],
    image: '/professional-creative-visualization.jpg',
    imageAlt: 'A professional reflecting and writing in a journal',
    learningComponents: [
      { title: 'Defining Clear and Meaningful Goals', points: ['Identify personal and professional aspirations and clarify what success means to you.', 'Translate broad ambitions into specific, realistic, and actionable goals.', 'Align goals with your values, priorities, strengths, and long-term vision.', 'Break larger objectives into manageable milestones.', 'Identify meaningful ways to track progress and review your goals.'], outcome: 'Develop a clear sense of direction and understand the steps required to move towards your goals.' },
      { title: 'Practising Creative Visualization', points: ['Understand how mental imagery can be used to prepare for real-life situations.', 'Practise guided visualization to imagine yourself approaching important tasks with focus and confidence.', 'Mentally rehearse presentations, difficult conversations, interviews, leadership situations, or other professional challenges.', 'Visualize the process of working towards a goal, not just the final result.', 'Use visualization as a preparation technique while recognising that outcomes depend on many factors.'], outcome: 'Use purposeful mental rehearsal to prepare for action and approach important situations with greater clarity.' },
      { title: 'Connecting Visualization with Action and Consistent Habits', points: ['Translate imagined outcomes into specific daily and weekly actions.', 'Identify the skills, resources, and preparation needed to achieve your goals.', 'Establish routines that support progress and consistency.', 'Use reminders and progress reviews to stay connected with your priorities.', 'Recognise how small, repeated actions contribute to long-term development.'], outcome: 'Bridge the gap between what you envision and what you consistently do.' },
      { title: 'Anticipating Obstacles and Building Solutions', points: ['Identify potential barriers, distractions, and competing commitments.', 'Recognise self-doubt and unhelpful assumptions that may interfere with progress.', 'Develop practical responses to setbacks and unexpected changes.', 'Create if-then plans, such as “If an urgent task disrupts my schedule, then I will reschedule my priority task for a specific time.”', 'Practise adapting your approach without losing sight of your broader objective.'], outcome: 'Prepare for challenges instead of relying on motivation alone.' },
      { title: 'Creating a Personal Goal Achievement Plan', points: ['Select a meaningful goal and define the next steps towards it.', 'Establish milestones, realistic timelines, and measurable indicators of progress.', 'Combine visualization with planning, accountability, and regular reflection.', 'Identify the support and resources required to move forward.', 'Develop a personal action plan that can be implemented immediately.'], outcome: 'Leave with a structured, practical roadmap for turning intentions into action.' },
    ],
    activities: [
      { title: 'My Vision, My Direction', description: 'Reflect on personal and professional aspirations and identify what matters most.' },
      { title: 'Guided Visualization Experience', description: 'Mentally rehearse a meaningful professional goal or upcoming challenge.' },
      { title: 'See the Process, Not Just the Outcome', description: 'Identify the actions, preparation, and habits required to achieve a desired result.' },
      { title: 'Obstacle-to-Opportunity Mapping', description: 'Anticipate likely challenges and develop realistic response strategies.' },
      { title: 'Milestone Mapping', description: 'Break a long-term goal into manageable steps with timelines and progress indicators.' },
      { title: 'My Goal Achievement Blueprint', description: 'Create an individual plan linking visualization, preparation, consistent action, and review.' },
    ],
    benefits: ['Develop greater clarity about personal and professional goals.', 'Use mental rehearsal to prepare for important tasks and situations.', 'Strengthen focus, motivation, and commitment to meaningful objectives.', 'Translate aspirations into realistic plans and achievable milestones.', 'Anticipate obstacles and develop constructive responses.', 'Build habits that support consistent progress.', 'Approach professional challenges with greater preparation and confidence.', 'Review progress and adjust strategies when circumstances change.'],
    audience: ['This workshop is suitable for professionals across industries and experience levels, including employees, managers, team leaders, entrepreneurs, business owners, emerging leaders, and individuals pursuing career development or personal growth.', 'It is especially valuable for those who want to clarify their direction, prepare for important milestones, strengthen goal-oriented habits, or bring greater structure to their personal and professional ambitions.'],
    approach: ['Experiential learning', 'Real-life workplace scenarios', 'Interactive activities', 'Guided visualization', 'Discussions', 'Individual reflection', 'Obstacle planning', 'Practical strategies'],
    approachIntro: 'At EduMindWell, we believe that a clear vision provides direction, but purposeful action creates progress. Our workshops combine experiential learning, real-life workplace scenarios, interactive activities, guided visualization, discussions, and individual reflection. Participants are encouraged to explore their aspirations, mentally rehearse meaningful actions, identify possible obstacles, and develop realistic strategies for moving forward.',
    approachClosing: 'Visualization is presented as a practical preparation and motivation technique—not as a guarantee of success or a substitute for effort, skills, planning, and adaptability.',
    closingStatement: 'Envision Your Future. Take Action Today.',
    closingSupport: 'Bring greater clarity, focus, and purpose to your goals. Learn to combine visualization with practical planning and consistent action to make meaningful progress.',
  },
  'growth-mindset-with-gratitude-journaling': {
    slug: 'growth-mindset-with-gratitude-journaling',
    title: 'Growth Mindset with Gratitude Journaling',
    tagline: 'Embrace Learning. Appreciate Progress. Grow with Purpose.',
    supportingTagline: 'Learn from Every Experience. Appreciate What You Have. Become Who You Can Be.',
    overview: [
      'Professional growth is not only about achieving targets or acquiring new skills. It also involves being open to feedback, learning from mistakes, adapting to change, and recognising progress along the way.',
      'In demanding work environments, professionals can become so focused on deadlines, performance expectations, and future goals that they overlook their achievements, strengths, and opportunities for learning. Setbacks may feel discouraging, while everyday successes can go unnoticed.',
      'A growth mindset encourages the belief that abilities and skills can be developed through learning, practice, effective strategies, and feedback. Gratitude journaling complements this approach by creating a regular opportunity to reflect on positive experiences, acknowledge support, and recognise meaningful progress.',
      'EduMindWell’s Growth Mindset with Gratitude Journaling workshop helps professionals develop a more constructive approach to challenges while building a practical habit of appreciation and reflection. The aim is to balance ambition with awareness, continuous improvement with self-acceptance, and future goals with appreciation for the progress already made.',
    ],
    image: '/professional-growth-gratitude.jpg',
    imageAlt: 'Professionals taking part in a guided mindfulness session',
    learningComponents: [
      { title: 'Understanding Fixed and Growth Mindsets', points: ['Explore the difference between a fixed mindset and a growth mindset.', 'Recognise how beliefs about ability can influence performance, confidence, and willingness to try.', 'Identify fixed-mindset responses such as avoiding challenges, fearing mistakes, or interpreting feedback as personal criticism.', 'Practise replacing rigid conclusions with learning-oriented questions.', 'Understand that a growth mindset involves effort, effective strategies, feedback, and support—not effort alone.'], outcome: 'Approach challenges with greater curiosity and recognise that skills can develop through purposeful learning and practice.' },
      { title: 'Reframing Mistakes and Challenges as Learning Opportunities', points: ['Understand how setbacks can provide information for improvement.', 'Distinguish between a disappointing outcome and your overall capability or potential.', 'Learn to review mistakes without excessive self-criticism.', 'Identify lessons from difficult projects, missed targets, feedback, and workplace challenges.', 'Develop constructive responses to uncertainty, change, and unexpected outcomes.'], outcome: 'Move from “I failed, so I cannot do this” towards “What can this experience teach me, and what can I try differently?”' },
      { title: 'Recognising Effort, Progress, and Areas for Improvement', points: ['Identify personal strengths and skills developed through experience.', 'Recognise small wins and progress that may otherwise go unnoticed.', 'Appreciate persistence, collaboration, creativity, and responsible decision-making.', 'Use feedback and self-reflection to identify areas for further development.', 'Celebrate progress while remaining open to improvement.'], outcome: 'Develop a balanced view of your growth by acknowledging what is working and identifying what you can improve.' },
      { title: 'Practising Gratitude Journaling and Positive Reflection', points: ['Understand gratitude as the intentional practice of noticing and appreciating meaningful aspects of everyday life.', 'Learn a simple structure for recording moments, people, experiences, and opportunities you value.', 'Reflect on support received from colleagues, mentors, family, and others.', 'Recognise positive experiences at work without ignoring challenges or difficult emotions.', 'Use gratitude journaling to develop a regular habit of reflection and appreciation.'], outcome: 'Make space to notice what is meaningful and valuable, even while working towards new goals.' },
      { title: 'Building Daily Habits for Continuous Growth', points: ['Create a realistic daily or weekly reflection routine.', 'Combine gratitude with questions about learning, progress, and improvement.', 'Use constructive self-talk when facing difficulties.', 'Set small, achievable development goals and review progress regularly.', 'Build habits that support adaptability, appreciation, and continuous learning.'], outcome: 'Turn growth mindset and gratitude into sustainable practices that support everyday professional development.' },
    ],
    activities: [
      { title: 'Fixed Mindset or Growth Mindset?', description: 'Explore common workplace situations and identify different ways of responding to challenges.' },
      { title: 'Reframe the Setback', description: 'Examine a difficult experience and identify lessons, alternative strategies, and constructive next steps.' },
      { title: 'Small Wins, Big Progress', description: 'Recognise achievements, improvements, and efforts that may have gone unnoticed.' },
      { title: 'The Gratitude Pause', description: 'Reflect on people, opportunities, and experiences that have positively influenced your professional or personal journey.' },
      { title: 'Three Things I Appreciate', description: 'Practise a simple gratitude journaling exercise that can be repeated independently.' },
      { title: 'Feedback to Growth', description: 'Turn constructive feedback into a practical learning and development plan.' },
      { title: 'My 7-Day Growth and Gratitude Challenge', description: 'Create a simple routine combining daily appreciation, one learning reflection, and one action for improvement.' },
    ],
    benefits: ['Develop a more flexible, learning-oriented mindset.', 'Approach challenges and setbacks with greater openness.', 'Respond to feedback more constructively.', 'Recognise strengths, progress, and areas for improvement.', 'Build a regular practice of gratitude and positive reflection.', 'Appreciate meaningful workplace relationships and support.', 'Strengthen perseverance and adaptability.', 'Develop greater awareness of everyday positive experiences.', 'Establish practical habits that support personal and professional growth.'],
    audience: ['This workshop is suitable for professionals across industries, including employees, managers, team leaders, entrepreneurs, business owners, HR professionals, and teams seeking to encourage continuous learning and workplace well-being.', 'It is particularly relevant for individuals navigating change, managing demanding responsibilities, developing new skills, or looking to balance professional ambition with greater appreciation and reflection.'],
    approach: ['Experiential learning', 'Real-life workplace case studies', 'Interactive activities', 'Group discussions', 'Individual reflection', 'Guided meditation where appropriate', 'Reframing unhelpful thinking', 'Practical journaling techniques'],
    approachIntro: 'At EduMindWell, we believe that growth helps us move forward, while gratitude helps us recognise the value of the journey. Our workshops combine experiential learning, real-life workplace and professional case studies, interactive activities, group discussions, and individual reflection. Guided meditation or a brief mindfulness exercise may be included where appropriate.',
    approachClosing: 'Participants explore how they respond to challenges, practise reframing unhelpful thinking, and learn simple gratitude journaling techniques they can use in everyday life. The approach is practical and balanced: gratitude does not mean ignoring difficulties, and a growth mindset does not mean expecting constant improvement. Instead, participants learn to acknowledge challenges honestly, appreciate what is meaningful, and identify constructive next steps.',
    closingStatement: 'Grow with Intention. Appreciate the Journey.',
    closingSupport: 'Encourage a workplace culture where people remain open to learning, recognise progress, appreciate one another, and approach challenges with a constructive mindset.',
  },
}

export function getProfessionalWorkshop(slug: string) {
  return professionalWorkshops[slug]
}
