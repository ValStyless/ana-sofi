import { useMemo } from 'react';
import { User } from '../types/admin';

export function useAgeDistribution(users: User[] = []) {
  return useMemo(() => {
    const counts = { jovenes: 0, adultos: 0, ancianos: 0 };
    users.forEach((u) => {
      const age = typeof (u as any).age === 'number' ? (u as any).age : Number((u as any).age);
      if (!Number.isFinite(age)) return;
      if (age < 30) counts.jovenes += 1;
      else if (age < 60) counts.adultos += 1;
      else counts.ancianos += 1;
    });
    const total = counts.jovenes + counts.adultos + counts.ancianos;
    return {
      ageStats: {
        'Jóvenes (18-29)': counts.jovenes,
        'Adultos (30-59)': counts.adultos,
        'Ancianos (60+)': counts.ancianos,
      },
      total,
    };
  }, [users]);
}
