export const questions = [
  {
    id: 1,
    domain: "People",
    type: "single",
    stem: "You are managing a project with a diverse team spread across multiple time zones. What is the BEST approach to ensure effective communication?",
    choices: {
      a: "Schedule all meetings during business hours in the project manager's time zone",
      b: "Establish communication protocols that accommodate different time zones and document all decisions",
      c: "Require all team members to work during the same hours",
      d: "Use only asynchronous communication methods",
    },
    correct: ["b"],
    explanation:
      "Effective communication in a distributed team requires establishing protocols that work for everyone and documenting decisions to ensure clarity across time zones.",
    references: "PMBOK 5th Edition - Communications Management",
  },
  {
    id: 2,
    domain: "Process",
    type: "multi",
    stem: "Which of the following are outputs of the Develop Project Charter process?",
    choices: {
      a: "Project Charter",
      b: "Project Management Plan",
      c: "Stakeholder Register",
      d: "Project Scope Statement",
    },
    correct: ["a", "c"],
    explanation:
      "The Develop Project Charter process produces the Project Charter and Stakeholder Register. The Project Management Plan is developed later, and the Project Scope Statement is part of the Project Management Plan.",
    references: "PMBOK 5th Edition - Project Integration Management",
  },
  {
    id: 3,
    domain: "Business Environment",
    type: "single",
    stem: "Your organization is implementing a new strategic initiative that requires significant changes to existing processes. What is the PRIMARY responsibility of the project manager?",
    choices: {
      a: "Ensure the project is completed on time and within budget",
      b: "Align the project with organizational strategy and manage stakeholder expectations",
      c: "Make all strategic decisions for the organization",
      d: "Replace the existing processes immediately",
    },
    correct: ["b"],
    explanation:
      "The project manager must ensure alignment with organizational strategy and manage stakeholder expectations while delivering project objectives.",
    references: "PMBOK 5th Edition - Project Management Framework",
  },
  {
    id: 4,
    domain: "People",
    type: "single",
    stem: "A team member is consistently missing deadlines and producing low-quality work. As a project manager, what should you do FIRST?",
    choices: {
      a: "Remove the team member from the project",
      b: "Have a private conversation to understand the root cause",
      c: "Report the issue to senior management",
      d: "Reassign all their tasks to other team members",
    },
    correct: ["b"],
    explanation:
      "The first step should be to understand the root cause through a private conversation. There may be underlying issues such as lack of skills, personal problems, or unclear expectations.",
    references: "PMBOK 5th Edition - Human Resource Management",
  },
  {
    id: 5,
    domain: "Process",
    type: "single",
    stem: "What is the primary purpose of the Manage Stakeholder Engagement process?",
    choices: {
      a: "Identify all project stakeholders",
      b: "Communicate project status to stakeholders",
      c: "Interact with stakeholders to satisfy their needs and address issues",
      d: "Plan stakeholder communication",
    },
    correct: ["c"],
    explanation:
      "Manage Stakeholder Engagement focuses on interacting with stakeholders to satisfy their needs and address any issues that arise during the project.",
    references: "PMBOK 5th Edition - Stakeholder Management",
  },
  {
    id: 6,
    domain: "Business Environment",
    type: "multi",
    stem: "Which of the following are examples of organizational process assets?",
    choices: {
      a: "Project templates and historical data",
      b: "Organizational policies and procedures",
      c: "Team member skills and experience",
      d: "Lessons learned from previous projects",
    },
    correct: ["a", "b", "d"],
    explanation:
      "Organizational process assets include templates, historical data, policies, procedures, and lessons learned. Team member skills are considered enterprise environmental factors, not process assets.",
    references: "PMBOK 5th Edition - Project Management Framework",
  },
  {
    id: 7,
    domain: "People",
    type: "single",
    stem: "You are developing a project team. Which of the following is the BEST approach to improve team performance?",
    choices: {
      a: "Increase the number of team members",
      b: "Provide training and development opportunities",
      c: "Implement strict monitoring and control",
      d: "Reduce project scope to reduce workload",
    },
    correct: ["b"],
    explanation:
      "Providing training and development opportunities is the best way to improve team performance and competency levels.",
    references: "PMBOK 5th Edition - Human Resource Management",
  },
  {
    id: 8,
    domain: "Process",
    type: "single",
    stem: "What is the primary input to the Develop Project Management Plan process?",
    choices: {
      a: "Project Charter",
      b: "Stakeholder Register",
      c: "Project Scope Statement",
      d: "Work Breakdown Structure",
    },
    correct: ["a"],
    explanation:
      "The Project Charter is the primary input to the Develop Project Management Plan process. It authorizes the project and provides high-level requirements.",
    references: "PMBOK 5th Edition - Project Integration Management",
  },
  {
    id: 9,
    domain: "Business Environment",
    type: "single",
    stem: "Your project is affected by changes in government regulations. This is an example of which type of risk?",
    choices: {
      a: "Technical risk",
      b: "External risk",
      c: "Organizational risk",
      d: "Resource risk",
    },
    correct: ["b"],
    explanation:
      "Changes in government regulations are external risks that are outside the project's direct control but can significantly impact the project.",
    references: "PMBOK 5th Edition - Risk Management",
  },
  {
    id: 10,
    domain: "People",
    type: "multi",
    stem: "Which of the following are components of emotional intelligence?",
    choices: {
      a: "Self-awareness",
      b: "Self-regulation",
      c: "Technical expertise",
      d: "Empathy",
    },
    correct: ["a", "b", "d"],
    explanation:
      "Emotional intelligence includes self-awareness, self-regulation, motivation, empathy, and social skills. Technical expertise is not a component of emotional intelligence.",
    references: "PMBOK 5th Edition - Human Resource Management",
  },
  {
    id: 11,
    domain: "Process",
    type: "single",
    stem: "Which process group includes activities to ensure that project work is performed to meet the quality standards?",
    choices: {
      a: "Initiating",
      b: "Planning",
      c: "Executing",
      d: "Monitoring and Controlling",
    },
    correct: ["d"],
    explanation:
      "The Monitoring and Controlling process group includes activities to ensure that project work meets quality standards and project requirements.",
    references: "PMBOK 5th Edition - Project Management Framework",
  },
  {
    id: 12,
    domain: "Business Environment",
    type: "single",
    stem: "What is the primary benefit of using a project management office (PMO)?",
    choices: {
      a: "To eliminate all project risks",
      b: "To standardize project management practices and improve project success rates",
      c: "To replace project managers",
      d: "To reduce project costs by 50%",
    },
    correct: ["b"],
    explanation:
      "A PMO standardizes project management practices, provides governance, and helps improve project success rates across the organization.",
    references: "PMBOK 5th Edition - Project Management Framework",
  },
  {
    id: 13,
    domain: "People",
    type: "single",
    stem: "You are managing a conflict between two team members. What is the BEST conflict resolution approach?",
    choices: {
      a: "Avoid the conflict and hope it resolves itself",
      b: "Side with the more senior team member",
      c: "Use a collaborative approach to find a win-win solution",
      d: "Impose a solution that favors the project",
    },
    correct: ["c"],
    explanation:
      "A collaborative approach to conflict resolution seeks to find a win-win solution that addresses the concerns of both parties and benefits the project.",
    references: "PMBOK 5th Edition - Human Resource Management",
  },
  {
    id: 14,
    domain: "Process",
    type: "multi",
    stem: "Which of the following are inputs to the Plan Quality Management process?",
    choices: {
      a: "Project Management Plan",
      b: "Stakeholder Register",
      c: "Enterprise Environmental Factors",
      d: "Quality Metrics",
    },
    correct: ["a", "b", "c"],
    explanation:
      "Inputs to Plan Quality Management include the Project Management Plan, Stakeholder Register, and Enterprise Environmental Factors. Quality Metrics are outputs, not inputs.",
    references: "PMBOK 5th Edition - Quality Management",
  },
  {
    id: 15,
    domain: "Business Environment",
    type: "single",
    stem: "Your organization operates in a highly regulated industry. How should this affect your project planning?",
    choices: {
      a: "Ignore regulatory requirements to speed up the project",
      b: "Incorporate compliance requirements into the project scope and planning",
      c: "Handle compliance issues after project completion",
      d: "Delegate compliance to the legal department",
    },
    correct: ["b"],
    explanation:
      "Regulatory requirements should be incorporated into project scope, planning, and execution to ensure compliance throughout the project lifecycle.",
    references: "PMBOK 5th Edition - Project Management Framework",
  },
  {
    id: 16,
    domain: "People",
    type: "single",
    stem: "What is the primary purpose of the Acquire Project Team process?",
    choices: {
      a: "To identify project stakeholders",
      b: "To obtain human resources needed to complete project work",
      c: "To develop team members' skills",
      d: "To manage team member performance",
    },
    correct: ["b"],
    explanation:
      "The Acquire Project Team process focuses on obtaining the human resources needed to complete the project work.",
    references: "PMBOK 5th Edition - Human Resource Management",
  },
  {
    id: 17,
    domain: "Process",
    type: "single",
    stem: "Which of the following is the BEST definition of a project?",
    choices: {
      a: "A permanent organizational structure",
      b: "A temporary endeavor undertaken to create a unique product, service, or result",
      c: "An ongoing operational activity",
      d: "A routine business process",
    },
    correct: ["b"],
    explanation:
      "A project is defined as a temporary endeavor undertaken to create a unique product, service, or result. It has a definite beginning and end.",
    references: "PMBOK 5th Edition - Project Management Framework",
  },
  {
    id: 18,
    domain: "Business Environment",
    type: "multi",
    stem: "Which of the following are examples of enterprise environmental factors?",
    choices: {
      a: "Organizational culture and structure",
      b: "Market conditions",
      c: "Project team composition",
      d: "Government regulations",
    },
    correct: ["a", "b", "d"],
    explanation:
      "Enterprise environmental factors include organizational culture, market conditions, and government regulations. Project team composition is an organizational process asset.",
    references: "PMBOK 5th Edition - Project Management Framework",
  },
  {
    id: 19,
    domain: "People",
    type: "single",
    stem: "You are managing a virtual team with members from different cultures. What is the MOST important consideration?",
    choices: {
      a: "Require all team members to follow the project manager's cultural norms",
      b: "Ignore cultural differences to maintain project focus",
      c: "Develop cultural awareness and adapt communication styles accordingly",
      d: "Assign all work to team members from the same culture",
    },
    correct: ["c"],
    explanation:
      "Developing cultural awareness and adapting communication styles is essential for managing virtual teams with diverse cultural backgrounds.",
    references: "PMBOK 5th Edition - Human Resource Management",
  },
  {
    id: 20,
    domain: "Process",
    type: "single",
    stem: "What is the primary purpose of the Validate Scope process?",
    choices: {
      a: "To ensure that all project work has been completed",
      b: "To obtain formal acceptance of the completed project deliverables",
      c: "To identify scope changes",
      d: "To update the project scope statement",
    },
    correct: ["b"],
    explanation:
      "The Validate Scope process focuses on obtaining formal acceptance of the completed project deliverables from the customer or sponsor.",
    references: "PMBOK 5th Edition - Scope Management",
  },
  {
    id: 21,
    domain: "Business Environment",
    type: "single",
    stem: "Your project is part of a larger program. How should this affect your project management approach?",
    choices: {
      a: "Manage the project independently without considering the program",
      b: "Align project objectives with program objectives and coordinate with other projects",
      c: "Let the program manager handle all project decisions",
      d: "Ignore program-level constraints",
    },
    correct: ["b"],
    explanation:
      "Projects within a program must align their objectives with program objectives and coordinate with other projects to ensure overall program success.",
    references: "PMBOK 5th Edition - Project Management Framework",
  },
  {
    id: 22,
    domain: "People",
    type: "multi",
    stem: "Which of the following are benefits of team building activities?",
    choices: {
      a: "Improved communication and trust",
      b: "Increased project costs",
      c: "Enhanced team cohesion and morale",
      d: "Reduced project schedule",
    },
    correct: ["a", "c"],
    explanation:
      "Team building activities improve communication, trust, and team cohesion. While they may increase costs and not directly reduce schedule, the benefits to team performance are significant.",
    references: "PMBOK 5th Edition - Human Resource Management",
  },
  {
    id: 23,
    domain: "Process",
    type: "single",
    stem: "Which process is responsible for creating the Work Breakdown Structure (WBS)?",
    choices: {
      a: "Define Scope",
      b: "Create WBS",
      c: "Plan Scope Management",
      d: "Validate Scope",
    },
    correct: ["b"],
    explanation:
      "The Create WBS process is responsible for subdividing project work into smaller, manageable components.",
    references: "PMBOK 5th Edition - Scope Management",
  },
  {
    id: 24,
    domain: "Business Environment",
    type: "single",
    stem: "What is the primary role of a project sponsor?",
    choices: {
      a: "To manage day-to-day project activities",
      b: "To provide funding and executive support for the project",
      c: "To perform project work",
      d: "To manage project risks",
    },
    correct: ["b"],
    explanation:
      "The project sponsor provides funding, executive support, and helps remove organizational barriers to project success.",
    references: "PMBOK 5th Edition - Project Management Framework",
  },
  {
    id: 25,
    domain: "People",
    type: "single",
    stem: "You notice that a high-performing team member is becoming disengaged. What should you do?",
    choices: {
      a: "Ignore the issue and focus on project deliverables",
      b: "Have a conversation to understand their concerns and explore solutions",
      c: "Immediately reassign them to a different project",
      d: "Reduce their responsibilities",
    },
    correct: ["b"],
    explanation:
      "Understanding the root cause of disengagement through conversation is the best approach to retain high-performing team members.",
    references: "PMBOK 5th Edition - Human Resource Management",
  },
  {
    id: 26,
    domain: "Process",
    type: "multi",
    stem: "Which of the following are components of the Project Management Plan?",
    choices: {
      a: "Scope Management Plan",
      b: "Schedule Management Plan",
      c: "Risk Register",
      d: "Communications Management Plan",
    },
    correct: ["a", "b", "d"],
    explanation:
      "The Project Management Plan includes various subsidiary plans such as Scope, Schedule, and Communications Management Plans. The Risk Register is an output of risk management processes.",
    references: "PMBOK 5th Edition - Project Integration Management",
  },
  {
    id: 27,
    domain: "Business Environment",
    type: "single",
    stem: "Your project has been approved by the sponsor. What is the NEXT step?",
    choices: {
      a: "Begin project execution immediately",
      b: "Develop the Project Management Plan",
      c: "Identify all project risks",
      d: "Acquire the project team",
    },
    correct: ["b"],
    explanation:
      "After project approval, the next step is to develop the Project Management Plan, which guides all subsequent project activities.",
    references: "PMBOK 5th Edition - Project Integration Management",
  },
  {
    id: 28,
    domain: "People",
    type: "single",
    stem: "What is the BEST way to motivate a project team?",
    choices: {
      a: "Threaten consequences for missed deadlines",
      b: "Provide clear goals, recognition, and opportunities for growth",
      c: "Micromanage all team activities",
      d: "Offer only monetary incentives",
    },
    correct: ["b"],
    explanation:
      "Motivation is best achieved through clear goals, recognition of achievements, and opportunities for professional growth and development.",
    references: "PMBOK 5th Edition - Human Resource Management",
  },
  {
    id: 29,
    domain: "Process",
    type: "single",
    stem: "Which of the following is the PRIMARY purpose of project monitoring and controlling?",
    choices: {
      a: "To ensure project work is performed according to project requirements",
      b: "To identify and manage changes",
      c: "To measure project performance against baselines",
      d: "All of the above",
    },
    correct: ["d"],
    explanation:
      "Monitoring and Controlling encompasses ensuring work is performed correctly, managing changes, and measuring performance against baselines.",
    references: "PMBOK 5th Edition - Project Management Framework",
  },
  {
    id: 30,
    domain: "Business Environment",
    type: "multi",
    stem: "Which of the following are responsibilities of the project manager?",
    choices: {
      a: "Delivering project objectives",
      b: "Managing stakeholder expectations",
      c: "Making all organizational decisions",
      d: "Ensuring project compliance with policies",
    },
    correct: ["a", "b", "d"],
    explanation:
      "Project managers are responsible for delivering objectives, managing stakeholder expectations, and ensuring compliance. Making all organizational decisions is not a project manager responsibility.",
    references: "PMBOK 5th Edition - Project Management Framework",
  },
]

