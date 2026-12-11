import { AdminRole, PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import { hashPassword } from '../src/utils/password.js';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  const superEmail = (process.env.SEED_SUPER_ADMIN_EMAIL || 'super@fillcarts.com').toLowerCase();
  const superPassword = process.env.SEED_SUPER_ADMIN_PASSWORD || 'SuperAdmin@123';
  const superHash = await hashPassword(superPassword);

  await prisma.adminUser.upsert({
    where: { email: superEmail },
    update: {},
    create: {
      name: 'Aarav Mehta',
      email: superEmail,
      mobile: '+15550100',
      passwordHash: superHash,
      status: 'ACTIVE',
      roles: {
        create: [{ role: 'super_admin' }],
      },
    },
  });

  const demoAdmins: Array<{
    name: string;
    email: string;
    mobile: string;
    roles: AdminRole[];
  }> = [
    {
      name: 'Priya Nair',
      email: 'priya.nair@fillcarts.com',
      mobile: '+15550101',
      roles: ['operations_admin'],
    },
    {
      name: 'Elena Rostova',
      email: 'elena.rostova@fillcarts.com',
      mobile: '+15550103',
      roles: ['finance_admin'],
    },
    {
      name: 'Neha Kapoor',
      email: 'neha.kapoor@fillcarts.com',
      mobile: '+15550104',
      roles: ['support_admin'],
    },
    {
      name: 'Marcus Chen',
      email: 'marcus.chen@fillcarts.com',
      mobile: '+15550105',
      roles: ['marketing_admin'],
    },
  ];

  const demoHash = await hashPassword('DemoAdmin@123');

  for (const admin of demoAdmins) {
    await prisma.adminUser.upsert({
      where: { email: admin.email },
      update: {},
      create: {
        name: admin.name,
        email: admin.email,
        mobile: admin.mobile,
        passwordHash: demoHash,
        status: 'ACTIVE',
        roles: {
          create: admin.roles.map((role) => ({ role })),
        },
      },
    });
  }

  console.log('Seed completed: Super Admin + 4 subordinate role admins.');
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
