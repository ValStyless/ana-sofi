import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { buildApiUrl } from '../config/api';
import { User, SurveyStats, Proposal } from '../types/admin';

async function readJsonResponse(res: Response) {
  const text = await res.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    throw new Error(text.slice(0, 200));
  }
}

export function useAdminDashboard() {
  const navigate = useNavigate();
  
  // --- ESTADOS GENERALES Y USUARIOS ---
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [users, setUsers] = useState<User[]>([]);
  const [visibleCount, setVisibleCount] = useState(10);
  const [loadingMore, setLoadingMore] = useState(false);
  const [totalUsers, setTotalUsers] = useState<number | null>(null);
  const [visibleRowIds, setVisibleRowIds] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  // --- FILTROS DE USUARIOS ---
  const [q, setQ] = useState('');
  const [onlyAdmin, setOnlyAdmin] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  
  // --- EDICIÓN Y ELIMINACIÓN DE USUARIOS ---
  const [deletingUserId, setDeletingUserId] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<User> | null>(null);
  
  // --- MODAL DE SALIDA ---
  const [showLogoutOpen, setShowLogoutOpen] = useState(false);
  
  // --- ENCUESTA ---
  const [surveyStats, setSurveyStats] = useState<SurveyStats>({
    facebook: 0, instagram: 0, tiktok: 0, propaganda: 0
  });
  const [zoneStats, setZoneStats] = useState<Record<string, number>>({});
  const [ageDistribution, setAgeDistribution] = useState<Record<string, number>>({});
  const totalVotes = Object.values(surveyStats).reduce((a, b) => a + b, 0);
  const getPercentage = (votes: number) => totalVotes === 0 ? 0 : Math.round((votes / totalVotes) * 100);

  // --- PROPUESTAS ---
  const [showProposalsModal, setShowProposalsModal] = useState(false);
  // --- GALERÍA ---
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [proposalsLoading, setProposalsLoading] = useState(false);
  const [proposalsOffset, setProposalsOffset] = useState(0);
  const [proposalsHasMore, setProposalsHasMore] = useState(true);
  const proposalsContainerRef = useRef<HTMLDivElement | null>(null);
  const [proposalsFilter, setProposalsFilter] = useState<'all' | 'unread' | 'reviewed'>('all');
  const [proposalsQuery, setProposalsQuery] = useState('');
  const [proposalsCounts, setProposalsCounts] = useState({ unread: 0, reviewed: 0, total: 0 });
  const [expandedProposalId, setExpandedProposalId] = useState<string | null>(null);
  
  // --- Estado para indicar cuál propuesta está siendo actualizada (marcar leída/no leída)
  const [updatingProposalId, setUpdatingProposalId] = useState<string | null>(null);
  // --- NUEVOS ESTADOS PARA EL BORRADO DE PROPUESTAS ---
  const [proposalToDelete, setProposalToDelete] = useState<string | null>(null);
  const [isDeletingProposal, setIsDeletingProposal] = useState(false);

  // ==========================================
  // EFECTOS
  // ==========================================

  // Carga inicial
  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const token = localStorage.getItem('vaktorn_token') || localStorage.getItem('token');
        if (!token) {
          setError('No hay sesión activa. Por favor inicia sesión como administrador.');
          setLoading(false);
          return;
        }

        const headers = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } as any;
        const params = new URLSearchParams();
        params.set('limit', '10');
        params.set('offset', '0');
        if (q) params.set('q', q);
        if (onlyAdmin) params.set('onlyAdmin', 'true');

        const [usersRes, statsRes] = await Promise.all([
          fetch(buildApiUrl(`admin/users?${params.toString()}`), { method: 'GET', headers }),
          fetch(buildApiUrl('admin/stats'), { method: 'GET', headers })
        ]);

        if (!usersRes.ok || !statsRes.ok) throw new Error('Acceso denegado. Credenciales inválidas.');

        const usersData = await readJsonResponse(usersRes);
        const statsData = await readJsonResponse(statsRes);

        if (usersData.users || Array.isArray(usersData)) {
          const list = usersData.users || usersData;
          setUsers(list);
          setTotalUsers(usersData.total ?? list.length);
          setVisibleCount(Math.min(list.length, 10));
          setTimeout(() => setVisibleRowIds(list.map((u: User) => u.id)), 20);
        }

        if (statsData.survey) {
          setSurveyStats({
            facebook: statsData.survey.facebook || 0,
            instagram: statsData.survey.instagram || 0,
            tiktok: statsData.survey.tiktok || 0,
            propaganda: statsData.survey.propaganda || 0,
          });
        }
        if (statsData.zones) {
          setZoneStats(statsData.zones || {});
        }
        if (statsData.ageDistribution) {
          setAgeDistribution(statsData.ageDistribution || {});
        }
      } catch (err: any) {
        setError(err.message || 'Error cargando panel');
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, [navigate]);

  // Polling silencioso
  useEffect(() => {
    let mounted = true;
    const interval = setInterval(async () => {
      try {
        const token = localStorage.getItem('vaktorn_token') || localStorage.getItem('token');
        if (!token) return;
        const headers = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } as any;

        const statsRes = await fetch(buildApiUrl('admin/stats'), { method: 'GET', headers });
        if (statsRes.ok) {
          const statsData = await readJsonResponse(statsRes);
          if (!mounted) return;
          if (statsData.survey) {
            setSurveyStats({
              facebook: statsData.survey.facebook || 0,
              instagram: statsData.survey.instagram || 0,
              tiktok: statsData.survey.tiktok || 0,
              propaganda: statsData.survey.propaganda || 0,
            });
          }
          if (statsData.zones) {
            setZoneStats(statsData.zones || {});
          }
            if (statsData.ageDistribution) setAgeDistribution(statsData.ageDistribution || {});

        }

        const params = new URLSearchParams();
        params.set('limit', String(Math.max(10, visibleCount || 10)));
        params.set('offset', '0');
        if (q) params.set('q', q);
        if (onlyAdmin) params.set('onlyAdmin', 'true');

        const usersRes = await fetch(buildApiUrl(`admin/users?${params.toString()}`), { method: 'GET', headers });
        if (usersRes.ok) {
          const data = await readJsonResponse(usersRes);
          if (!mounted) return;
          const newUsers = data.users || data;
          if (Array.isArray(newUsers) && newUsers.length > 0) {
            setUsers(newUsers);
            if (data.total !== undefined) setTotalUsers(data.total);
            setVisibleCount(newUsers.length || 0);
          }
        }
      } catch (e) {
        console.error('Polling admin falló', e);
      }
    }, 10000);
    return () => { mounted = false; clearInterval(interval); };
  }, [visibleCount, q, onlyAdmin]);

  // Refrescar al cambiar filtros de búsqueda
  useEffect(() => {
    setRefreshing(true);
    const timer = setTimeout(() => {
      (async () => {
        try {
          const token = localStorage.getItem('vaktorn_token') || localStorage.getItem('token');
          const headers = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } as any;
          const params = new URLSearchParams();
          params.set('limit', '10'); params.set('offset', '0');
          if (q) params.set('q', q);
          if (onlyAdmin) params.set('onlyAdmin', 'true');

          const res = await fetch(buildApiUrl(`admin/users?${params.toString()}`), { headers });
          if (res.ok) {
            const data = await readJsonResponse(res);
            const newUsers = data.users || data;
            setUsers(newUsers);
            setVisibleCount(newUsers.length || 0);
            if (data.total !== undefined) setTotalUsers(data.total);
            setTimeout(() => setVisibleRowIds(newUsers.map((u: User) => u.id)), 20);
          }
        } catch (e) {
          console.error('Error cargando usuarios con filtros', e);
        } finally {
          setRefreshing(false);
        }
      })();
    }, 200);
    return () => clearTimeout(timer);
  }, [q, onlyAdmin]);

  // Infinite scroll de la tabla de usuarios
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = async () => {
      if (loadingMore) return;
      if (totalUsers !== null && visibleCount >= totalUsers) return;
      const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 200;
      if (nearBottom) {
        setLoadingMore(true);
        try {
          const token = localStorage.getItem('vaktorn_token') || localStorage.getItem('token');
          const headers = { 'Authorization': `Bearer ${token}` } as any;
          const params = new URLSearchParams();
          params.set('limit', '10');
          params.set('offset', String(visibleCount));
          if (q) params.set('q', q);
          if (onlyAdmin) params.set('onlyAdmin', 'true');
          const res = await fetch(buildApiUrl(`admin/users?${params.toString()}`), { headers });
          if (res.ok) {
            const data = await readJsonResponse(res);
            const newUsers = data.users || data;
            setUsers((prev) => {
              const next = [...prev, ...newUsers];
              setTimeout(() => setVisibleRowIds((ids) => [...ids, ...newUsers.map((u: User) => u.id)]), 30);
              return next;
            });
            setVisibleCount((v) => v + (newUsers.length || 0));
            if (data.total !== undefined) setTotalUsers(data.total);
          }
        } catch (e) {
          console.error('Error cargando más usuarios', e);
        } finally {
          setLoadingMore(false);
        }
      }
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [visibleCount, totalUsers, loadingMore]);

  // Modal y Fetch de Propuestas
  useEffect(() => {
    if (showProposalsModal) {
      setProposals([]); setProposalsOffset(0); setProposalsHasMore(true);
      fetchProposals(0, proposalsFilter, proposalsQuery);
    }
  }, [showProposalsModal]);

  useEffect(() => {
    if (!showProposalsModal) return;
    const t = setTimeout(() => {
      setProposals([]); setProposalsOffset(0); setProposalsHasMore(true);
      fetchProposals(0, proposalsFilter, proposalsQuery);
    }, 300);
    return () => clearTimeout(t);
  }, [proposalsQuery, proposalsFilter]);

  useEffect(() => {
    const el = proposalsContainerRef.current;
    if (!el) return;
    let loading = false;
    const onScroll = () => {
      if (loading || !proposalsHasMore) return;
      const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 120;
      if (nearBottom && !proposalsLoading) {
        loading = true;
        fetchProposals(proposalsOffset).finally(() => { loading = false; });
      }
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [proposalsOffset, proposalsHasMore, proposalsLoading]);

  // ==========================================
  // HANDLERS API
  // ==========================================

  const handleLogout = () => {
    localStorage.removeItem("vaktorn_token");
    localStorage.removeItem("vaktorn_user");
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    navigate("/");
  };

  const deleteUser = async (id: string) => {
    try {
      const token = localStorage.getItem('vaktorn_token') || localStorage.getItem('token');
      const res = await fetch(buildApiUrl(`admin/users/${id}`), {
        method: 'DELETE', headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error('Error al eliminar usuario');
      setUsers((prev) => prev.filter((u) => u.id !== id));
      setTotalUsers((t) => (t !== null ? t - 1 : t));
    } catch (e) {
      console.error('Eliminar usuario falló', e);
    } finally {
      setShowDeleteModal(false); setDeletingUserId(null);
    }
  };

  const saveUserEdit = async (userId: string) => {
    if (!editForm) return;
    try {
      const token = localStorage.getItem('vaktorn_token') || localStorage.getItem('token');
      const res = await fetch(buildApiUrl(`admin/users/${userId}`), {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm)
      });
      if (!res.ok) throw new Error('Error actualizando usuario');
      const updated = await readJsonResponse(res);
      setUsers((prev) => prev.map((u) => u.id === userId ? { ...u, ...updated } : u));
      setEditingUserId(null); setEditForm(null);
    } catch (e) {
      console.error('Guardar usuario falló', e);
    }
  };

  const fetchProposals = async (offsetParam?: number, statusParam?: string, qParam?: string) => {
    try {
      setProposalsLoading(true);
      const token = localStorage.getItem('vaktorn_token') || localStorage.getItem('token');
      const headers = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' } as any;
      const limit = 10;
      const offset = typeof offsetParam === 'number' ? offsetParam : proposalsOffset;
      const status = statusParam ?? proposalsFilter;
      const qstring = qParam ?? proposalsQuery;
      const qs = new URLSearchParams();
      qs.set('timeframe', 'all'); qs.set('limit', String(limit)); qs.set('offset', String(offset));
      if (status) qs.set('status', status);
      if (qstring) qs.set('q', qstring);

      const res = await fetch(buildApiUrl(`proposals?${qs.toString()}`), { headers });
      if (!res.ok) throw new Error('Error cargando propuestas');
      const data = await readJsonResponse(res);
      const items: Proposal[] = Array.isArray(data) ? data : (data.proposals || []);
      
      if (!Array.isArray(data) && data.counts) {
        setProposalsCounts({ unread: data.counts.unread || 0, reviewed: data.counts.reviewed || 0, total: data.total || (data.proposals || []).length });
      }
      
      if (offset === 0) setProposals(items);
      else setProposals((prev) => [...prev, ...items]);
      
      setProposalsOffset((prev) => (offset === 0 ? items.length : prev + items.length));
      if (items.length < limit) setProposalsHasMore(false);
    } catch (e) {
      console.error('Error fetching proposals', e);
      if (offsetParam === 0) setProposals([]);
      setProposalsHasMore(false);
    } finally {
      setProposalsLoading(false);
    }
  };

  const toggleProposalStatus = async (id: string, current: Proposal['status']) => {
    try {
      setUpdatingProposalId(id);
      const token = localStorage.getItem('vaktorn_token') || localStorage.getItem('token');
      const nextStatus = current === 'unread' ? 'read' : 'unread';
      const res = await fetch(buildApiUrl(`proposals/${id}/status`), {
        method: 'PATCH',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus })
      });
      if (!res.ok) throw new Error('Error actualizando estado');
      setProposals((prev) => prev.map((p) => p.id === id ? { ...p, status: nextStatus } : p));
    } catch (e) {
      console.error('toggleProposalStatus failed', e);
    } finally {
      setUpdatingProposalId(null);
    }
  };

  // --- NUEVA VERSIÓN DE deleteProposal (sin argumentos, usa proposalToDelete) ---
  const deleteProposal = async () => {
    if (!proposalToDelete) return;
    setIsDeletingProposal(true);
    try {
      const token = localStorage.getItem('vaktorn_token') || localStorage.getItem('token');
      
      // Capturamos el estado antes de borrar para ajustar contadores
      const existing = proposals.find((p) => p.id === proposalToDelete);

      const res = await fetch(buildApiUrl(`proposals/${proposalToDelete}`), {
        method: 'DELETE', 
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' }
      });
      
      // Si la BD dice OK o 404 (ya estaba borrado), lo quitamos de la vista.
      if (!res.ok && res.status !== 404) {
        throw new Error('Error en el servidor al intentar eliminar');
      }

      // Actualizamos la UI inmediatamente
      setProposals((prev) => prev.filter((p) => p.id !== proposalToDelete));
      
      if (existing) {
        setProposalsCounts((prev) => ({
          ...prev,
          total: Math.max(0, prev.total - 1),
          unread: existing.status === 'unread' ? Math.max(0, prev.unread - 1) : prev.unread,
          reviewed: existing.status === 'read' ? Math.max(0, prev.reviewed - 1) : prev.reviewed
        }));
      }

      if (expandedProposalId === proposalToDelete) setExpandedProposalId(null);
      
    } catch (e) {
      console.error('deleteProposal failed', e);
      alert('Hubo un problema de conexión al eliminar la propuesta.');
    } finally {
      setIsDeletingProposal(false);
      setProposalToDelete(null); // Cierra el modal de confirmación
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, target: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      try {
        const token = localStorage.getItem('vaktorn_token') || localStorage.getItem('token');
        const res = await fetch(buildApiUrl('admin/uploads'), {
          method: 'POST', 
          headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' }, 
          body: JSON.stringify({ target, filename: file.name, data: dataUrl }) 
        });
        if (!res.ok) throw new Error('Fallo al subir');
        const data = await readJsonResponse(res);
        alert('Imagen subida: ' + (data.url || 'ok'));
      } catch (err) {
        console.error('Subida falló', err);
        alert('Error al subir la imagen');
      }
    };
    reader.readAsDataURL(file);
  };

  return {
    navigate, loading, error,
    // Usuarios & Tabla
    users, containerRef, visibleCount, loadingMore, totalUsers, visibleRowIds,
    q, setQ, onlyAdmin, setOnlyAdmin, refreshing,
    editingUserId, setEditingUserId, editForm, setEditForm, saveUserEdit,
    // Eliminación
    deletingUserId, setDeletingUserId, showDeleteModal, setShowDeleteModal, deleteUser,
    // Modales y Logout
    showLogoutOpen, setShowLogoutOpen, handleLogout,
    // Encuesta
    surveyStats, totalVotes, getPercentage,
    // Zonas Toluca
    zoneStats,
    // Edad
    ageDistribution,
    // Propuestas
    showProposalsModal, setShowProposalsModal, proposals, proposalsLoading, proposalsOffset,
    proposalsHasMore, proposalsContainerRef, proposalsFilter, setProposalsFilter,
    proposalsQuery, setProposalsQuery, proposalsCounts,
    expandedProposalId, setExpandedProposalId, updatingProposalId, toggleProposalStatus, fetchProposals,
    // --- NUEVAS EXPORTACIONES PARA EL BORRADO DE PROPUESTAS ---
    proposalToDelete, setProposalToDelete, isDeletingProposal, deleteProposal,
    // Imágenes
    handleImageUpload
    ,
    // Galería
    showGalleryModal, setShowGalleryModal
  };
}