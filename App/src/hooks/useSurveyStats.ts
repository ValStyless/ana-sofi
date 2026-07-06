import { useState, useEffect } from "react";
import { buildApiUrl } from "../config/api";
import { User } from "../types/admin";
import { useAgeDistribution } from "./useAgeDistribution";
import { ZONAS_TOLUCA } from "../components/LoginModal/data";

export function useSurveyStats(users: User[] = [], ageDistribution?: Record<string, number>, zoneStats: Record<string, number> = {}) {
  // --- ESTADOS DE MODALES Y PAGINACIÓN ---
  const [showZoneDetails, setShowZoneModal] = useState(false);
  const [activeAgeModal, setActiveAgeModal] = useState<null | 'jovenes' | 'adultos' | 'ancianos'>(null);
  const [agePage, setAgePage] = useState(1);
  const [ageLimit] = useState(10);
  const [ageUsersTotal, setAgeUsersTotal] = useState<number | null>(null);
  const [ageUsers, setAgeUsers] = useState<User[]>([]);
  const [ageLoading, setAgeLoading] = useState(false);

  // --- FETCH: USUARIOS POR RANGO DE EDAD ---
  useEffect(() => {
    let cancelled = false;
    const fetchPage = async () => {
      if (!activeAgeModal) return;
      setAgeLoading(true);
      try {
        const token = localStorage.getItem('vaktorn_token') || localStorage.getItem('token');
        const headers: any = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;
        
        const offset = (agePage - 1) * ageLimit;
        const params = new URLSearchParams();
        params.set('limit', String(ageLimit));
        params.set('offset', String(offset));
        params.set('ageRange', activeAgeModal);
        
        const res = await fetch(buildApiUrl(`admin/users?${params.toString()}`), { headers });
        if (!res.ok) throw new Error('Error cargando usuarios');
        
        const data = await res.json();
        if (cancelled) return;
        
        setAgeUsers(data.users || data || []);
        if (data.total !== undefined) setAgeUsersTotal(data.total);
      } catch (e) {
        console.error('Error fetching age users', e);
        setAgeUsers([]);
      } finally {
        if (!cancelled) setAgeLoading(false);
      }
    };
    fetchPage();
    return () => { cancelled = true; };
  }, [activeAgeModal, agePage, ageLimit]);

  // --- LÓGICA DE EDADES ---
  let ageStats: Record<string, number> = {};
  let ageTotal = 0;
  if (ageDistribution && Object.keys(ageDistribution).length > 0) {
    ageStats = {
      'Jóvenes (18-29)': ageDistribution.jovenes || 0,
      'Adultos (30-59)': ageDistribution.adultos || 0,
      'Ancianos (60+)': ageDistribution.ancianos || 0,
    };
    ageTotal = (ageStats['Jóvenes (18-29)'] || 0) + (ageStats['Adultos (30-59)'] || 0) + (ageStats['Ancianos (60+)'] || 0);
  } else {
    const computed = useAgeDistribution(users);
    ageStats = computed.ageStats;
    ageTotal = computed.total;
  }

  // --- LÓGICA DE ZONAS TERRITORIALES ---
  const rawZoneEntries = ZONAS_TOLUCA.map((z: string) => ({ zone: z, count: zoneStats[z] || 0 }));
  const sortedZones = [...rawZoneEntries].sort((a, b) => b.count - a.count);
  const totalZone = sortedZones.reduce((s: number, e) => s + e.count, 0);
  const topZone = sortedZones.length > 0 && sortedZones[0].count > 0 ? sortedZones[0] : null;

  // Utilidad de colores para las zonas
  const colors = ['#C5A28C','#F59E0B','#EF4444','#10B981','#3B82F6','#8B5CF6','#EC4899','#F97316','#06B6D4','#7C3AED'];
  const getColorForZone = (zoneName: string) => {
    const index = rawZoneEntries.findIndex(z => z.zone === zoneName);
    return colors[index % colors.length];
  };

  const stops = rawZoneEntries.map((e, i) => ({ color: colors[i % colors.length], value: totalZone === 0 ? 0 : Math.round((e.count / totalZone) * 10000) / 100 }));
  const gradientParts = stops.map((s, i) => `${s.color} ${stops.slice(0, i).reduce((a, b) => a + b.value, 0)}% ${stops.slice(0, i + 1).reduce((a, b) => a + b.value, 0)}%`);
  const bgStyle = { background: totalZone === 0 ? '#1E293B' : `conic-gradient(${gradientParts.join(',')})` };

  return {
    showZoneDetails, setShowZoneModal,
    activeAgeModal, setActiveAgeModal,
    agePage, setAgePage, ageLimit, ageUsersTotal, ageUsers, ageLoading,
    ageStats, ageTotal,
    sortedZones, totalZone, topZone, getColorForZone, bgStyle
  };
}