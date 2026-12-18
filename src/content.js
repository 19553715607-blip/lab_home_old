import kongmiao from './assets/places/kongmiao.jpg'
import kongfu from './assets/places/kongfu.jpg'
import konglin from './assets/places/konglin.jpg'

// 只有设计预览展示未收集的栏目。正式构建时保留已经确认的内容。
export const preview = import.meta.env.DEV || import.meta.env.MODE === 'design'

export const lab = {
  name: '夫子知新实验室',
  school: '曲阜师范大学',
  college: '网络空间安全学院',
  address: '格物楼102',
  contact: '',
  application: '',
  awards: [],
  milestones: [],
}

export const teams = [
  {
    id: 'software',
    title: '软件开发团队',
    short: '软件团队',
    tagline: '应用开发 · 系统搭建',
    extra: '项目协作',
    focus: '我们主要做 Web 开发，把想法做成能在浏览器里使用的作品。',
    activities: '',
  },
  {
    id: 'hardware',
    title: '硬件开发团队',
    short: '硬件团队',
    tagline: preview ? '电路设计 · 嵌入式开发' : '',
    extra: preview ? '原型调试' : '',
    focus: '',
    activities: '',
  },
]

export const project = {
  title: '数字三孔',
  summary: '数字三孔是夫子知新实验室参与的政府合作项目，通过 Web 技术展示孔庙、孔府、孔林等文化资源，让更多人通过互联网了解三孔及其文化内涵。',
  places: [
    { name: '孔庙', scene: '大成殿', image: kongmiao, intro: '孔庙为纪念孔子而建。大成殿、奎文阁、杏坛都在这片古建筑群中。' },
    { name: '孔府', scene: '孔府大门', image: kongfu, intro: '孔庙东侧是孔府，孔子嫡系后裔曾在这里生活、办公。' },
    { name: '孔林', scene: '神道望柱', image: konglin, intro: '从曲阜城向北，便是孔林。这里安葬着孔子和他的许多后裔。' },
  ],
  sections: [
    { title: '开发过程', text: '', hint: '项目阶段与过程记录待补充' },
    { title: '学生贡献', text: '', hint: '学生分工与参与内容待补充' },
    { title: '项目成果', text: '', hint: '公开成果待核实' },
  ],
}
