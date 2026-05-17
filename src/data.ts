export interface WorkflowStep {
  id: number;
  titleEn: string;
  titleZh: string;
  subtitleEn: string;
  subtitleZh: string;
  pointsEn: string[];
  pointsZh: string[];
  icon: string;
  color: string;
}

export const workflowSteps: WorkflowStep[] = [
  {
    id: 1,
    titleEn: 'Requirement Discovery',
    titleZh: '需求发现',
    subtitleEn: 'Understand the Customer\'s Real Pain Point',
    subtitleZh: '理解客户真正的痛点',
    pointsEn: [
      'What problem does the customer want to solve?',
      'Cost reduction, efficiency, or innovation?',
      'How is the problem handled today?',
      'Is there a clear ROI and acceptance criteria?',
    ],
    pointsZh: [
      '客户想解决什么问题？',
      '降本增效还是创新场景？',
      '当前如何处理？瓶颈在哪？',
      '是否有明确的ROI和验收标准？',
    ],
    icon: '🔍',
    color: '#4F46E5',
  },
  {
    id: 2,
    titleEn: 'Data & System Assessment',
    titleZh: '数据与系统评估',
    subtitleEn: 'Determine Whether It Can Be Built',
    subtitleZh: '确定能否构建以及如何构建',
    pointsEn: [
      'What documents, databases, APIs are available?',
      'Is the data quality good?',
      'Can data leave the environment?',
      'What infrastructure exists?',
    ],
    pointsZh: [
      '有哪些文档、数据库、API可用？',
      '数据质量如何？',
      '数据能否出域？是否需要私有化部署？',
      '现有什么基础设施？',
    ],
    icon: '📊',
    color: '#7C3AED',
  },
  {
    id: 3,
    titleEn: 'Solution Design',
    titleZh: '方案设计',
    subtitleEn: 'Turn Vague Needs into a Technical Roadmap',
    subtitleZh: '将模糊需求转化为技术路线图',
    pointsEn: [
      'Which parts suit RAG vs Agent vs Prompting?',
      'Model selection and knowledge base design',
      'Agent orchestration and system integration',
      'Deployment, monitoring, and acceptance criteria',
    ],
    pointsZh: [
      '哪些适合RAG、Agent还是提示词？',
      '模型选型与知识库设计',
      'Agent编排与系统集成',
      '部署方案、监控与验收标准',
    ],
    icon: '🏗️',
    color: '#2563EB',
  },
  {
    id: 4,
    titleEn: 'POC / Demo',
    titleZh: 'POC验证',
    subtitleEn: 'Quickly Prove the Value',
    subtitleZh: '快速证明价值',
    pointsEn: [
      'Can real data be retrieved correctly?',
      'Is answer accuracy acceptable?',
      'Is Agent tool calling stable?',
      'Are latency and cost acceptable?',
    ],
    pointsZh: [
      '真实数据能否正确检索？',
      '回答准确率是否达标？',
      'Agent工具调用是否稳定？',
      '延迟和成本是否可接受？',
    ],
    icon: '🚀',
    color: '#059669',
  },
  {
    id: 5,
    titleEn: 'Build RAG / Agent / Model',
    titleZh: '构建RAG/Agent/模型服务',
    subtitleEn: 'Real Delivery Phase',
    subtitleZh: '真正的交付阶段',
    pointsEn: [
      'Data cleaning, chunking, embeddings, vector DB',
      'Agent workflows, tool use, memory, approvals',
      'Model deployment (cloud or private)',
      'Evaluation metrics: accuracy, recall, latency, cost',
    ],
    pointsZh: [
      '数据清洗、切片、向量化、向量数据库',
      'Agent工作流、工具调用、记忆、审批',
      '模型部署（云端或私有化）',
      '评估指标：准确率、召回率、延迟、成本',
    ],
    icon: '⚙️',
    color: '#DC2626',
  },
  {
    id: 6,
    titleEn: 'Production Deployment',
    titleZh: '生产部署',
    subtitleEn: 'From "It Runs" to "It Runs Reliably"',
    subtitleZh: '从"能跑"到"稳定跑"',
    pointsEn: [
      'High availability, concurrency, permissions',
      'Logging, auditing, monitoring',
      'Canary releases, fallback mechanisms',
      'Data security, cost control, ops handover',
    ],
    pointsZh: [
      '高可用、并发、权限管理',
      '日志、审计、监控',
      '灰度发布、降级机制',
      '数据安全、成本控制、运维交接',
    ],
    icon: '🏭',
    color: '#EA580C',
  },
  {
    id: 7,
    titleEn: 'Optimization & Acceptance',
    titleZh: '优化与验收',
    subtitleEn: 'Tune Until the Customer Agrees',
    subtitleZh: '调优直到客户满意',
    pointsEn: [
      'Optimize prompts, RAG params, chunking, reranking',
      'Tune model selection and inference parameters',
      'Accuracy, hallucination control, response speed',
      'Permission compliance, business adoption',
    ],
    pointsZh: [
      '优化提示词、RAG参数、切片策略、重排序',
      '调整模型选型和推理参数',
      '准确率、幻觉控制、响应速度',
      '权限合规、业务团队实际使用',
    ],
    icon: '📈',
    color: '#0891B2',
  },
  {
    id: 8,
    titleEn: 'Training & Adoption',
    titleZh: '培训与推广',
    subtitleEn: 'Make Sure the Customer Actually Uses It',
    subtitleZh: '确保客户真正使用起来',
    pointsEn: [
      'Train administrators and business users',
      'Knowledge base maintenance guidance',
      'User manuals, SOPs, adoption materials',
      'Expand from one department to many',
    ],
    pointsZh: [
      '培训管理员和业务用户',
      '知识库维护指导',
      '用户手册、SOP、推广材料',
      '从一个部门推广到多个部门',
    ],
    icon: '🎓',
    color: '#9333EA',
  },
  {
    id: 9,
    titleEn: 'Reverse Productization',
    titleZh: '反向产品化',
    subtitleEn: 'Bring Field Experience Back to the Company',
    subtitleZh: '将一线经验反馈回公司',
    pointsEn: [
      'Which features do customers repeatedly request?',
      'Which Agent templates can be reused?',
      'Which RAG solutions can be standardized?',
      'Which industry scenarios become products?',
    ],
    pointsZh: [
      '客户反复要求哪些功能？',
      '哪些Agent模板可以复用？',
      '哪些RAG方案可以标准化？',
      '哪些行业场景值得产品化？',
    ],
    icon: '🔄',
    color: '#BE185D',
  },
];
