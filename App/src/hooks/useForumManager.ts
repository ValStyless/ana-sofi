// src/hooks/useForumManager.ts
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { buildApiUrl } from "../config/api";
import { ForumThread } from "../types/forum";

const LIST_POLL_INTERVAL = 10000;
const THREAD_POLL_INTERVAL = 3000;
const SCROLL_THRESHOLD = 300;

export type ProfileForm = { username: string; email: string; zone?: string | null; age?: number | null };

export function useForumManager() {
  const navigate = useNavigate();
  
  // --- USUARIO ACTUAL ---
  let currentUser = null as any;
  try {
    const raw = localStorage.getItem("vaktorn_user");
    currentUser = raw ? JSON.parse(raw) : null;
  } catch (e) {
    currentUser = null;
  }
  const token = localStorage.getItem("vaktorn_token") || localStorage.getItem("token");
  const isAdmin = currentUser?.role === "admin";

  // --- ESTADOS DE VISTA Y DATOS ---
  const [view, setView] = useState<"list" | "thread" | "create">("list");
  const [threads, setThreads] = useState<ForumThread[]>([]);
  const [offset, setOffset] = useState(0);
  const [limit] = useState(10);
  const [loadingMore, setLoadingMore] = useState(false);
  const [totalThreads, setTotalThreads] = useState<number | null>(null);
  const [activeThread, setActiveThread] = useState<ForumThread | null>(null);

  // --- INTERACCIÓN Y FILTROS ---
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "mine" | "admin">("all");
  const [showRules, setShowRules] = useState(false);
  
  // Modales
  const [showLogoutConfirm, setShowLogoutOpen] = useState(false);
  const [postToDelete, setPostToDelete] = useState<string | null>(null);
  const [threadToDelete, setThreadToDelete] = useState<string | null>(null); 
  
  // Edición Hilo
  const [editingThread, setEditingThread] = useState(false);
  const [editThreadTitle, setEditThreadTitle] = useState("");
  const [editThreadContent, setEditThreadContent] = useState("");
  const [editThreadImages, setEditThreadImages] = useState<string[]>([]);
  
  // Edición Post
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");
  const [editImages, setEditImages] = useState<string[]>([]); 

  // Formularios Creación
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [threadImages, setThreadImages] = useState<string[]>([]);
  const [postImages, setPostImages] = useState<string[]>([]);

  // --- PERFIL DE USUARIO ---
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileForm, setProfileForm] = useState<ProfileForm>({ username: currentUser?.username || '', email: currentUser?.email || '', zone: currentUser?.zone ?? '', age: currentUser?.age ?? null });
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [showDeleteAccountConfirm, setShowDeleteAccountConfirm] = useState(false);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);
  // Notificaciones simples (toast)
  const [notification, setNotification] = useState<string | null>(null);
  const [notificationType, setNotificationType] = useState<'success' | 'error' | 'info' | null>(null);
  let notificationTimeout: any = null;

  const showNotification = (msg: string, type: 'success' | 'error' | 'info' = 'success', timeout = 3000) => {
    setNotification(msg);
    setNotificationType(type);
    if (notificationTimeout) clearTimeout(notificationTimeout);
    notificationTimeout = setTimeout(() => { setNotification(null); setNotificationType(null); }, timeout);
  };
  
  // Estados de carga
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  // Referencias UI
  const postsEndRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const replyInputRef = useRef<HTMLInputElement | null>(null);
  const threadContainerRef = useRef<HTMLDivElement | null>(null);
  const prevPostsCountRef = useRef<number>(0);
  const [headerHeight, setHeaderHeight] = useState(0);

  // Helper para eliminar duplicados por id
  const uniqueById = <T extends { id: string }>(items: T[]) => {
    const seen = new Set<string>();
    return items.filter(i => {
      if (seen.has(i.id)) return false;
      seen.add(i.id);
      return true;
    });
  };

  // ==========================================
  // EFECTOS PRINCIPALES
  // ==========================================
  
  // Redirección si no hay usuario
  useEffect(() => {
    if (!currentUser) {
      navigate("/");
      return;
    }
    setOffset(0);
    fetchThreads(0);
  }, [navigate]);

  // Medir Header
  useEffect(() => {
    const measure = () => setHeaderHeight(document.querySelector('header')?.clientHeight || 0);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Polling Lista
  useEffect(() => {
    if (view !== 'list') return;
    let mounted = true;
    const interval = setInterval(async () => {
      try {
        const params = new URLSearchParams();
        params.set('limit', String(limit));
        params.set('offset', '0');
        if (searchQuery) params.set('q', searchQuery);
        if (activeTab && activeTab !== 'all') params.set('tab', activeTab);
        
        const res = await fetch(buildApiUrl(`forum/threads?${params.toString()}`));
        if (!res.ok) return;
        const data = await res.json();
        const latest: ForumThread[] = data.threads || data;
        
        if (!mounted) return;
        if (latest && latest.length > 0) {
          const existingIds = new Set(threads.map(t => t.id));
          const newOnes = latest.filter(t => !existingIds.has(t.id));
          if (newOnes.length > 0) {
            setThreads(prev => uniqueById([...newOnes, ...prev]));
            if (data.total !== undefined) setTotalThreads(data.total);
          }
        }
      } catch (e) {
        console.error('Polling hilos falló', e);
      }
    }, LIST_POLL_INTERVAL);
    return () => { mounted = false; clearInterval(interval); };
  }, [view, threads, limit, searchQuery, activeTab]);

  // Polling Hilo Activo
  useEffect(() => {
    if (view !== 'thread' || !activeThread) return;
    let mounted = true;
    const interval = setInterval(async () => {
      try {
        const res = await fetch(buildApiUrl(`forum/threads/${activeThread.id}`));
        if (!res.ok) return;
        const data = await res.json();
        if (!mounted) return;
        setActiveThread(prev => prev ? { ...prev, posts: data.posts || prev.posts, replyCount: data.replyCount ?? prev.replyCount } : prev);
        setThreads(prev => prev.map(t => t.id === data.id ? { ...t, replyCount: data.replyCount ?? t.replyCount } : t));
      } catch (e) {
        console.error('Polling hilo activo falló', e);
      }
    }, THREAD_POLL_INTERVAL);
    return () => { mounted = false; clearInterval(interval); };
  }, [view, activeThread]);

  // Auto-Scroll en Hilo
  useEffect(() => {
    if (view !== "thread") return;

    const currentCount = activeThread?.posts?.length || 0;

    // Sólo scrollear/focar automáticamente en la PRIMERA carga del hilo
    // (evita desplazamientos y robo de foco durante polling o ediciones)
    const isFirstLoad = prevPostsCountRef.current === 0 && currentCount > 0;
    if (isFirstLoad) {
      postsEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => replyInputRef.current?.focus(), 300);
    }

    // actualizamos el contador para futuras comparaciones
    prevPostsCountRef.current = currentCount;
  }, [activeThread?.posts, view]);

  // Infinite Scroll Lista
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const onScroll = () => {
      if (loadingMore) return;
      if (totalThreads !== null && threads.length >= totalThreads) return; 
      const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - SCROLL_THRESHOLD;
      if (nearBottom) {
        setLoadingMore(true);
        const nextOffset = offset + limit;
        setOffset(nextOffset);
        fetchThreads(nextOffset, true);
      }
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [threads, offset, loadingMore, totalThreads, limit]);

  // ==========================================
  // FETCH Y API
  // ==========================================
  const fetchThreads = async (offsetParam = 0, append = false) => {
    if (!append) setLoading(true);
    try {
      const params = new URLSearchParams();
      params.set('limit', String(limit));
      params.set('offset', String(offsetParam));
      if (searchQuery) params.set('q', searchQuery);
      if (activeTab && activeTab !== 'all') params.set('tab', activeTab);

      const res = await fetch(buildApiUrl(`forum/threads?${params.toString()}`));
      if (res.ok) {
        const data = await res.json();
        const newThreads: ForumThread[] = data.threads || data;
        const total = data.total ?? null;
        if (append) {
          setThreads(prev => uniqueById([...prev, ...newThreads]));
        } else {
          setThreads(newThreads);
        }
        setTotalThreads(total);
      }
    } catch (error) {
      console.error('Error al cargar hilos:', error);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const fetchThreadById = async (id: string) => {
    setLoading(true);
    try {
      const res = await fetch(buildApiUrl(`forum/threads/${id}`));
      if (res.ok) {
        const data = await res.json();
        setActiveThread(data);
        setView("thread");
      }
    } catch (error) {
      console.error("Error al cargar el hilo:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateThread = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newTitle.trim()) {
      showNotification("Por favor, ingresa un asunto principal para el debate.", "error");
      return;
    }

    if (!newContent.trim()) {
      showNotification("Por favor, escribe la exposición del motivo o propuesta.", "error");
      return;
    }

    if (!currentUser) return;

    setSending(true);
    try {
      const res = await fetch(buildApiUrl("forum/threads"), {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify({ title: newTitle.trim(), content: newContent.trim(), userId: currentUser.id, images: threadImages }),
      });
      if (res.ok) {
        setNewTitle(""); setNewContent(""); setThreadImages([]);
        setView("list"); fetchThreads();
        showNotification("Debate publicado con éxito", "success");
      }
    } catch (error) {
      console.error("Error al crear hilo:", error);
      showNotification("Inténtalo de nuevo en unos minutos.", "error");
    } finally {
      setSending(false);
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim() && postImages.length === 0) return; 
    if (!activeThread || !currentUser) return;
    setSending(true);
    try {
      const res = await fetch(buildApiUrl(`forum/threads/${activeThread.id}/posts`), {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify({ content: newContent, userId: currentUser.id, images: postImages }),
      });
      if (res.ok) {
        const created = await res.json();
        setActiveThread({ ...activeThread, posts: [...(activeThread.posts || []), created] });
        setThreads(prev => prev.map(t => t.id === activeThread.id ? { ...t, replyCount: created.replyCount ?? (t.replyCount + 1) } : t));
        setNewContent(""); setPostImages([]); 
        setTimeout(() => { postsEndRef.current?.scrollIntoView({ behavior: 'smooth' }); replyInputRef.current?.focus(); }, 150);
      }
    } catch (error) { console.error("Error al responder:", error); } 
    finally { setSending(false); }
  };

  const saveThreadEdit = async () => {
    if (!activeThread) return;
    if (!editThreadTitle.trim() || !editThreadContent.trim()) { alert('El título y el contenido no pueden estar vacíos.'); return; }
    if (!token) { alert('Debes iniciar sesión para editar.'); return; }
    setSending(true);
    try {
      const res = await fetch(buildApiUrl(`forum/threads/${activeThread.id}`), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify({ title: editThreadTitle, content: editThreadContent, images: editThreadImages })
      });
      if (!res.ok) throw new Error('Error al actualizar');
      const updated = await res.json();
      setActiveThread(prev => prev ? { ...prev, title: updated.title, content: updated.content, images: updated.images } : prev);
      setThreads(prev => prev.map(t => t.id === updated.id ? { ...t, title: updated.title, content: updated.content, images: updated.images } : t));
      cancelThreadEdit();
    } catch (error: any) { alert(error.message); } 
    finally { setSending(false); }
  };

  const handleUpdatePost = async (postId: string) => {
    if (!editContent.trim() && editImages.length === 0) return;
    try {
      const res = await fetch(buildApiUrl(`forum/posts/${postId}`), {
        method: "PUT",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify({ content: editContent, images: editImages }),
      });
      if (res.ok && activeThread) {
        setActiveThread({
          ...activeThread,
          posts: (activeThread.posts || []).map(p => p.id === postId ? { ...p, content: editContent, images: editImages } : p)
        });
        setEditingPostId(null); setEditImages([]);
      }
    } catch (error) { console.error("Error al actualizar:", error); }
  };

  const confirmDeleteThread = async () => {
    if (!threadToDelete) return;
    try {
      const res = await fetch(buildApiUrl(`forum/threads/${threadToDelete}`), {
        method: "DELETE", headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        // Actualizamos el estado inmediatamente
        setThreads(prev => prev.filter(t => t.id !== threadToDelete));
        if (activeThread?.id === threadToDelete) { setActiveThread(null); setView("list"); }
        // Re-fetch para asegurar consistencia (conteos, totales)
        fetchThreads(0);
        showNotification('Tema eliminado', 'success');
      }
    } catch (error) { console.error("Error al borrar tema:", error); } 
    finally { setThreadToDelete(null); }
  };

  const confirmDeletePost = async () => {
    if (!postToDelete) return;
    try {
      const res = await fetch(buildApiUrl(`forum/posts/${postToDelete}`), {
        method: "DELETE", headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        if (activeThread) {
          // actualizar hilo activo en memoria
          setActiveThread({ ...activeThread, posts: (activeThread.posts || []).filter(p => p.id !== postToDelete) });
        }
        if (data && data.threadId) {
          setThreads(prev => prev.map(t => t.id === data.threadId ? { ...t, replyCount: data.replyCount ?? Math.max(0, t.replyCount - 1) } : t));
          // Re-fetch del hilo para garantizar consistencia en servidor
          fetchThreadById(data.threadId);
          showNotification('Comentario eliminado', 'success');
        }
      }
    } catch (error) { console.error("Error al borrar post:", error); } 
    finally { setPostToDelete(null); }
  };

  const handleLogoutConfirm = () => {
    localStorage.removeItem("vaktorn_token");
    localStorage.removeItem("vaktorn_user");
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    setShowLogoutOpen(false);
    navigate("/");
  };

  // Funciones para el Perfil
  const openProfileModal = () => {
    setProfileForm({ username: currentUser?.username || '', email: currentUser?.email || '', zone: currentUser?.zone ?? '', age: currentUser?.age ?? null });
    setShowDeleteAccountConfirm(false);
    setShowProfileModal(true);
  };

  const handleUpdateProfile = async () => {
    if (!currentUser) return;
    setIsUpdatingProfile(true);
    try {
      // Construir payload
      const payload: any = {
        username: profileForm.username,
        email: profileForm.email,
        zone: profileForm.zone ?? null,
        age: profileForm.age ?? null
      };

      const res = await fetch(buildApiUrl(`users/${currentUser.id}`), {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (!res.ok) throw new Error('Error al actualizar datos');
      
      const updatedUser = await res.json();
      // Actualizamos el localStorage con los nuevos datos
      localStorage.setItem("vaktorn_user", JSON.stringify(updatedUser));
      
      // Recargamos la página para que los cambios se reflejen en toda la app al instante
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Hubo un problema al actualizar tu información.");
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (!currentUser) return;
    setIsDeletingAccount(true);
    try {
      const res = await fetch(buildApiUrl(`users/${currentUser.id}`), {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!res.ok) throw new Error('Error al eliminar cuenta');
      
      // Si se elimina con éxito, cerramos sesión y lo mandamos al inicio
      handleLogoutConfirm();
    } catch (error) {
      console.error(error);
      alert("Hubo un problema al intentar eliminar tu cuenta.");
    } finally {
      setIsDeletingAccount(false);
    }
  };

  // ==========================================
  // UTILS Y HELPERS
  // ==========================================
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>, currentImages: string[], setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    const files = Array.from(e.target.files || []);
    if (currentImages.length + files.length > 3) { alert("Solo puedes adjuntar un máximo de 3 imágenes."); return; }
    files.forEach(file => {
      if (file.size > 5 * 1024 * 1024) { alert("La imagen es muy pesada. Máximo 5MB por foto."); return; }
      const reader = new FileReader();
      reader.onloadend = () => setter(prev => [...prev, reader.result as string]);
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const removeImage = (indexToRemove: number, setter: React.Dispatch<React.SetStateAction<string[]>>) => {
    setter(prev => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const openThreadEdit = () => {
    if (!activeThread) return;
    setEditingThread(true);
    setEditThreadTitle(activeThread.title);
    setEditThreadContent(activeThread.content);
    setEditThreadImages(activeThread.images || []);
  };

  const cancelThreadEdit = () => {
    setEditingThread(false);
    setEditThreadTitle("");
    setEditThreadContent("");
    setEditThreadImages([]);
  };

  const filteredThreads = threads.filter(thread => {
    const matchesSearch = thread.title.toLowerCase().includes(searchQuery.toLowerCase()) || thread.content.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === "mine") return matchesSearch && thread.user.id === currentUser?.id;
    if (activeTab === "admin") return matchesSearch && thread.user.role === "admin";
    return matchesSearch;
  });

  return {
    currentUser, isAdmin, view, setView, headerHeight,
    // List states
    threads: filteredThreads, loading, loadingMore, listRef,
    searchQuery, setSearchQuery, activeTab, setActiveTab, fetchThreadById,
    // Active Thread states
    activeThread, threadContainerRef, postsEndRef, replyInputRef,
    // Create & Edit forms
    newTitle, setNewTitle, newContent, setNewContent, sending,
    threadImages, setThreadImages, postImages, setPostImages,
    handleImageSelect, removeImage, handleCreateThread, handleCreatePost,
    // Edit Thread
    editingThread, editThreadTitle, setEditThreadTitle, editThreadContent, setEditThreadContent, 
    editThreadImages, setEditThreadImages, openThreadEdit, cancelThreadEdit, saveThreadEdit,
    // Edit Post
    editingPostId, setEditingPostId, editContent, setEditContent, editImages, setEditImages, handleUpdatePost,
    // Modals
    showRules, setShowRules, showLogoutConfirm, setShowLogoutOpen, handleLogoutConfirm,
    threadToDelete, setThreadToDelete, confirmDeleteThread,
    postToDelete, setPostToDelete, confirmDeletePost
    ,
    // Perfil
    showProfileModal, setShowProfileModal, openProfileModal,
    profileForm, setProfileForm, isUpdatingProfile, handleUpdateProfile,
    showDeleteAccountConfirm, setShowDeleteAccountConfirm, isDeletingAccount, handleDeleteAccount
    ,
    // Notificaciones
    notification, notificationType, showNotification
  };
}