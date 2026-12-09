/**
 * Bilingual copy for the AhaData Group hub.
 *
 * Every string carries both locales side by side so they cannot drift apart.
 * Section ids here are the same ids the navigation and the page use; adding a
 * destination means adding one entry in `NAV` and one section with that id.
 */
import type { Bi } from './types'

export type { Bi, L } from './types'

export const SITE = {
  name: 'AhaData',
  group: 'AhaData Group',
  byline: 'BAAI · AhaData Group',
  email: 'gcyao1@baai.ac.cn',
  github: 'https://github.com/FlagOpen',
  humancoin: 'https://flagopen.github.io/HumanCOIN/',
  robocoin: 'https://flagopen.github.io/RoboCOIN/',
  dataManager: 'https://flagopen.github.io/HumanCOIN-DataManager',
  robocoinRepo: 'https://github.com/FlagOpen/RoboCOIN',
  robocoinPaper: 'https://arxiv.org/abs/2511.17441',
  robocoinDownload: 'https://flagopen.github.io/RoboCOIN-DataManager/',
  humancoinRepo: 'https://github.com/FlagOpen/HumanCOIN',
  humancoinDoc: 'https://flagopen.github.io/HumanCOIN-Doc/',
  arxiv: 'https://arxiv.org/abs/2611.26434',
  baai: 'https://www.baai.ac.cn/',
  egocapture: 'https://github.com/baai-ahadata/Ego-Capture',
  egocaptureCalib: 'https://github.com/EgoOneLabs/Ego-Calib-Tools',
  egocaptureReleases: 'https://github.com/baai-ahadata/Ego-Capture/releases',
  egocaptureTargets:
    'https://github.com/baai-ahadata/Ego-Capture/tree/main/docs/calibration-targets',
  egocaptureDocs: 'https://github.com/baai-ahadata/Ego-Capture/tree/main/docs',
  egohardwareRelease:
    'https://github.com/baai-ahadata/Ego-Capture/releases/tag/hardware-2uq2-20261208',
  egoapkRelease:
    'https://github.com/baai-ahadata/Ego-Capture/releases/tag/v0.3.9-code20-apk',
  egocalibRelease:
    'https://github.com/EgoOneLabs/Ego-Calib-Tools/releases/tag/camera-easy-v1.9-bilingual',
} as const

export const UI = {
  skip: { en: 'Skip to content', zh: '跳到正文' },
  menu: { en: 'Open menu', zh: '打开菜单' },
  closeMenu: { en: 'Close menu', zh: '关闭菜单' },
  sections: { en: 'Sections', zh: '页面导航' },
  github: { en: 'AhaData on GitHub', zh: 'AhaData 的 GitHub' },
  themeToDark: { en: 'Switch to dark theme', zh: '切换到深色主题' },
  themeToLight: { en: 'Switch to light theme', zh: '切换到浅色主题' },
  language: { en: 'Switch to Chinese', zh: 'Switch to English' },
  toTop: { en: 'Back to top', zh: '回到顶部' },
} as const

export interface NavItem {
  id: string
  href: string
  label: Bi
}

export const NAV: NavItem[] = [
  { id: 'home', href: './', label: { en: 'Home', zh: '首页' } },
  { id: 'research', href: 'research.html', label: { en: 'Research', zh: '研究' } },
  { id: 'member', href: 'member.html', label: { en: 'Member', zh: '成员' } },
  { id: 'partners', href: 'partners.html', label: { en: 'Partners', zh: '合作' } },
]

export const SLOGAN = {
  kicker: 'BAAI · AHADATA GROUP',
  title: {
    en: 'Aha Data for Aha Moment.',
    zh: 'Aha Data for Aha Moment.',
  } satisfies Bi,
  footLeft: { en: 'Human intent / Robot action', zh: '人类意图 / 机器人动作' } satisfies Bi,
  footRight: { en: 'One protocol', zh: '同一套协议' } satisfies Bi,
  next: { en: 'Highlight', zh: '亮点' } satisfies Bi,
}

export const BELIEF = {
  kicker: { en: 'What we believe', zh: '我们相信' } satisfies Bi,
  statement: {
    en: 'Human intent is recorded before action. Robot action travels across bodies.',
    zh: '人的意图在动作之前被记录，机器人的动作跨越不同身体。',
  } satisfies Bi,
  caption: {
    en: 'HumanCOIN records the middle. RoboCOIN makes the action plural.',
    zh: 'HumanCOIN 记录中间层，RoboCOIN 让动作跨越不同身体。',
  } satisfies Bi,
  observe: { en: 'Observe', zh: '观察' } satisfies Bi,
  intent: { en: 'Intent', zh: '意图' } satisfies Bi,
  act: { en: 'Act', zh: '动作' } satisfies Bi,
  clock: { en: 'One clock', zh: '一个时钟' } satisfies Bi,
  signals: 'gaze · sEMG · EEG',
  embodiments: { en: '15 embodiments', zh: '15 种本体' } satisfies Bi,
}

export const HIGHLIGHT = {
  num: '01',
  kicker: { en: 'Highlight', zh: '亮点' } satisfies Bi,
  research: { en: 'Read the research', zh: '查看研究' } satisfies Bi,
}


export const HERO = {
  philosophy: {
    en: 'Real robot + human · Physical + physiological',
    zh: '真机 + 人类 · 物理 + 生理',
  } satisfies Bi,
} as const

export const DATA_HEAD = {
  num: '01',
  kicker: { en: 'Data', zh: '数据' } satisfies Bi,
  title: { en: 'Two corpora, one loop.', zh: '两个数据集，一个闭环。' } satisfies Bi,
  aside: {
    en: 'Human intent and robot execution, recorded under one protocol. Each corpus stands on its own; together they close the loop from intention to action.',
    zh: '人的意图与机器人的执行，在同一套采集协议下被记录。各自独立，合起来才构成从意图到动作的完整回路。',
  } satisfies Bi,
}

export interface CorpusStat {
  value: string
  label: Bi
}

export interface CorpusLink {
  label: Bi
  href: string
  primary?: boolean
  external?: boolean
}

export interface CorpusFigure {
  alt: Bi
  caption: Bi
  meta: string
}

export interface CorpusBase {
  id: string
  variant: 'human' | 'robot'
  kicker: Bi
  name: string
  lede: Bi
  stats: CorpusStat[]
  links: CorpusLink[]
  figure: CorpusFigure
}

export interface HumanCorpus extends CorpusBase {
  variant: 'human'
  src: string
}

export interface RobotCorpus extends CorpusBase {
  variant: 'robot'
  src: string
}