export const integrationFlashcards = [
  {
    question: "What is the primary purpose of the Develop Project Charter process?",
    answer:
      "To formally authorize the project and provide the project manager with authority to apply resources to project activities.",
  },
  {
    question: "What are the main outputs of the Develop Project Charter process?",
    answer: "Project Charter and Stakeholder Register.",
  },
  {
    question: "What is included in the Project Charter?",
    answer: "Project purpose, high-level requirements, success criteria, and authorization for the project manager.",
  },
  {
    question: "What is the primary input to the Develop Project Management Plan process?",
    answer: "The Project Charter, which authorizes the project and provides high-level requirements.",
  },
  {
    question: "What does the Project Management Plan include?",
    answer:
      "Subsidiary plans for scope, schedule, cost, quality, resources, communications, risk, procurement, and stakeholder management.",
  },
]

export const scopeFlashcards = [
  {
    question: "What is the primary purpose of the Plan Scope Management process?",
    answer: "To establish how the project scope will be defined, validated, and controlled.",
  },
  {
    question: "What is the primary output of the Define Scope process?",
    answer: "The Project Scope Statement, which describes the project deliverables and work to be performed.",
  },
  {
    question: "What is the Work Breakdown Structure (WBS)?",
    answer: "A hierarchical decomposition of the total scope of work to be carried out by the project team.",
  },
  {
    question: "What is the primary purpose of the Validate Scope process?",
    answer: "To obtain formal acceptance of the completed project deliverables from the customer or sponsor.",
  },
  {
    question: "What is the primary purpose of the Control Scope process?",
    answer: "To monitor project and product scope and manage changes to the scope baseline.",
  },
]

