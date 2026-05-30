import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../lib/password";

const prisma = new PrismaClient();

// 데모 계정 공통 비밀번호: carrot123
const demoPassword = hashPassword("carrot123");

async function main() {
  const admin = await prisma.user.upsert({
    where: { email: "admin@rabbit.community" },
    update: { password: demoPassword },
    create: {
      name: "관리자 토끼",
      email: "admin@rabbit.community",
      password: demoPassword,
      avatar: "👑",
      role: "admin",
    },
  });

  const carrot = await prisma.user.upsert({
    where: { email: "carrot@rabbit.community" },
    update: { password: demoPassword },
    create: {
      name: "당근러버",
      email: "carrot@rabbit.community",
      password: demoPassword,
      avatar: "🥕",
      role: "user",
    },
  });

  const hop = await prisma.user.upsert({
    where: { email: "hop@rabbit.community" },
    update: { password: demoPassword },
    create: {
      name: "깡총이",
      email: "hop@rabbit.community",
      password: demoPassword,
      avatar: "🐰",
      role: "user",
    },
  });

  const now = Date.now();
  const at = (offsetMin: number) => new Date(now - offsetMin * 60000);

  const posts = [
    {
      title: "래빗 커뮤니티에 오신 걸 환영해요! 🐰",
      content:
        "안녕하세요, 토끼 친구들!\n\n여기는 당근과 풀, 그리고 따뜻한 이야기가 모이는 공간이에요. 자유롭게 글을 쓰고 서로의 하루를 나눠봐요.\n\n첫 글을 남겨보는 건 어때요?",
      authorId: admin.id,
      createdAt: at(120),
      updatedAt: at(120),
    },
    {
      title: "오늘 먹은 당근이 너무 달았어요 🥕",
      content:
        "시장에서 사 온 당근이 진짜 꿀맛이었어요. 다들 추천하는 당근 맛집 있나요?\n\n저는 햇당근을 제일 좋아한답니다.",
      authorId: carrot.id,
      createdAt: at(60),
      updatedAt: at(60),
    },
    {
      title: "깡총깡총 산책 코스 공유합니다",
      content:
        "동네에 풀이 많고 조용한 산책로를 발견했어요. 아침 일찍 가면 이슬 맺힌 클로버를 먹을 수 있어요 🍀\n\n사진은 다음에 올릴게요!",
      authorId: hop.id,
      createdAt: at(15),
      updatedAt: at(15),
    },
  ];

  for (const post of posts) {
    await prisma.post.create({ data: post });
  }

  console.log("Seed 완료: 사용자 3명, 게시글 3개");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