export const HUMAN_COIN = {
  id: 'humancoin',
  variant: 'human',
  kicker: { en: 'Corpus 01 — Human', zh: '数据集 01 — 人' },
  name: 'HumanCOIN',
  lede: {
    en: '12,500 hours of egocentric manipulation with gaze, sEMG, EEG and glove kinematics — three tiers that make the intent behind an action observable.',
    zh: '12,500 小时第一人称操作数据，同步记录 gaze、sEMG、EEG 与手套运动学；三层信号让动作背后的意图变得可观测。',
  },
  stats: [
    { value: '12,500 h', label: { en: 'Recording volume', zh: '录制时长' } },
    { value: '38', label: { en: 'Scene classes', zh: '场景类别' } },
    { value: '3', label: { en: 'Intent tiers', zh: '意图层级' } },
  ],
  links: [
    { label: { en: 'Site', zh: '站点' }, href: SITE.humancoin, primary: true, external: true },
    { label: { en: 'Paper', zh: '论文' }, href: SITE.arxiv, external: true },
    { label: { en: 'Download', zh: '下载' }, href: SITE.dataManager, external: true },
    { label: { en: 'GitHub', zh: 'GitHub' }, href: SITE.humancoinRepo, external: true },
    { label: { en: 'Doc', zh: '文档' }, href: SITE.humancoinDoc, external: true },
  ],
  figure: {
    alt: {
      en: 'HumanCOIN cover: L1 gaze, L2 sEMG and L3 EEG traces beside the HumanCOIN rig and scene grid',
      zh: 'HumanCOIN 封面：L1 gaze、L2 sEMG、L3 EEG 信号与采集设备、场景网格',
    },
    caption: {
      en: 'Fig. 01 — Three intent tiers, one recording',
      zh: '图 01 — 三层意图信号，同一次采集',
    },
    meta: '12,500 h · L1–L3',
  },
  src: 'img/humancoin-diagram.webp',
} satisfies HumanCorpus

export const ROBO_COIN = {
  id: 'robocoin',
  variant: 'robot',
  kicker: { en: 'Corpus 02 — Robot', zh: '数据集 02 — 机器人' },
  name: 'RoboCOIN',
  lede: {
    en: 'An open-sourced bimanual manipulation corpus: 180,000+ real-world trajectories across 15 robot platforms, annotated at trajectory, segment and frame level.',
    zh: '开源双臂操作数据集：15 个机器人平台、180,000+ 条真实轨迹，按轨迹、片段、帧三级标注。',
  },
  stats: [
    { value: '180K+', label: { en: 'Trajectories', zh: '真实轨迹' } },
    { value: '15', label: { en: 'Platforms', zh: '机器人平台' } },
    { value: '16', label: { en: 'Scenarios', zh: '场景' } },
  ],
  links: [
    { label: { en: 'Site', zh: '站点' }, href: SITE.robocoin, primary: true, external: true },
    { label: { en: 'Paper', zh: '论文' }, href: SITE.robocoinPaper, external: true },
    { label: { en: 'Download', zh: '下载' }, href: SITE.robocoinDownload, external: true },
    { label: { en: 'GitHub', zh: 'GitHub' }, href: SITE.robocoinRepo, external: true },
  ],
  figure: {
    alt: {
      en: 'RoboCOIN cover: 15 bimanual embodiments and 180K+ real-world trajectories across home, kitchen and industrial scenes',
      zh: 'RoboCOIN 封面：15 个双臂本体，以及家庭、厨房、工业场景中的 180K+ 真实轨迹',
    },
    caption: {
      en: 'Fig. 02 — 15 embodiments · 421 tasks',
      zh: '图 02 — 15 个本体 · 421 个任务',
    },
    meta: 'RoboCOIN · 2026',
  },
  src: 'img/robocoin-grid.webp',
} satisfies RobotCorpus

export const CORPORA = [HUMAN_COIN, ROBO_COIN]

export interface ImpactCardCopy {
  label: Bi
  note: Bi
  hint?: Bi
}

export const IMPACT = {
  num: '02',
  kicker: { en: 'Impact', zh: '影响' } satisfies Bi,
  title: { en: 'Used, not just downloaded.', zh: '不只是被下载。' } satisfies Bi,
  aside: {
    en: '82 documented usages across VLA, WAM, world models and benchmarks — from Qwen and Samsung to Galbot, Baidu, Ant and Meta.',
    zh: '82 条已记录用法，覆盖 VLA、WAM、世界模型与评测基准；从 Qwen、三星，到银河通用、百度、蚂蚁和 Meta。',
  } satisfies Bi,
  cards: {
    downloads: {
      label: { en: 'Downloads', zh: '下载' },
      note: { en: 'Cumulative, 2026', zh: '累计下载，2026' },
    } satisfies ImpactCardCopy,
    map: {
      label: { en: 'Registered use', zh: '使用登记' },
      note: {
        en: '909 registrations · 361 organizations · 63 countries & regions',
        zh: '909 条登记 · 361 家机构 · 63 个国家/地区',
      },
      hint: {
        en: 'Hover a point for country · registrations',
        zh: '悬停查看国家代号 · 登记数',
      },
    } satisfies ImpactCardCopy,
    branches: {
      label: { en: 'Documented research use', zh: '论文中的使用' },
      note: { en: '23 selected from the 82 documented usages', zh: '82 条已记录用法中精选 23 个' },
    } satisfies ImpactCardCopy,
  },
  branchLink: { en: 'View all', zh: '查看全部' } satisfies Bi,
  allLink: { en: 'All 82 documented usages', zh: '全部 82 条使用记录' } satisfies Bi,

}

export interface Person {
  name: string
  role: Bi
  bio: Bi
  email?: string
  home?: string
}

export const PEOPLE = {
  num: '03',
  kicker: { en: 'Member', zh: '成员' } satisfies Bi,
  title: { en: 'The members.', zh: '成员。' } satisfies Bi,
  lede: {
    en: 'Two leads at BAAI. 51 authors on HumanCOIN and 80+ on RoboCOIN; the papers carry the full lists.',
    zh: '两位负责人来自 BAAI。HumanCOIN 51 位作者、RoboCOIN 80+ 位作者；完整名单见论文。',
  } satisfies Bi,
  homeLabel: { en: 'Homepage', zh: '主页' } satisfies Bi,
  members: [
    {
      name: 'Guocai Yao',
      role: { en: 'Team lead', zh: '团队负责人' },
      bio: {
        en: 'Data access, collaboration and release logistics.',
        zh: '负责数据获取、合作与发布事务。',
      },
      email: SITE.email,
    },
    {
      name: 'Shihan Wu',
      role: { en: 'Project lead', zh: '项目负责人' },
      bio: {
        en: 'HumanCOIN and RoboCOIN. Data engine and manipulation learning.',
        zh: 'HumanCOIN 与 RoboCOIN，关注数据引擎与操作学习。',
      },
      email: 'shihan.wu.koorye@outlook.com',
      home: 'https://koorye.github.io/home/',
    },
  ] satisfies Person[],
}

export interface PartnerItem {
  name: string
  logo?: string
  mark: string
}

export interface PartnerGroup {
  id: 'universities' | 'companies'
  label: Bi
  items: PartnerItem[]
}

