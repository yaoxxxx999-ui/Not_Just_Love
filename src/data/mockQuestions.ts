import { Question } from '../types';

export const mockQuestions: Question[] = [
  {
    id: 1,
    content: "你上一次感到纯粹的快乐是什么时候？",
    level: 1,
    difficulty_score: 2,
    scene_tags: ["破冰", "回忆"],
    interpretation: "这个问题旨在引导对方分享积极的情绪体验，建立初步的信任感。",
    follow_up: "那个时刻有什么特别的人或事让你如此快乐？"
  },
  {
    id: 2,
    content: "如果可以改变过去的一个决定，你会选哪一个？",
    level: 2,
    difficulty_score: 4,
    scene_tags: ["进阶", "反思"],
    interpretation: "探讨遗憾和价值观，了解对方在人生转折点上的思考逻辑。",
    follow_up: "如果不改变，你觉得现在的自己会有什么不同？"
  },
  {
    id: 3,
    content: "你最害怕被别人看穿的弱点是什么？",
    level: 3,
    difficulty_score: 5,
    scene_tags: ["灵魂拷问", "脆弱性"],
    interpretation: "极度深度的自我暴露，需要极高的安全感。探讨内心的恐惧与防御机制。",
    follow_up: "为什么这个弱点对你来说如此敏感？"
  },
  {
    id: 4,
    content: "你觉得一段关系中，最不可原谅的行为是什么？",
    level: 2,
    difficulty_score: 3,
    scene_tags: ["价值观", "底线"],
    interpretation: "明确对方的道德底线和对关系的期待。",
    follow_up: "这种看法是源于你过去的经历吗？"
  },
  {
    id: 5,
    content: "如果你明天就会消失，你最想留给世界的一句话是什么？",
    level: 3,
    difficulty_score: 5,
    scene_tags: ["生命意义", "终极"],
    interpretation: "探讨生命的核心价值和遗赠，揭示对方最看重的东西。",
    follow_up: "这句话对你现在的活法有什么启发？"
  }
];
