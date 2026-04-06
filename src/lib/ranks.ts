import { prisma } from "./prisma";

export const RANKS = {
  CONSULTANT: "Consultant",
  ASSISTANT_MANAGER: "Assistant Manager",
  MANAGER: "Manager",
  SENIOR_MANAGER: "Senior Manager",
  DIRECTOR: "Director",
};

export async function calculateRank(userId: string): Promise<string> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      referrals: {
        include: {
          referrals: true,
        },
      },
    },
  });

  if (!user) return RANKS.CONSULTANT;

  // Count total active points from direct + indirect team
  const teamPoints = await getTeamActivePoints(userId);
  const totalActivePoints = user.activePoints + teamPoints;

  // Check for Director: 5 Senior Managers in downline
  const seniorManagerCount = await countDownlineWithRank(userId, RANKS.SENIOR_MANAGER);
  if (seniorManagerCount >= 5) return RANKS.DIRECTOR;

  // Check for Senior Manager: 2 Senior Managers in downline
  if (seniorManagerCount >= 2) return RANKS.SENIOR_MANAGER;

  // Check for Manager: 2000 active points
  if (totalActivePoints >= 2000) return RANKS.MANAGER;

  // Check for Assistant Manager: 1000 active points
  if (totalActivePoints >= 1000) return RANKS.ASSISTANT_MANAGER;

  return RANKS.CONSULTANT;
}

async function getTeamActivePoints(userId: string): Promise<number> {
  const directReferrals = await prisma.user.findMany({
    where: { referredById: userId, isActive: true },
  });

  let total = 0;
  for (const ref of directReferrals) {
    total += ref.activePoints;
    total += await getTeamActivePoints(ref.id);
  }
  return total;
}

async function countDownlineWithRank(userId: string, rank: string): Promise<number> {
  const directReferrals = await prisma.user.findMany({
    where: { referredById: userId },
  });

  let count = 0;
  for (const ref of directReferrals) {
    if (ref.rank === rank) count++;
    count += await countDownlineWithRank(ref.id, rank);
  }
  return count;
}

export async function updateUserRank(userId: string): Promise<void> {
  const newRank = await calculateRank(userId);
  await prisma.user.update({
    where: { id: userId },
    data: { rank: newRank },
  });

  // Also update parent ranks up the chain
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (user?.referredById) {
    await updateUserRank(user.referredById);
  }
}
