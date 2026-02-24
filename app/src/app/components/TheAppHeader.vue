<template>
    <header class="app-header">
        <span class="app-title">My App</span>
        <nav class="app-nav">
            <router-link to="/" class="nav-link">Dashboard</router-link>
            <router-link to="/info-panel" class="nav-link">Info Panel</router-link>
        </nav>
    </header>
</template>

<style scoped>
.app-header {
    display: flex;
    align-items: center;
    gap: 2rem;
    padding: 0.75rem 1.5rem;
    background-color: #1e293b;
    color: #f1f5f9;
}

.app-title {
    font-weight: 700;
    font-size: 1.125rem;
}

.app-nav {
    display: flex;
    gap: 1rem;
}

.nav-link {
    color: #cbd5e1;
    text-decoration: none;
    padding: 0.375rem 0.75rem;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    transition: background-color 0.15s, color 0.15s;
}

.nav-link:hover {
    background-color: #334155;
    color: #f1f5f9;
}

.nav-link.router-link-exact-active {
    background-color: #3b82f6;
    color: #ffffff;
}
</style>
