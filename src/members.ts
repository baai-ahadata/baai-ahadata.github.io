import type { Bi } from './types'

const copy = (en: string, zh: string): Bi => ({ en, zh })

interface Member {
  id: string
  name: Bi
  role: Bi
  school?: Bi
  bio: Bi
  photo?: boolean
  links?: { label: Bi; href: string }[]
}

const technical = copy('Technical Staff', '技术人员')
const intern = copy('Intern', '实习生')
const student = copy('Collaborating Student', '合作学生')
const bupt = copy('Beijing University of Posts and Telecommunications', '北京邮电大学')
const homepage = copy('Homepage', '个人主页')
const github = copy('GitHub', 'GitHub')
const report = { label: copy('HumanCOIN report', 'HumanCOIN 报告'), href: 'https://arxiv.org/html/2611.26434v1' }

export const MEMBER_GROUPS = [
  {
    id: 'leadership',
    title: copy('Leadership', '团队负责人'),
    members: [
      {
        id: 'guocai-yao', name: copy('Guocai Yao', '姚国才'),
        role: copy('Leader & Principal Investigator', '团队负责人 / 首席研究员'),
        bio: copy('Guocai Yao leads embodied data at BAAI. He is a corresponding author of HumanCOIN and co-led RoboCOIN, an open dataset for bimanual robot manipulation.', '姚国才是智源研究院具身数据负责人、HumanCOIN 通讯作者，也是双臂机器人操作开源数据集 RoboCOIN 的项目负责人之一。'),
      },
      {
        id: 'shihan-wu', name: copy('Shihan Wu', '吴世涵'), photo: true,
        role: copy('Co-leader & Technical Lead', '联合负责人 / 技术负责人'),
        school: copy('University of Electronic Science and Technology of China', '电子科技大学'),
        bio: copy(
          "Shihan Wu’s research focuses on large-scale manipulation data, vision-language-action (VLA) adaptation, and vision-language models. He has published seven papers in venues including CVPR, ICLR, ICRA, and IJCV.\n\nHe led the open-source HumanCOIN and RoboCOIN dataset projects. HumanCOIN contains 12,500 hours of egocentric data, and RoboCOIN contains more than 180,000 bimanual demonstrations. His open datasets have been used by more than 80 institutions worldwide and have surpassed 100 million cumulative downloads. He has been invited to review for RSS, NeurIPS, ICLR, BMVC, and the IEEE journals TPAMI and RA-L.",
          "吴世涵的研究聚焦大规模操作数据、视觉—语言—动作（VLA）模型适配与视觉语言模型，已在 CVPR、ICLR、ICRA 和 IJCV 等会议与期刊发表 7 篇论文。\n\n他主导了 HumanCOIN 和 RoboCOIN 两个开源数据集项目。HumanCOIN 包含 12,500 小时第一视角数据，RoboCOIN 包含超过 18 万条双臂操作示范。他参与建设的开源数据集已被全球 80 多家机构使用，累计下载量超过 1 亿次。他曾受邀为 RSS、NeurIPS、ICLR、BMVC 以及 IEEE 期刊 TPAMI 和 RA-L 审稿。",
        ),
        links: [{ label: homepage, href: 'https://koorye.github.io/home/' }, { label: copy('Blog', '博客'), href: 'https://koorye.github.io/blog' }, { label: github, href: 'https://github.com/Koorye' }, { label: copy('Scholar', '谷歌学术'), href: 'https://scholar.google.com/citations?user=7VCaV5EAAAAJ' }],
      },
      {
        id: 'shaoxuan-xie', name: copy('Shaoxuan Xie', '谢绍玄'), photo: true,
        role: copy('Co-leader & Operations Lead', '联合负责人 / 运营负责人'),
        school: copy('Shanxi Normal University', '山西师范大学'),
        bio: copy(
          "Shaoxuan Xie sees high-quality data operations and reliable infrastructure as essential to AI research. At BAAI’s AhaData Group, he manages the internal data collection site, supports data procurement, and works with robotics companies and data providers to build open datasets. His goal is to make reliable data available for model development and real-world applications.",
          "谢绍玄认为，高质量的数据运营与稳定的数据基础设施是推进人工智能研究的基础。在智源研究院 AhaData 团队，他负责内部数据采集场地、支持数据采购，并与具身智能企业及数据供应商共同建设开源数据集，为模型研发和实际应用提供可靠的数据。",
        ),
      },
      {
        id: 'you-liu', name: copy('You Liu', '刘优'), photo: true,
        role: copy('Co-leader & Engineering Lead', '联合负责人 / 工程负责人'),
        school: copy('University of Shanghai for Science and Technology', '上海理工大学'),
        bio: copy(
          "You Liu focuses on embodied intelligence, egocentric perception, and spatial understanding. Through RoboCOIN and HumanCOIN, she builds scalable multimodal data infrastructure that connects human experience with robot learning.",
          "刘优关注具身智能、第一视角感知与空间理解。她通过 RoboCOIN 和 HumanCOIN 建设可扩展的多模态数据基础设施，将人类经验用于机器人学习。",
        ),
      },
    ] satisfies Member[],
  },
  {
    id: 'technical',
    title: copy('Technical Staff', '技术团队'),
    members: [
      {
        id: 'xiang-yang', name: copy('Xiang Yang', '杨翔'), photo: true, role: technical,
        school: copy('Tibet University', '西藏大学'),
        bio: copy(
          "Xiang Yang is interested in artificial intelligence. His work focuses on providing AI systems with real-world data collected from robots and people.",
          "杨翔关注人工智能，主要工作是为 AI 系统提供来自机器人和人类的真实世界数据。",
        ),
        links: [{ label: github, href: 'https://github.com/Ryu-Yang' }],
      },
      {
        id: 'minghui-qin', name: copy('Minghui Qin', '秦明辉'), photo: true, role: technical,
        school: copy('Zhengzhou University', '郑州大学'),
        bio: copy(
          "Minghui Qin’s research interests include embodied AI and data infrastructure. His previous work focused on multi-agent reinforcement learning and cooperative control of multi-robot systems. He is currently investigating automated data annotation and multimodal data augmentation.",
          "秦明辉关注具身智能与数据基础设施。此前，他研究多智能体强化学习与多机器人系统的协同控制，目前关注自动化数据标注和多模态数据增强。",
        ),
      },
      {
        id: 'jinbang-guo', name: copy('Jinbang Guo', '郭金榜'), photo: true, role: technical,
        school: copy('Baoding University', '保定学院'),
        bio: copy(
          "Jinbang Guo is an embodied AI researcher at BAAI and holds a B.Eng. in Robotics Engineering. His work spans sim-to-real deployment, closed-loop data pipelines, adaptive embodied planning, and dexterous manipulation. He works with Linux, Python, C/C++, ROS, and NVIDIA Isaac Sim, and has fine-tuned and deployed VLA and vision-language models—including GR00T, OpenPi, and Qwen2.5-VL—on platforms such as Unitree G1, AgileX ALOHA, and MMK.\n\nHe co-authored CausGround, LIBERO-Safety, and Dexora, listed in his profile as accepted at ICLR 2027, ECCV 2026, and ICRA 2026, respectively. His profile also lists additional work under review at RSS 2027 and CVPR 2027.",
          "郭金榜是智源研究院具身智能研究人员，获得机器人工程工学学士学位。他的工作涵盖仿真到真机部署、闭环数据流程、具身自适应规划和灵巧操作。他使用 Linux、Python、C/C++、ROS 和 NVIDIA Isaac Sim，并在 Unitree G1、AgileX ALOHA 和 MMK 等平台上微调和部署过 GR00T、OpenPi 和 Qwen2.5-VL 等 VLA 或视觉语言模型。\n\n他参与撰写了 CausGround、LIBERO-Safety 和 Dexora。据本人提供的简介，三项成果分别被 ICLR 2027、ECCV 2026 和 ICRA 2026 接收，另有工作正在 RSS 2027 和 CVPR 2027 审稿。",
        ),
        links: [{ label: homepage, href: 'https://app.notion.com/p/guojinbang/31536d52350e80c89284fa2beac91248' }, { label: github, href: 'https://github.com/xiaobei13373' }],
      },
    ] satisfies Member[],
  },
  {
    id: 'interns',
    title: copy('Interns', '实习生'),
    members: [
      {
        id: 'longhan-jiao', name: copy('Longhan Jiao', '焦龙涵'), photo: true, role: intern,
        school: copy('University of Science and Technology of China', '中国科学技术大学'),
        bio: copy(
          "Longhan Jiao studies embodied intelligence and robot learning, with a focus on vision-language-action (VLA) models, world models, and embodied data. His current work covers VLA post-training, world-model-based prediction and planning, embodied data construction and curation, data-efficient manipulation learning, skill generalization, and rapid policy adaptation. He aims to help robots learn and adapt autonomously and manipulate reliably in complex, changing environments.",
          "焦龙涵研究具身智能与机器人学习，尤其关注视觉—语言—动作（VLA）模型、世界模型和具身数据。目前的研究包括 VLA 后训练、基于世界模型的预测与规划、具身数据构建与整理、数据高效的操作学习、技能泛化和策略快速适配。他希望提升机器人在复杂动态环境中的自主学习、适应与操作能力。",
        ),
      },
      {
        id: 'chunyu-he', name: copy('Chunyu He', '何纯宇'), photo: true, role: intern,
        school: copy('Peking University', '北京大学'),
        bio: copy('Chunyu He is a doctoral student at Peking University and a co-author of HumanCOIN, a first-person manipulation dataset for studying human intent.', '何纯宇是北京大学博士研究生，也是 HumanCOIN 的共同作者。该数据集通过第一视角操作记录研究人类意图。'),
        links: [{ label: copy('USTC profile', '中国科大报道'), href: 'https://news.ustc.edu.cn/info/1055/93097.htm' }, report],
      },
    ] satisfies Member[],
  },
  {
    id: 'collaborating-students',
    title: copy('Collaborating Students', '合作学生'),
    members: [
      {
        id: 'hongyu-wu', name: copy('Hongyu Wu', '吴泓宇'), photo: true, role: student, school: bupt,
        bio: copy(
          "Hongyu Wu studies embodied intelligence and robot learning, particularly bimanual manipulation, cross-embodiment skill transfer, VLA models, and embodied datasets. His current research uses data-driven manipulation learning to improve skill generalization and autonomous execution in complex scenarios.",
          "吴泓宇研究具身智能与机器人学习，尤其关注双臂操作、跨本体技能迁移、VLA 模型和具身数据集。目前，他探索数据驱动的操作学习，以提高机器人在复杂场景中的技能泛化和自主执行能力。",
        ),
      },
      {
        id: 'yang-hu', name: copy('Yang Hu', '胡杨'), photo: true, role: student, school: bupt,
        bio: copy(
          "Yang Hu studies embodied intelligence and robot learning, particularly vision-language-action (VLA) models, reinforcement learning, and robot manipulation. His current work explores reinforcement learning for VLA post-training, robotic skill generalization, and rapid policy adaptation. He aims to improve how robots learn autonomously, generalize their skills, and manipulate objects in complex, changing environments.",
          "胡杨研究具身智能和机器人学习，尤其关注视觉—语言—动作（VLA）模型、强化学习和机器人操作。目前的工作包括基于强化学习的 VLA 后训练、机器人技能泛化以及策略快速适配，目标是提高机器人在复杂动态环境中的自主学习、技能泛化和操作能力。",
        ),
      },
      {
        id: 'xuelian-yuan', name: copy('Xuelian Yuan', '袁雪莲'), photo: true, role: student, school: bupt,
        bio: copy(
          "Xuelian Yuan is interested in embodied intelligence, robotics, and data infrastructure. She focuses on building scalable data collection and processing systems, improving data quality, and supporting large-scale embodied AI datasets for robot learning and real-world applications.",
          "袁雪莲关注具身智能、机器人与数据基础设施。她致力于建设可扩展的数据采集与处理系统、提升数据质量，并支持面向机器人学习和实际应用的大规模具身智能数据集建设。",
        ),
      },
    ] satisfies Member[],
  },
] satisfies { id: string; title: Bi; members: Member[] }[]