export const PARTNERS = {
  num: '04',
  kicker: { en: 'Partners', zh: '合作' } satisfies Bi,
  title: { en: 'Built together.', zh: '一起完成。' } satisfies Bi,
  lede: {
    en: '12 universities and 34 companies. Three across, with larger marks and names.',
    zh: '12 所高校、34 家企业。每排三个，logo 与名称更大。',
  } satisfies Bi,
  groups: [
    {
      id: 'universities',
      label: { en: 'Universities', zh: '高校' },
      items: [
        { name: 'Peking University', logo: 'img/partners/pku.png', mark: 'PKU' },
        { name: 'University of Science and Technology of China', logo: 'img/partners/ustc.png', mark: 'USTC' },
        { name: 'Tsinghua University', logo: 'img/partners/thu.png', mark: 'THU' },
        { name: 'Fudan University', logo: 'img/partners/fudan.png', mark: 'FD' },
        { name: 'Beihang University', logo: 'img/partners/beihang.png', mark: 'BUAA' },
        { name: 'University of Electronic Science and Technology of China', logo: 'img/partners/uestc.png', mark: 'UESTC' },
        { name: 'Beijing University of Posts and Telecommunications', logo: 'img/partners/bupt.png', mark: 'BUPT' },
        { name: 'Renmin University of China', logo: 'img/partners/ruc.png', mark: 'RUC' },
        { name: 'Huazhong University of Science and Technology', logo: 'img/partners/hust.png', mark: 'HUST' },
        { name: 'Southwest Jiaotong University', logo: 'img/partners/swjtu.png', mark: 'SWJTU' },
        { name: 'Stanford University', logo: 'img/partners/stanford.png', mark: 'SU' },
        { name: 'University of California, Berkeley', logo: 'img/partners/berkeley.png', mark: 'UCB' },
      ],
    },
    {
      id: 'companies',
      label: { en: 'Companies', zh: '企业' },
      items: [
        { name: 'JD Cloud', logo: 'img/partners/jdcloud.png', mark: 'JD' },
        { name: 'Maniformer', logo: 'img/partners/mifeng.png', mark: 'MF' },
        { name: 'Ant Digital Technologies · Ant Group', logo: 'img/companies/ant.png', mark: 'AN' },
        { name: 'Lightwheel AI', logo: 'img/partners/guanglun.png', mark: 'LW' },
        { name: 'GenRobot AI', logo: 'img/partners/jianzhi.png', mark: 'GR' },
        { name: 'GigaAI', logo: 'img/partners/jijia.png', mark: 'GIGA' },
        { name: 'BODEN AI', logo: 'img/partners/boden.png', mark: 'BDN' },
        { name: 'Anyverse Dynamics', logo: 'img/partners/wujie.png', mark: 'AV' },
        { name: 'ATTA Labs', logo: 'img/partners/qiyi.png', mark: 'ATTA' },
        { name: 'Gentelli Robots', logo: 'img/partners/jiazi.png', mark: 'GT' },
        { name: 'HuaZhi.AI', logo: 'img/partners/huazhi.png', mark: 'HZ' },
        { name: 'ArcheBase', logo: 'img/partners/zhiyu.png', mark: 'AB' },
        { name: 'IO-AI Tech', logo: 'img/partners/ioai.png', mark: 'IO' },
        { name: 'Magine AI', logo: 'img/partners/maiqing.png', mark: 'MG' },
        { name: 'DamonGroup', logo: 'img/partners/damon.png', mark: 'DG' },
        { name: 'LuMiWorld', logo: 'img/partners/lingmei.png', mark: 'LM' },
        { name: 'PRT', logo: 'img/partners/purity.png', mark: 'PRT' },
        { name: 'Synapath', logo: 'img/partners/shutu.png', mark: 'SP' },
        { name: 'TARS', logo: 'img/partners/tashi.png', mark: 'TARS' },
        { name: 'SynapX', logo: 'img/partners/octopus.png', mark: 'SX' },
        { name: 'LIVSYN', logo: 'img/partners/lingsheng.png', mark: 'LS' },
        { name: 'SomaxLeap', logo: 'img/partners/zhiyue.png', mark: 'SL' },
        { name: 'Omni-Intelligence', logo: 'img/partners/quanyu.png', mark: 'OI' },
        { name: 'Fistar', logo: 'img/partners/feiyuxing.png', mark: 'FS' },
        { name: 'Galbot', logo: 'img/partners/galbot.png', mark: 'G' },
        { name: 'Galaxea', logo: 'img/partners/galaxea.png', mark: 'GX' },
        { name: 'LEJU Robotics', logo: 'img/partners/leju.png', mark: 'LEJU' },
        { name: 'Agilex Robotics', logo: 'img/partners/agilex.png', mark: 'AGX' },
        { name: 'Tianqing', logo: 'img/partners/tianqing.png', mark: 'TQ' },
        { name: 'AI2 Robotics', logo: 'img/partners/ai2.png', mark: 'AI2' },
        { name: 'Realman Intelligent', logo: 'img/partners/realman.png', mark: 'RM' },
        { name: 'Booster Robotics', logo: 'img/partners/booster.png', mark: 'BTR' },
        { name: 'PsiBot', logo: 'img/partners/psibot.png', mark: 'PSI' },
        { name: 'DORA Community', logo: 'img/partners/dora.png', mark: 'DORA' },
      ],
    },
  ] as PartnerGroup[],
  host: { en: 'Hosted at BAAI · Beijing', zh: '由 BAAI 支持 · 北京' } satisfies Bi,
  source: {
    en: 'Names and logos compiled from the HumanCOIN and RoboCOIN project pages.',
    zh: '名单与 logo 整理自 HumanCOIN、RoboCOIN 项目页。',
  } satisfies Bi,
}

export interface FooterLink {
  label: Bi
  href: string
  external?: boolean
}

export const FOOTER = {
  tagline: {
    en: 'Human and robot manipulation data, made observable.',
    zh: '让人类与机器人的操作数据变得可观测。',
  } satisfies Bi,
  linksLabel: { en: 'Elsewhere', zh: '其他' } satisfies Bi,
  links: [
    { label: { en: 'HumanCOIN', zh: 'HumanCOIN' }, href: SITE.humancoin, external: true },
    { label: { en: 'RoboCOIN', zh: 'RoboCOIN' }, href: SITE.robocoin, external: true },
    { label: { en: 'Ego-Capture', zh: 'Ego-Capture' }, href: 'hardware/ego-capture.html' },
    { label: { en: 'GitHub', zh: 'GitHub' }, href: SITE.github, external: true },
  ] as FooterLink[],
  rights: { en: 'Human intent, robot action.', zh: '人的意图，机器人的动作。' } satisfies Bi,
}