export const scheduleFlashcards = [
  {
    question: "What is the primary purpose of the Plan Schedule Management process?",
    answer:
      "To establish the policies, procedures, and documentation for planning, developing, managing, executing, and controlling the project schedule.",
  },
  {
    question: "What is the critical path in project scheduling?",
    answer: "The longest sequence of dependent activities that determines the minimum project duration.",
  },
  {
    question: "What is the primary output of the Develop Schedule process?",
    answer: "The Project Schedule, which includes planned start and finish dates for project activities.",
  },
  {
    question: "What is schedule variance?",
    answer:
      "The difference between the earned value and the planned value, indicating whether the project is ahead or behind schedule.",
  },
  {
    question: "What is the primary purpose of the Control Schedule process?",
    answer: "To monitor project schedule performance and manage changes to the schedule baseline.",
  },
]

export const costFlashcards = [
  {
    question: "What is the primary purpose of the Plan Cost Management process?",
    answer:
      "To establish the policies, procedures, and documentation for planning, managing, and controlling project costs.",
  },
  {
    question: "What is the primary output of the Estimate Costs process?",
    answer: "Cost estimates for project activities, which form the basis for the project budget.",
  },
  {
    question: "What is the primary output of the Determine Budget process?",
    answer: "The Project Budget, which is the approved cost baseline for the project.",
  },
  {
    question: "What is cost variance?",
    answer:
      "The difference between the earned value and the actual cost, indicating whether the project is under or over budget.",
  },
  {
    question: "What is the primary purpose of the Control Costs process?",
    answer: "To monitor project cost performance and manage changes to the cost baseline.",
  },
]

