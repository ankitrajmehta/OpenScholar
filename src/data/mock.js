// ========================================
// OpenScholar — Mock Data → Async API Client
// All exports are now async functions fetching from the live backend.
// Import names have changed: use getNGOs() instead of ngos, etc.
// ========================================

import { api } from './api.js';

// ---- Helpers ----

export function relativeTime(isoString) {
    const diff = Date.now() - new Date(isoString).getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    if (days > 0)    return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0)   return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'just now';
}

// ---- Public endpoints (no auth) ----

export async function getPlatformStats() {
    return await api.get('/api/public/stats', 'public');
}

export async function getRecentActivity() {
    return await api.get('/api/public/activity', 'public');
}

export async function getNGOs() {
    return await api.get('/api/public/ngos', 'public');
}

export async function getPrograms() {
    return await api.get('/api/public/programs', 'public');
}

// ---- Admin endpoints ----

export async function getAdminDashboard() {
    return await api.get('/api/admin/dashboard', 'admin');
}

export async function getAdminNGOs() {
    return await api.get('/api/admin/ngos', 'admin');
}

export async function getBlacklist() {
    return await api.get('/api/admin/blacklist', 'admin');
}

// ---- NGO endpoints ----

export async function getNGODashboard() {
    return await api.get('/api/ngo/dashboard', 'ngo');
}

export async function getNGOPrograms() {
    return await api.get('/api/ngo/programs', 'ngo');
}

export async function getNGOStudents() {
    return await api.get('/api/ngo/students', 'ngo');
}

export async function getNGOInvoices() {
    return await api.get('/api/ngo/invoices', 'ngo');
}

export async function getNGOAllocations() {
    return await api.get('/api/ngo/allocations', 'ngo');
}

// ---- Donor endpoints ----

export async function getDonations() {
    return await api.get('/api/donor/donations', 'donor');
}

// ---- School endpoints ----

export async function getSchoolInvoices() {
    return await api.get('/api/school/invoices', 'school');
}

// ---- Student endpoints (use public programs) ----

export async function getStudents() {
    // Students visible via NGO context — public programs for apply page
    return await api.get('/api/public/programs', 'public');
}
