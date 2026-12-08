import React from 'react';
import { getRolesPaginated } from '@/lib/roles-tech-store';
import { HirePageClient } from '@/components/hire/HirePageClient';
import { Role } from '@/types/roles-tech';

export const dynamic = 'force-dynamic';

export default async function HirePage() {
  let roles: Role[] = [];
  let loadedFromDatabase = false;

  try {
    const res = await getRolesPaginated({
      includeClosed: true,
      summary: true,
      limit: 100,
    });
    roles = res.roles;
    loadedFromDatabase = true;
  } catch (err) {
    console.error('Failed to load roles from database for /hire:', err);
  }

  return <HirePageClient initialRoles={roles} loadedFromDatabase={loadedFromDatabase} />;
}