export const qualityFlashcards = [
  {
    question: "What is the primary purpose of the Plan Quality Management process?",
    answer: "To identify quality requirements and standards for the project and its deliverables.",
  },
  {
    question: "What is the difference between quality assurance and quality control?",
    answer:
      "Quality assurance focuses on the processes used to create deliverables, while quality control focuses on the deliverables themselves.",
  },
  {
    question: "What is the primary output of the Perform Quality Assurance process?",
    answer: "Quality improvement recommendations and corrective actions.",
  },
  {
    question: "What is the primary purpose of the Perform Quality Control process?",
    answer:
      "To monitor and record results of executing quality activities to assess performance and ensure deliverables meet quality standards.",
  },
  {
    question: "What is a quality metric?",
    answer: "A specific measurement or criterion used to evaluate whether a deliverable meets quality standards.",
  },
]

export const resourceFlashcards = [
  {
    question: "What is the primary purpose of the Plan Resource Management process?",
    answer: "To define how to estimate, acquire, develop, manage, and release project resources.",
  },
  {
    question: "What is the primary output of the Estimate Activity Resources process?",
    answer: "Resource requirements for project activities.",
  },
  {
    question: "What is the primary purpose of the Acquire Project Team process?",
    answer: "To obtain human resources needed to complete project work.",
  },
  {
    question: "What is the primary purpose of the Develop Project Team process?",
    answer: "To improve competencies, team interaction, and overall team environment to enhance project performance.",
  },
  {
    question: "What is the primary purpose of the Manage Project Team process?",
    answer: "To track, monitor, and regulate team member performance and provide feedback.",
  },
]

