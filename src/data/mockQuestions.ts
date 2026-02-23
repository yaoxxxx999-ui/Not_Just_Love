import { Question } from '../types';

export const mockQuestions: Question[] = [
  {
    id: 1,
    content: "如果可以邀请世界上任何人共进晚餐，你会选谁？为什么？",
    level: 1,
    difficulty_score: 2,
    scene_tags: ["人生", "价值观", "榜样"],
    interpretation: "反映理想投射与价值排序，揭示其向往的人格特质。",
    follow_up: "这个人身上最吸引你的品质是什么？"
  },
  {
    id: 2,
    content: "你希望出名吗？如果是，希望因为什么而被记住？",
    level: 1,
    difficulty_score: 3,
    scene_tags: ["自我认同", "成就", "公众形象"],
    interpretation: "探索自我认同结构与成就动机，评估外在认可需求。",
    follow_up: "如果不被大众记住，你还会坚持做那件事吗？"
  },
  {
    id: 3,
    content: "在打电话前，你会提前排练要说的话吗？为什么？",
    level: 1,
    difficulty_score: 2,
    scene_tags: ["沟通方式", "焦虑", "控制感"],
    interpretation: "观察其社交焦虑水平与对可控性的需求。",
    follow_up: "通常什么情境会让你更想提前准备？"
  },
  {
    id: 4,
    content: "对你来说，“完美的一天”是什么样的？",
    level: 1,
    difficulty_score: 2,
    scene_tags: ["生活方式", "幸福感", "偏好"],
    interpretation: "呈现其幸福来源与生活节奏偏好。",
    follow_up: "这种理想的一天最近实现过吗？"
  },
  {
    id: 5,
    content: "你上一次为自己唱歌是什么时候？为别人唱呢？",
    level: 1,
    difficulty_score: 3,
    scene_tags: ["表达欲", "羞怯", "亲密边界"],
    interpretation: "测试自我表达的开放度与羞耻阈值。",
    follow_up: "当时的情境让你感觉自在还是尴尬？"
  },
  {
    id: 6,
    content: "如果你可以活到90岁，并保留30岁的大脑或身体，你会选哪一个？",
    level: 1,
    difficulty_score: 4,
    scene_tags: ["衰老", "自我价值", "身体认同"],
    interpretation: "揭示对认知能力或身体状态的价值排序。",
    follow_up: "这个选择背后最担心失去的是什么？"
  },
  {
    id: 7,
    content: "你是否有一种关于自己将如何离世的直觉？",
    level: 1,
    difficulty_score: 6,
    scene_tags: ["死亡观", "控制感", "存在感"],
    interpretation: "触及存在焦虑与对不可控事件的态度。",
    follow_up: "这种想法让你平静还是不安？"
  },
  {
    id: 8,
    content: "说出你和对方可能共有的三个特点。",
    level: 1,
    difficulty_score: 2,
    scene_tags: ["共鸣", "归属感", "观察力"],
    interpretation: "促进投射与相似性建立，增强安全感。",
    follow_up: "你是怎么发现这些共同点的？"
  },
  {
    id: 9,
    content: "在你的人生中，最让你感到感恩的是什么？",
    level: 1,
    difficulty_score: 3,
    scene_tags: ["感恩", "价值观", "成长"],
    interpretation: "揭示意义感来源与核心情感资源。",
    follow_up: "这份感恩对现在的你有什么影响？"
  },
  {
    id: 10,
    content: "如果可以改变成长过程中的任何一件事，你会改变什么？",
    level: 1,
    difficulty_score: 5,
    scene_tags: ["原生家庭", "遗憾", "自我修正"],
    interpretation: "探查未完成议题与自我重塑愿望。",
    follow_up: "如果真的改变了，你觉得自己会变成怎样的人？"
  },
  {
    id: 11,
    content: "用四分钟时间，尽量详细地讲述你的人生故事。",
    level: 1,
    difficulty_score: 4,
    scene_tags: ["人生轨迹", "叙事方式", "自我整合"],
    interpretation: "通过叙事结构观察其自我认知与重点记忆。",
    follow_up: "哪一段经历最塑造今天的你？"
  },
  {
    id: 12,
    content: "如果明天醒来可以获得一种新能力或品质，你希望是什么？",
    level: 1,
    difficulty_score: 3,
    scene_tags: ["渴望", "自我提升", "理想自我"],
    interpretation: "揭示理想自我与现实自我的差距。",
    follow_up: "目前阻碍你拥有它的是什么？"
  },

  // Level 2
  {
    id: 13,
    content: "如果有一颗水晶球能告诉你关于自己、生活或未来的真相，你最想知道什么？",
    level: 2,
    difficulty_score: 5,
    scene_tags: ["未来", "控制感", "不确定性"],
    interpretation: "揭示其焦虑焦点与对确定性的渴望程度。",
    follow_up: "如果真的知道答案，你会改变当下的选择吗？"
  },
  {
    id: 14,
    content: "有没有一件你长期想做却一直没有去做的事？为什么还没开始？",
    level: 2,
    difficulty_score: 4,
    scene_tags: ["拖延", "愿望", "行动力"],
    interpretation: "探索理想与现实差距及自我设限模式。",
    follow_up: "现在迈出第一步会是什么样？"
  },
  {
    id: 15,
    content: "你人生中最大的成就是什么？",
    level: 2,
    difficulty_score: 4,
    scene_tags: ["成就", "自我价值", "高光时刻"],
    interpretation: "体现自我评价标准与价值排序。",
    follow_up: "这份成就给你带来了哪些长期影响？"
  },
  {
    id: 16,
    content: "在一段关系中，你最看重朋友或身边人的什么特质？",
    level: 2,
    difficulty_score: 5,
    scene_tags: ["关系观", "边界", "价值观"],
    interpretation: "反映其依附风格与关系期望。",
    follow_up: "当这些特质缺失时，你通常怎么应对？"
  },
  {
    id: 17,
    content: "你最珍贵的一段记忆是什么？",
    level: 2,
    difficulty_score: 6,
    scene_tags: ["情感记忆", "归属感", "意义感"],
    interpretation: "触及核心情感资源与安全感来源。",
    follow_up: "这段记忆为什么在你心里这么重要？"
  },
  {
    id: 18,
    content: "你最痛苦的一段记忆是什么？",
    level: 2,
    difficulty_score: 8,
    scene_tags: ["创伤", "脆弱", "防御机制"],
    interpretation: "探测未愈合创伤与情绪调节方式。",
    follow_up: "那段经历对现在的你留下了什么影响？"
  },
  {
    id: 19,
    content: "如果知道自己将在一年后离世，你会改变现在的生活方式吗？为什么？",
    level: 2,
    difficulty_score: 7,
    scene_tags: ["死亡观", "优先级", "存在意义"],
    interpretation: "迫使其重新排序人生优先级。",
    follow_up: "现在有什么是被忽略的？"
  },
  {
    id: 20,
    content: "友谊或亲密关系对你意味着什么？",
    level: 2,
    difficulty_score: 6,
    scene_tags: ["依附", "归属感", "情感需求"],
    interpretation: "揭示依附需求强度与关系核心意义。",
    follow_up: "当关系出现裂痕时，你通常怎么修复？"
  },

  // Level 3
  {
    id: 21,
    content: "如果你觉得对方正在成为重要的人，请分享一件此刻真实的感受。",
    level: 3,
    difficulty_score: 7,
    scene_tags: ["关系进展", "情绪表达", "脆弱性"],
    interpretation: "测试当下情绪觉察与表达真实感受的能力。",
    follow_up: "这种感受是慢慢形成的，还是突然出现的？"
  },
  {
    id: 22,
    content: "分享一件你通常不会轻易告诉他人的小秘密。",
    level: 3,
    difficulty_score: 8,
    scene_tags: ["信任", "边界", "防御机制"],
    interpretation: "衡量信任阈值与自我暴露意愿。",
    follow_up: "你决定说出来的那一刻在想什么？"
  },
  {
    id: 23,
    content: "告诉对方，你欣赏TA的一个特质。",
    level: 3,
    difficulty_score: 4,
    scene_tags: ["肯定", "正向反馈", "观察力"],
    interpretation: "训练积极投射与具体化表达能力。",
    follow_up: "这个特质在哪个瞬间让你印象最深？"
  },
  {
    id: 24,
    content: "分享一次让你感到尴尬的经历。",
    level: 3,
    difficulty_score: 6,
    scene_tags: ["羞耻感", "自嘲", "情绪调节"],
    interpretation: "观察其对羞耻的整合程度与自我接纳。",
    follow_up: "现在回想起来，你还能笑着看待它吗？"
  },
  {
    id: 25,
    content: "你上一次在别人面前哭是什么时候？独自哭呢？",
    level: 3,
    difficulty_score: 7,
    scene_tags: ["情绪表达", "压抑", "安全感"],
    interpretation: "探测情绪表达的安全边界与压抑模式。",
    follow_up: "当时有没有人真正理解你的感受？"
  },
  {
    id: 26,
    content: "告诉对方，你已经开始喜欢TA的哪一点。",
    level: 3,
    difficulty_score: 5,
    scene_tags: ["关系确认", "正向连接", "信号表达"],
    interpretation: "强化连接感并测试反馈敏感度。",
    follow_up: "这种好感让你更放松还是更紧张？"
  },
  {
    id: 27,
    content: "有什么事情你觉得太严肃而不能拿来开玩笑？",
    level: 3,
    difficulty_score: 6,
    scene_tags: ["价值底线", "创伤触点", "边界感"],
    interpretation: "识别心理雷区与核心价值防线。",
    follow_up: "如果别人触碰这个话题，你会怎么回应？"
  },
  {
    id: 28,
    content: "如果今晚你将离世，却无法再联系任何人，你最后悔没有说出口的是什么？",
    level: 3,
    difficulty_score: 9,
    scene_tags: ["遗憾", "未竟情感", "存在意义"],
    interpretation: "触及深层未表达情感与生命遗憾。",
    follow_up: "现在说出来还来得及吗？"
  },
  {
    id: 29,
    content: "如果你最亲近的人突然离开，你最难以接受的是什么？",
    level: 3,
    difficulty_score: 8,
    scene_tags: ["失去", "依附", "情感需求"],
    interpretation: "揭示依附核心与情感依赖模式。",
    follow_up: "这种失去感让你最害怕什么？"
  },
  {
    id: 30,
    content: "和对方分享一个你们共同拥有的积极特质，并举例说明。",
    level: 3,
    difficulty_score: 5,
    scene_tags: ["认同感", "共同成长", "互相强化"],
    interpretation: "通过正向镜像增强连接与安全感。",
    follow_up: "你觉得这个特质未来会带来什么可能？"
  },
  {
    id: 31,
    content: "在对方完成句子“我希望身边有人可以……”后，说出你愿意为此做的一件事。",
    level: 3,
    difficulty_score: 7,
    scene_tags: ["承诺", "行动力", "支持"],
    interpretation: "测试责任感与支持型依附倾向。",
    follow_up: "这件事对你来说是自然的还是需要努力？"
  },
  {
    id: 32,
    content: "用一句话总结你此刻对这段交流的真实感受。",
    level: 3,
    difficulty_score: 6,
    scene_tags: ["当下觉察", "关系评估", "情绪整合"],
    interpretation: "评估即时体验与关系反馈能力。",
    follow_up: "这个感受和你最初的预期一样吗？"
  }
];