/* ================================================================
   Ego-Capture — the group's hardware work
   ----------------------------------------------------------------
   A small project page of its own, plus one row on the research
   page. Copy is outward-facing: concept, the two printed shells,
   the bench photographs, the software and the kit — not an
   operating manual. Every fact here comes from the repository's
   current README and its hardware release.
   ================================================================ */

/** The fields a work row needs; HUMAN_COIN and ROBO_COIN satisfy it too. */
export interface WorkCopy {
  kicker: Bi
  name: string
  lede: Bi
  stats: CorpusStat[]
  links: CorpusLink[]
}

export interface HardwareWork extends WorkCopy {
  id: string
  figure: CorpusFigure
  src: string
}

export const HARDWARE: HardwareWork = {
  id: 'ego-capture',
  kicker: { en: 'Work 03 — Hardware', zh: '工作 03 — 硬件' },
  name: 'Ego-Capture',
  lede: {
    en: 'A low-cost stereo headband for egocentric capture: two printable shell designs and an Android phone, with the shell CAD, capture app and calibration toolkit all accessible.',
    zh: '一台用于第一人称采集的低成本双目头环：两版可打印外壳加一台 Android 手机；外壳 CAD、采集 App 与标定工具均可获取。',
  },
  stats: [
    { value: '2 × 1920×1080', label: { en: 'Stereo views', zh: '双目画面' } },
    { value: 'Two shells', label: { en: '1116 / 25° designs', zh: '1116 / 25° 两版' } },
    { value: 'STEP + STL', label: { en: 'Printed shell', zh: '打印外壳' } },
  ],
  links: [
    { label: { en: 'Project page', zh: '项目页' }, href: 'hardware/ego-capture.html', primary: true },
    { label: { en: 'GitHub', zh: 'GitHub' }, href: SITE.egocapture, external: true },
  ],
  figure: {
    alt: {
      en: 'The two assembled Ego-Capture headbands side by side: the rectangular 1116 case on the left and the 25° curved band on the right',
      zh: '两版装配完成的 Ego-Capture 头环并排：左侧 1116 方形，右侧 25° 环形',
    },
    caption: {
      en: 'Fig. 03 — Two trial builds: 1116 rectangular and 25° curved',
      zh: '图 03 — 两版试装件：1116 方形与 25° 环形',
    },
    meta: 'Low-cost capture · 2026',
  },
  src: 'img/ego-capture/teaser-pair.webp',
}

export const HARDWARE_HEAD = {
  num: '02',
  kicker: { en: 'Hardware', zh: '硬件' } satisfies Bi,
  title: { en: 'A headband you can build.', zh: '可以自己做出来的头环。' } satisfies Bi,
  aside: {
    en: 'Egocentric capture needs a camera where the eyes are. Ego-Capture develops a low-cost wearable: two printable shells, a phone as recorder and calibration on a desktop, with the whole workflow accessible.',
    zh: '第一人称采集需要把相机放在眼睛的位置。Ego-Capture 开发低成本可穿戴装置：两版可打印外壳、手机录制、桌面标定，全套流程均可获取。',
  } satisfies Bi,
}

export interface HardwareFact {
  key: Bi
  value: Bi
}

export interface HardwareSpec {
  label: Bi
  value: Bi
}

export interface HardwareRepo {
  name: string
  desc: Bi
  href: string
}

export interface HardwareShot {
  src: string
  alt: Bi
  label: Bi
  meta: Bi
}

export interface HardwareCostFact {
  value: Bi
  key: Bi
  note: Bi
  /** Optional in-page or external link; renders the card as a link. */
  href?: string
}

export interface HardwareStepPhoto {
  src: string
  alt: Bi
  title: Bi
  detail: Bi
}

export interface HardwareDesign {
  id: string
  name: Bi
  note: Bi
  file: Bi
  href: string
  /** Where the full, unchecked step list lives (the page shows three). */
  stepsHref: string
  stepsLabel: Bi
  steps: HardwareStepPhoto[]
}

export interface HardwareKitItem {
  name: Bi
  note: Bi
  tag: Bi
}

export interface HardwareKitLink {
  label: Bi
  href: string
  size?: string
  external?: boolean
}

export interface HardwareKitFile {
  name: Bi
  meta: Bi
  links: HardwareKitLink[]
}

export interface HardwareKitGroup {
  id: string
  label: Bi
  files: HardwareKitFile[]
}

const SHELL_ZIP = 'https://github.com/baai-ahadata/Ego-Capture/releases/download/hardware-2uq2-20261208'