export const communicationsFlashcards = [
  {
    question: "What is the primary purpose of the Plan Communications Management process?",
    answer: "To determine the information and communications needs of the stakeholders.",
  },
  {
    question: "What is the primary output of the Plan Communications Management process?",
    answer:
      "The Communications Management Plan, which describes how project information will be managed and communicated.",
  },
  {
    question: "What is the primary purpose of the Manage Communications process?",
    answer: "To create, collect, distribute, store, retrieve, and dispose of project information.",
  },
  {
    question: "What is the primary purpose of the Monitor Communications process?",
    answer:
      "To ensure timely and appropriate collection, creation, distribution, storage, retrieval, and disposition of project information.",
  },
  {
    question: "What are the key elements of a Communications Management Plan?",
    answer:
      "Stakeholder communication requirements, information to be communicated, frequency, format, and responsible parties.",
  },
]

export const riskFlashcards = [
  {
    question: "What is the primary purpose of the Plan Risk Management process?",
    answer: "To define how risk management activities will be conducted for the project.",
  },
  {
    question: "What is the primary output of the Identify Risks process?",
    answer: "The Risk Register, which documents identified risks and their characteristics.",
  },
  {
    question: "What is the primary purpose of the Perform Qualitative Risk Analysis process?",
    answer: "To prioritize risks based on their probability and impact.",
  },
  {
    question: "What are the main risk response strategies?",
    answer: "Avoid, mitigate, transfer, and accept.",
  },
  {
    question: "What is the primary purpose of the Monitor Risks process?",
    answer: "To track identified risks, monitor residual risks, identify new risks, and execute risk response plans.",
  },
]

