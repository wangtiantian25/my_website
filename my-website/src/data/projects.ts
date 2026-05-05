import projectAnalytics from '../assets/projects/project-analytics.svg'
import projectCollab from '../assets/projects/project-collab.svg'
import projectDashboard from '../assets/projects/project-dashboard.svg'
import projectSystem from '../assets/projects/project-system.svg'

export type ProjectItem = {
  id: string
  name: string
  insight: string
  githubUrl: string
  imageSrc?: string
  imageAlt: string
  accent: string
}

export const projects: ProjectItem[] = [
  {
    id: 'signal-dashboard',
    name: 'Signal Dashboard',
    insight: '把复杂运营数据压缩成一屏可行动视图，重点优化信息优先级和异常发现路径。',
    githubUrl: 'https://github.com/example/signal-dashboard',
    imageSrc: projectDashboard,
    imageAlt: 'Signal Dashboard 项目截图',
    accent: '青蓝矩阵',
  },
  {
    id: 'pulse-analytics',
    name: 'Pulse Analytics',
    insight: '围绕增长漏斗做可视分析，让团队能更快定位瓶颈并形成实验闭环。',
    githubUrl: 'https://github.com/example/pulse-analytics',
    imageSrc: projectAnalytics,
    imageAlt: 'Pulse Analytics 项目截图',
    accent: '霓虹数据流',
  },
  {
    id: 'collab-studio',
    name: 'Collab Studio',
    insight: '把多人协作中的沟通、任务和反馈压缩到同一界面，减少上下文切换。',
    githubUrl: 'https://github.com/example/collab-studio',
    imageSrc: projectCollab,
    imageAlt: 'Collab Studio 项目截图',
    accent: '薄荷协作场',
  },
  {
    id: 'design-system-lab',
    name: 'Design System Lab',
    insight: '聚焦组件一致性和主题扩展能力，让设计规范能真正转化成前端生产效率。',
    githubUrl: 'https://github.com/example/design-system-lab',
    imageSrc: projectSystem,
    imageAlt: 'Design System Lab 项目截图',
    accent: '紫域组件栈',
  },
]