export const HARDWARE_PAGE = {
  meta: {
    kicker: { en: 'AhaData Group — Hardware', zh: 'AhaData Group — 硬件' } satisfies Bi,
    title: 'Ego-Capture',
    lede: {
      en: 'A low-cost egocentric data-capture setup with the whole workflow accessible: shell CAD, capture app, calibration and guides, and one USB-C cable to a phone.',
      zh: '一套低成本的第一人称数据采集方案，全套流程均可获取：外壳 CAD、采集 App、标定与教程，一根 USB-C 线接手机录制。',
    } satisfies Bi,
    hook: {
      en: 'Put the camera where the eyes are — record hands, objects and timing in one take.',
      zh: '把相机放到眼睛的位置——一次录下双手、物体与时间。',
    } satisfies Bi,
    meta: {
      en: 'Low-cost capture · Trial-fit revisions · Updated 2026-12-09',
      zh: '低成本采集 · 试装版本 · 更新于 2026-12-09',
    } satisfies Bi,
    actions: [
      {
        label: { en: 'Repository', zh: '代码仓库' },
        href: SITE.egocapture,
        primary: true,
        external: true,
      },
    ] as CorpusLink[],
    shots: [
      {
        src: 'img/ego-capture/shell-1116.webp',
        alt: {
          en: 'The assembled 1116 rectangular headband: a flat printed case with two front lenses and a strap',
          zh: '装配完成的 1116 方形头环：平直前壳、两颗镜头与头带',
        },
        label: { en: '1116 rectangular', zh: '1116 方形' },
        meta: { en: '6-step build', zh: '6 步装配' },
      },
      {
        src: 'img/ego-capture/shell-25deg.webp',
        alt: {
          en: 'The assembled 25° curved headband: a printed band with two front cameras, top vents and a strap',
          zh: '装配完成的 25° 环形头环：打印环形外壳、两颗相机、顶部格栅与头带',
        },
        label: { en: '25° curved', zh: '25° 环形' },
        meta: { en: '4-step build', zh: '4 步装配' },
      },
    ] as HardwareShot[],
    shotsCaption: {
      en: 'Fig. 01 — Two trial designs, printed and assembled',
      zh: '图 01 — 两版试装结构，已打印并装配',
    },
  },

  facts: [
    {
      value: { en: '≈ ¥1,200', zh: '≈ ¥1,200' },
      key: { en: 'Parts per unit', zh: '单套零件成本' },
      note: {
        en: 'Phone excluded; the 2UQ2 stereo kit plus printed shells, with no custom machining.',
        zh: '不含手机；2UQ2 双目套件加打印外壳，无需定制加工。',
      },
    },
    {
      value: { en: 'App + shell', zh: 'App + 外壳' },
      key: { en: 'Full workflow', zh: '全套流程' },
      note: {
        en: 'Capture app, shell CAD, calibration and guides, all accessible.',
        zh: '采集 App、外壳 CAD、标定与教程，均可获取。',
      },
    },
    {
      value: { en: 'One cable', zh: '一根线' },
      key: { en: 'Plug in', zh: '即插即用' },
      note: {
        en: 'Headband → phone over USB-C; the phone records and powers it. A computer is only needed for calibration.',
        zh: '头环经 USB-C 接手机，录制与供电都由手机完成；只有标定需要电脑。',
      },
    },
  ] as HardwareCostFact[],

  concept: {
    num: '01',
    kicker: { en: 'Concept', zh: '出发点' } satisfies Bi,
    title: { en: 'The view is the data.', zh: '视角本身就是数据。' } satisfies Bi,
    lead: {
      en: 'A policy learns from what the operator sees — the hands entering the frame, the object being turned, the instant a grasp slips.',
      zh: '策略学习的是操作者看到的东西——手进入画面、物体被转过来、抓取打滑的那一瞬。',
    } satisfies Bi,
    ease: {
      label: { en: 'Easy at every stage', zh: '每个阶段都省事' } satisfies Bi,
      items: [
        {
          title: { en: 'No custom parts', zh: '无需定制件' },
          note: {
            en: 'Stereo kit, printed shells and standard fasteners — nothing machined.',
            zh: '双目套件、打印外壳与标准固定件——没有加工件。',
          },
        },
        {
          title: { en: 'One cable', zh: '一根线' },
          note: {
            en: 'USB-C into an Android phone; both views live, no driver, no pairing.',
            zh: 'USB-C 插进 Android 手机，双路直接出画面，不用驱动、不用配对。',
          },
        },
        {
          title: { en: 'Print & solve', zh: '打印即标定' },
          note: {
            en: 'A4 AprilGrid and a guided Ubuntu app; no Kalibr command line.',
            zh: 'A4 打印标定板，Ubuntu 引导式应用，不敲 Kalibr 命令。',
          },
        },
        {
          title: { en: 'One tap', zh: '点一下' },
          note: {
            en: 'A complete, named session; copy one folder and the take is done.',
            zh: '一次点按写好完整命名的会话，拷一个目录就算完成。',
          },
        },
      ],
    } satisfies { label: Bi; items: { title: Bi; note: Bi }[] },
    body: [
      {
        en: 'Put the cameras where the eyes are, and the hands, the object and the moment a grasp fails all arrive in the same frame — from the point of view that made the decision.',
        zh: '把相机放到眼睛的位置，双手、物体和抓取失败的那一瞬就落在同一个画面里——正是做出决定时的那个视角。',
      },
      {
        en: 'Ego-Capture is developed on the 2UQ2 stereo kit: printed shells, an ordinary Android phone as the recorder, and calibration on a standard Ubuntu desktop. There is no custom board, no capture box and no per-seat software.',
        zh: 'Ego-Capture 在 2UQ2 双目套件上开发：打印外壳、普通 Android 手机负责录制、标定在一台标准 Ubuntu 桌面上完成。没有定制板、没有采集盒，也没有按席位收费的软件。',
      },
      {
        en: 'A small-batch headband lands around ¥1,200 in parts, phone excluded — the stereo kit is most of it, the printed shell a few dollars of filament. For the price of one commercial head-mounted rig, a lab can build half a dozen of these.',
        zh: '小批量装一台头环，零件成本约 ¥1,200（不含手机）——大头是双目套件，外壳只是几美元的耗材。一台商用头戴采集设备的价钱，够一个实验室做五六台这样的头环。',
      },
    ] as Bi[],
    compareLead: {
      en: 'Put it next to what else a lab would weigh — a phone, or a commercial head-mounted rig.',
      zh: '把它和实验室会权衡的其他选择放在一起——一台手机，或者一台商用头戴设备。',
    } satisfies Bi,
    comparison: {
      label: { en: 'How it compares', zh: '横向对比' } satisfies Bi,
      columns: [
        { en: '', zh: '' },
        { en: 'Phone only', zh: '仅手机' },
        { en: 'Commercial head-mounted', zh: '商用头戴' },
        { en: 'Ego-Capture', zh: 'Ego-Capture' },
      ],
      rows: [
        {
          label: { en: 'Parts cost', zh: '零件成本' },
          values: [
            { en: 'You own one', zh: '手边就有' },
            { en: '≈ US$1,000', zh: '≈ US$1,000' },
            { en: '≈ ¥1,200', zh: '≈ ¥1,200' },
          ],
        },
        {
          label: { en: 'Cameras · IMU', zh: '相机 · IMU' },
          values: [
            { en: '1 · phone IMU', zh: '1 颗 · 手机 IMU' },
            { en: '6 · two at 200 Hz', zh: '6 颗 · 两颗 200 Hz' },
            { en: '2 · one at 200 Hz', zh: '2 颗 · 一颗 200 Hz' },
          ],
        },
        {
          label: { en: 'Head-mounted', zh: '头戴' },
          values: [
            { en: 'No', zh: '否' },
            { en: 'Yes', zh: '是' },
            { en: 'Yes, printed shell', zh: '是，打印外壳' },
          ],
        },
        {
          label: { en: 'CAD & app', zh: '结构与 App' },
          values: [
            { en: 'Closed', zh: '闭源' },
            { en: 'Closed', zh: '闭源' },
            { en: 'Published', zh: '公开' },
          ],
        },
        {
          label: { en: 'Calibration', zh: '标定' },
          values: [
            { en: '—', zh: '—' },
            { en: 'Factory AprilGrid', zh: '出厂 AprilGrid' },
            { en: 'AprilGrid · Kalibr', zh: 'AprilGrid · Kalibr' },
          ],
        },
      ],
      note: {
        en: 'Commercial reference: RoboCap (FrodoBots / GSI), US$999 — six global-shutter cameras, two 200 Hz IMUs, 256 g. Vendor store price, 2026.',
        zh: '商用参照：RoboCap（FrodoBots / GSI），999 美元——六颗全局快门相机、两颗 200 Hz IMU、256 g；价格为厂商商店 2026 年标价。',
      } satisfies Bi,
    },
    closing: {
      en: 'The trade is deliberate: fewer cameras and no vendor lock-in, in exchange for a rig a lab can print, inspect and repair. Everything that makes it work is published — the capture app, the calibration tools, both shell geometries in STEP and STL, the AprilGrid targets and the operating notes. One USB-C cable connects the headband to the phone: open the app, allow USB access, and both previews appear. No driver to install, no laptop on the head.',
      zh: '这是一次有意的取舍：少几颗相机、不锁定供应商，换来一台可以自己打印、拆开检查、随时修理的头环。让它工作的一切都已公开——采集 App、标定工具、两版外壳的 STEP 与 STL、AprilGrid 标定板和操作说明。一根 USB-C 线连上手机：打开 App、允许 USB 访问，双路预览就出来了。不用装驱动，头上也不需要电脑。',
    } satisfies Bi,
  },

  hardware: {
    num: '02',
    kicker: { en: 'Shells & assembly', zh: '外壳与装配' } satisfies Bi,
    title: { en: 'Two shells, one kit.', zh: '两版外壳，同一套件。' } satisfies Bi,
    intro: {
      en: 'Nothing here is custom-machined. The shells print on any desktop printer, the build uses the 2UQ2 stereo kit and standard fasteners, and an afternoon is enough — not a fabrication project. Six steps for the flat case, four for the curved one; the photographs below are the whole build.',
      zh: '没有需要定制的加工件：外壳用任何一台桌面打印机打印，装配使用 2UQ2 双目套件和标准固定件，一个下午就够——不是一个加工项目。平壳六步、环形四步，下面的照片就是完整装配。',
    } satisfies Bi,
    designs: [
      {
        id: '1116',
        name: { en: '1116 rectangular', zh: '1116 方形' },
        note: {
          en: 'A flat case with a strap loop on top; the cameras sit level with the face.',
          zh: '平直前壳、顶部留头带挂耳；两颗相机与面部齐平。',
        },
        file: { en: 'STEP + STL · ZIP · 2.5 MB', zh: 'STEP + STL · ZIP · 2.5 MB' },
        href: `${SHELL_ZIP}/2UQ2-square-1116.zip`,
        stepsHref: `${SITE.egocapture}#1116-rectangular-assembly`,
        stepsLabel: { en: 'All six steps', zh: '全部 6 步' },
        steps: [
          {
            src: 'img/ego-capture/step-1116-1.webp',
            alt: { en: 'Parts laid out: cables, stereo cameras with ribbons, mainboard and printed shell', zh: '零件摆齐：数据线、带排线的双目相机、主板与打印外壳' },
            title: { en: 'Lay out the parts', zh: '备齐材料' },
            detail: {
              en: 'Front shell, rear cover, stereo kit, two ribbons, fasteners, strap and a cable — every one of them bought or printed.',
              zh: '前壳、后盖、双目套件、两条排线、固定件、头带和一根线——全部是买来或打印的。',
            },
          },
          {
            src: 'img/ego-capture/step-1116-2.webp',
            alt: { en: 'The mainboard fastened to the inside of the rear cover', zh: '主板固定在后盖内侧' },
            title: { en: 'Mount the mainboard', zh: '固定主板' },
            detail: {
              en: 'A few screws into the rear cover; the USB-C opening is already in the print.',
              zh: '几颗螺丝把主板固定在后盖上；USB-C 开口已经印好了。',
            },
          },
          {
            src: 'img/ego-capture/step-1116-3.webp',
            alt: { en: 'Two camera modules seated in the front shell with ribbons routed', zh: '两颗相机装入前壳，排线引出' },
            title: { en: 'Fit both cameras', zh: '装入两颗相机' },
            detail: {
              en: 'Each camera seats in its printed opening, lens facing out — no adjustment, no focusing.',
              zh: '两颗相机直接落进打印好的镜头孔，镜头朝外——不用调、不用对焦。',
            },
          },
          {
            src: 'img/ego-capture/step-1116-4.webp',
            alt: { en: 'The mainboard held above the shell with ribbons folding inside', zh: '主板悬在外壳上方，排线在壳内弯曲' },
            title: { en: 'Check the routing', zh: '检查走线' },
            detail: {
              en: 'From the side: the ribbons bend without creasing, clear the screw posts, and are not pinched by the shell edge.',
              zh: '从侧面看：排线自然弯曲不折死，避开螺丝柱，也不被壳边夹住。',
            },
          },
          {
            src: 'img/ego-capture/step-1116-5.webp',
            alt: { en: 'The cover dry-fitted with the USB-C plug aligned to the opening', zh: '后盖试合，USB-C 插头对齐开口' },
            title: { en: 'Dry-fit the cover', zh: '试合后盖' },
            detail: {
              en: 'The cover should sit flat; if it lifts, re-route the ribbons and check the USB-C plug has room to insert and release.',
              zh: '后盖应能自然贴合；如果顶起，重新整理排线，并确认 USB-C 插头有插拔空间。',
            },
          },
          {
            src: 'img/ego-capture/step-1116-6.webp',
            alt: { en: 'The closed headband on a desk after assembly', zh: '装配完成、放在桌上的头环' },
            title: { en: 'Close and test', zh: '合壳试拍' },
            detail: {
              en: 'Fit the strap, connect the phone and cover each lens in turn — the matching preview should change and both should keep updating.',
              zh: '装好头带、接上手机，依次遮挡左右镜头——对应画面应发生变化，两路都持续更新。',
            },
          },
        ],
      },
      {
        id: '25deg',
        name: { en: '25° curved', zh: '25° 环形' },
        note: {
          en: 'A curved band with a 25° downward tilt, so the cameras look toward the hands.',
          zh: '弧形外壳，相机下倾 25°，更朝向双手。',
        },
        file: { en: 'STEP + STL · ZIP · 42 MB', zh: 'STEP + STL · ZIP · 42 MB' },
        href: `${SHELL_ZIP}/2UQ2-curved-25deg.zip`,
        stepsHref: `${SITE.egocapture}#25-curved-assembly`,
        stepsLabel: { en: 'All four steps', zh: '全部 4 步' },
        steps: [
          {
            src: 'img/ego-capture/step-25deg-1.webp',
            alt: { en: 'Curved inner and outer shells with the stereo kit laid out', zh: '环形内外壳与双目套件摆齐' },
            title: { en: 'Lay out the curved kit', zh: '备齐环形套件' },
            detail: {
              en: 'Two printed shells, the 2UQ2 stereo kit, a strap and a cable — that is the whole build.',
              zh: '两片打印外壳、2UQ2 双目套件、头带和一根线——这就是全部零件。',
            },
          },
          {
            src: 'img/ego-capture/step-25deg-2.webp',
            alt: { en: 'The mainboard in the centre of the curved shell with one ribbon to each camera mount', zh: '主板居中，两条排线分别走向左右相机支座' },
            title: { en: 'Mainboard and ribbons', zh: '主板与排线' },
            detail: {
              en: 'The board drops into a printed cradle; two ribbons run to the two camera mounts.',
              zh: '主板落进打印好的卡槽，两条排线分别走向两侧相机支座。',
            },
          },
          {
            src: 'img/ego-capture/step-25deg-3.webp',
            alt: { en: 'Both cameras seated in the recessed mounts inside the curved shell', zh: '两颗相机压入环形壳内的凹槽支座' },
            title: { en: 'Cameras in their mounts', zh: '相机入位' },
            detail: {
              en: 'Each camera settles into a recessed mount, lens to the opening — the geometry is in the print.',
              zh: '相机压进凹槽支座，镜头对准开口——几何关系已经由打印件决定。',
            },
          },
          {
            src: 'img/ego-capture/step-25deg-4.webp',
            alt: { en: 'The closed curved headband after assembly', zh: '装配完成的环形头环' },
            title: { en: 'Close and check previews', zh: '合壳检查预览' },
            detail: {
              en: 'Close the shell, fit the strap, connect the phone and check both previews; look down and turn your head to check the field of view.',
              zh: '合壳、装头带、接手机核对两路预览；低头、转头检查向下视野与走线。',
            },
          },
        ],
      },
    ] as HardwareDesign[],
  },

  diagram: {
    steps: [
      {
        num: '01',
        title: { en: 'Capture', zh: '采集' },
        value: { en: '2 × 1920 × 1080', zh: '2 × 1920 × 1080' },
        lines: [
          { en: 'one USB-C cable', zh: '一根 USB-C 线' },
          { en: 'both views live, no driver', zh: '双路实时，无需驱动' },
        ],
      },
      {
        num: '02',
        title: { en: 'Calibrate', zh: '标定' },
        value: { en: 'one guided app', zh: '一个引导式应用' },
        lines: [
          { en: 'target prints on A4', zh: '标定板 A4 直接打印' },
          { en: 'camera · IMU · joint, in minutes', zh: '相机 · IMU · 联合，几分钟完成' },
        ],
      },
      {
        num: '03',
        title: { en: 'Record', zh: '记录' },
        value: { en: 'one tap', zh: '点一下' },
        lines: [
          { en: 'session folder, named for you', zh: '会话目录自动命名' },
          { en: 'video · IMU · timestamps', zh: '视频 · IMU · 时间戳' },
        ],
      },
      {
        num: '04',
        title: { en: 'Check & copy', zh: '检查与拷贝' },
        value: { en: 'one folder', zh: '一个目录' },
        lines: [
          { en: '20 s test, both eyes', zh: '20 秒测试，双路都活' },
          { en: 'copy it off the phone', zh: '整个目录拷走' },
        ],
      },
    ],
    caption: {
      en: 'Fig. 03 — Plug in, calibrate, record, copy: four stages',
      zh: '图 03 — 插上、标定、录制、拷贝：四个阶段',
    },
    meta: 'USB-C · UVC · Kalibr',
  },

  software: {
    num: '03',
    kicker: { en: 'Capture & calibrate', zh: '采集与标定' } satisfies Bi,
    title: { en: 'Two eyes, one clock.', zh: '两只眼睛，同一个时钟。' } satisfies Bi,
    capture: {
      figure: {
        src: 'media/ego-capture-session-poster.webp',
        video: {
          src: 'media/ego-capture-session.mp4',
          poster: 'media/ego-capture-session-poster.webp',
        },
        alt: {
          en: 'Screen recording of Ego Capture: left and right previews live, the record button starting a take, then stop and save with the session path',
          zh: 'Ego Capture 录屏：左右预览实时画面，按下开始采集、停止并保存，最后显示会话路径',
        },
        caption: {
          en: 'Fig. 02 — A capture session: previews live, start, stop and save',
          zh: '图 02 — 一次采集：双路预览、开始、停止并保存',
        },
        meta: {
          en: 'Screen recording · silent loop',
          zh: '录屏 · 静音循环',
        },
      },
      body: [
        {
          en: 'Plug one USB-C cable into an Android phone and both eyes come up live in the app — no driver, no pairing, nothing extra to power.',
          zh: '一根 USB-C 线插进 Android 手机，App 里双路画面立刻出现——不用装驱动、不用配对，也不用额外供电。',
        },
        {
          en: 'It runs on an ordinary Android 12+ phone with USB host / OTG; the reference device is a Huawei STG-AL00, and the APK is a signed pre-release published with its checksum.',
          zh: '跑在一台普通 Android 12+ 手机上（需支持 USB Host / OTG）；参考机型是华为 STG-AL00，APK 是带校验文件的签名预发布版。',
        },
        {
          en: 'Recording is one tap. The app writes a complete session — left and right video, IMU samples, timestamps and metadata — named by task and device, ready to copy.',
          zh: '录制只需点一下。App 会把一次采集写成一个完整会话——左右视频、IMU 采样、时间戳与元数据，按任务和设备命名，直接可拷。',
        },
        {
          en: 'Calibration ships as one Ubuntu app: print the AprilGrid on A4 at 100% and it walks the three solves — camera, IMU, camera–IMU — then loads the result onto the phone. No Kalibr command line, no hand-edited YAML; if the cameras move in the shell, redo it in minutes.',
          zh: '标定是一个 Ubuntu 应用：把 AprilGrid 按 A4、100% 打印出来，它会带着你走完相机、IMU、相机–IMU 三步，再把结果导入手机。不用敲 Kalibr 命令，也不用改 YAML；相机在外壳里移位，几分钟就能重做。',
        },
        {
          en: 'A 20–30 second test take is enough to see both eyes updating and the folder land on the phone. Copy that one folder and the take is complete.',
          zh: '录 20–30 秒做一次测试，就够确认双路都在更新、目录已落到手机上；把这一个目录拷走，这次采集就完整了。',
        },
      ] as Bi[],
      session: {
        label: { en: 'One take, ready to copy', zh: '一次录制，直接可拷' },
        rows: ['videos/left.mkv', 'videos/right.mkv', 'imu/imu0.csv', 'timestamps/', 'meta.json'],
        note: {
          en: 'One folder, written by the app; copy it and the take is complete.',
          zh: 'App 写好一个目录，拷走它，这次录制就完整了。',
        },
      },
    },
  },

  specs: {
    num: '04',
    kicker: { en: 'Specs', zh: '规格' } satisfies Bi,
    title: { en: 'By the numbers.', zh: '用数字说话。' } satisfies Bi,
    intro: {
      en: 'Measured on the reference build: 25° curved shell, 2UQ2 kit and a Huawei STG-AL00. Frame rate, weight and storage are measurements; field of view and IMU rate are module specs.',
      zh: '参考配置实测：25° 环形外壳、2UQ2 套件与华为 STG-AL00。帧率、重量与存储为实测值；视场角与 IMU 频率为模组规格。',
    } satisfies Bi,
    groups: [
      {
        label: { en: 'Optics & sensor', zh: '光学与传感' },
        items: [
          { label: { en: 'Cameras', zh: '相机' }, value: { en: '2 × 1920 × 1080, split from 3840 × 1080 MJPEG', zh: '2 × 1920 × 1080，由 3840 × 1080 MJPEG 拆分' } },
          { label: { en: 'Frame rate', zh: '帧率' }, value: { en: '29.24–29.65 fps per eye, measured (30 fps target)', zh: '左右各 29.24–29.65 fps（目标 30 fps，实测）' } },
          { label: { en: 'Field of view', zh: '视场角' }, value: { en: '≈ 100° diagonal, per eye', zh: '单目对角 ≈ 100°' } },
          { label: { en: 'IMU', zh: 'IMU' }, value: { en: '6-axis · 200 Hz', zh: '六轴 · 200 Hz' } },
        ],
      },
      {
        label: { en: 'Body & storage', zh: '本体与存储' },
        items: [
          { label: { en: 'Weight', zh: '重量' }, value: { en: '107 g — 25° shell, assembled; ≈120 g with strap', zh: '107 g——25° 环形版装配后；含头带约 120 g' } },
          { label: { en: 'Power', zh: '供电' }, value: { en: '5 V from the phone', zh: '手机 5 V 供电' } },
          { label: { en: 'Storage', zh: '存储' }, value: { en: '≈ 21 GB per recorded hour', zh: '约 21 GB/小时' } },
          { label: { en: 'Outputs', zh: '输出' }, value: { en: '2 × MKV · timestamps · IMU CSV · session meta (+WAV when audio is valid)', zh: '左右 MKV · 帧时间戳 · IMU CSV · 会话元数据（录音有效时另附 WAV）' } },
        ],
      },
      {
        label: { en: 'Software & phone', zh: '软件与手机' },
        items: [
          { label: { en: 'Recorder', zh: '录制端' }, value: { en: 'Android 12+ · arm64-v8a · USB host/OTG', zh: 'Android 12+ · arm64-v8a · USB Host/OTG' } },
          { label: { en: 'Tested phone', zh: '测试机型' }, value: { en: 'Huawei STG-AL00', zh: '华为 STG-AL00' } },
          { label: { en: 'Calibration', zh: '标定' }, value: { en: 'AprilGrid 6×6 · Kalibr on Ubuntu', zh: 'AprilGrid 6×6 · Ubuntu 上的 Kalibr' } },
          { label: { en: 'Published', zh: '公开内容' }, value: { en: 'App · tools · CAD · targets', zh: 'App · 工具 · 结构 · 标定板' } },
        ],
      },
    ],
    note: {
      en: 'Frame rate, weight and storage are measured on this build; FOV and IMU rate are module specifications. Your print and camera batch will vary.',
      zh: '帧率、重量与存储为本配置实测；视场角与 IMU 频率为模组规格。打印件与相机批次不同会有差异。',
    } satisfies Bi,
  },

  kit: {
    num: '05',
    kicker: { en: 'Kit', zh: '套件' } satisfies Bi,
    title: { en: 'The parts, and the files.', zh: '零件清单，和能带走的文件。' } satisfies Bi,
    intro: {
      en: 'Three things make a headband: a stereo kit, a printed shell and a phone. The rest is a short parts list — and everything you need to download is right below.',
      zh: '一台头环只需要三样东西：双目套件、打印外壳和一台手机。其余是一份很短的物料清单，要下载的文件都在下面。',
    } satisfies Bi,
    partsLabel: { en: 'The essentials', zh: '三样核心' } satisfies Bi,
    parts: [
      {
        name: { en: 'YLX-2UQ2 stereo kit', zh: 'YLX-2UQ2 双目套件' },
        note: { en: 'Two cameras, one board with IMU, two ribbons.', zh: '两颗相机、一块带 IMU 的主板、两条排线。' },
        tag: { en: 'Kit', zh: '套件' },
      },
      {
        name: { en: 'Printed shells', zh: '打印外壳' },
        note: { en: 'One design pair; 1116 rectangular or 25° curved.', zh: '同一版的内外壳；1116 方形或 25° 环形。' },
        tag: { en: '3D print', zh: '3D 打印' },
      },
      {
        name: { en: 'The phone', zh: '手机' },
        note: { en: 'Android 12+, arm64-v8a, USB host.', zh: 'Android 12+、arm64-v8a、USB Host。' },
        tag: { en: 'You may have one', zh: '手边就有' },
      },
    ],
    extrasLabel: { en: 'Also needed', zh: '还需要' } satisfies Bi,
    extras: [
      { name: { en: 'Fasteners and strap', zh: '固定件与头带' }, note: { en: 'Screws, posts, head strap', zh: '螺丝、固定柱、头带' } },
      { name: { en: 'USB-C cable', zh: 'USB-C 线' }, note: { en: 'Data-capable, OTG', zh: '可传数据、支持 OTG' } },
      { name: { en: 'AprilGrid target', zh: 'AprilGrid 标定板' }, note: { en: 'A4 or 700 mm, 100% print', zh: 'A4 或 700 mm，100% 打印' } },
    ],
    filesLabel: { en: 'Files', zh: '文件' } satisfies Bi,
    downloads: [
      {
        label: { en: 'Shells — STEP + STL', zh: '外壳 — STEP + STL' },
        meta: { en: '1116 rectangular · 25° curved · ZIP', zh: '1116 方形 · 25° 环形 · ZIP' },
        href: SITE.egohardwareRelease,
        external: true,
      },
      {
        label: { en: 'Capture app — APK', zh: '采集 App — APK' },
        meta: { en: 'Android 12+ · debug-signed pre-release', zh: 'Android 12+ · 调试签名预发布' },
        href: SITE.egoapkRelease,
        external: true,
      },
    ],
    licensesLabel: { en: 'Licences', zh: '许可' } satisfies Bi,
    licenses: [
      {
        label: { en: 'Capture app', zh: '采集 App' },
        meta: { en: 'Apache-2.0', zh: 'Apache-2.0' },
        href: 'https://github.com/baai-ahadata/Ego-Capture/blob/main/LICENSE',
      },
      {
        label: { en: 'Shell CAD', zh: '外壳 CAD' },
        meta: { en: 'CERN-OHL-S-2.0', zh: 'CERN-OHL-S-2.0' },
        href: 'https://github.com/baai-ahadata/Ego-Capture/blob/main/LICENSE-hardware',
      },
    ],
    moreLabel: { en: 'Also published', zh: '另已公开' } satisfies Bi,
    more: [
      { label: { en: 'AprilGrid targets', zh: 'AprilGrid 标定板' }, href: 'downloads/ego-capture/april_6x6_4x4.zip' },
      { label: { en: 'Calibration tool', zh: '标定工具' }, href: SITE.egocalibRelease, external: true },
    ],
    repo: {
      label: { en: 'Source, notes and every assembly step', zh: '源码、说明与全部装配步骤' },
      href: SITE.egocapture,
      meta: 'github.com/baai-ahadata/Ego-Capture',
    },
    note: {
      en: 'The two shells are trial fits; recalibrate after any change to the camera geometry.',
      zh: '两版外壳均为试装版；改动相机位置或角度后重新标定。',
    } satisfies Bi,
  },
}