export const procurementFlashcards = [
  {
    question: "What is the primary purpose of the Plan Procurement Management process?",
    answer: "To determine what to procure, when to procure it, how to procure it, and how much to procure.",
  },
  {
    question: "What is the primary output of the Plan Procurement Management process?",
    answer: "The Procurement Management Plan and procurement documents such as RFQ, RFP, and contracts.",
  },
  {
    question: "What is the primary purpose of the Conduct Procurements process?",
    answer: "To obtain seller responses, select sellers, and award contracts.",
  },
  {
    question: "What is the primary purpose of the Control Procurements process?",
    answer: "To manage procurement relationships, monitor contract performance, and make changes as needed.",
  },
  {
    question: "What is the primary purpose of the Close Procurements process?",
    answer: "To finalize all procurement activities and close out contracts.",
  },
]

export const stakeholderFlashcards = [
  {
    question: "What is the primary purpose of the Identify Stakeholders process?",
    answer: "To identify all people, groups, or organizations that may be affected by or can affect the project.",
  },
  {
    question: "What is the primary output of the Identify Stakeholders process?",
    answer: "The Stakeholder Register, which documents stakeholder information and analysis.",
  },
  {
    question: "What is the primary purpose of the Plan Stakeholder Engagement process?",
    answer: "To develop strategies to effectively engage stakeholders throughout the project.",
  },
  {
    question: "What is the primary purpose of the Manage Stakeholder Engagement process?",
    answer: "To interact with stakeholders to satisfy their needs and address issues.",
  },
  {
    question: "What is the primary purpose of the Monitor Stakeholder Engagement process?",
    answer: "To monitor overall project stakeholder relationships and adjust strategies as needed.",
  },
]
