import React from "react";

// Mock Data for the CRM
const mockClients = [
    { id: "C-1001", name: "Alice Johnson", status: "ONBOARDING", disputesActive: 0, portalJoined: "2026-03-01", nextAction: "Awaiting E-Sign" },
    { id: "C-1002", name: "Marcus Smith", status: "ACTIVE_DISPUTES", disputesActive: 4, portalJoined: "2026-02-15", nextAction: "Round 2 on 03/22" },
    { id: "C-1003", name: "Sarah Connor", status: "ACTIVE_DISPUTES", disputesActive: 12, portalJoined: "2026-01-10", nextAction: "FTC Escalation" },
    { id: "C-1004", name: "James Williams", status: "NEEDS_ATTENTION", disputesActive: 2, portalJoined: "2026-02-28", nextAction: "ID Verification Failed" }
];

const mockStats = {
    totalClients: 142,
    disputesInFlight: 843,
    lettersMailedThisMonth: 1204,
    automationRate: "99.2%"
};

export default function OperatorDashboard() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">

            {/* Top Navigation */}
            <header className="border-b border-white/5 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <span className="font-semibold text-white tracking-tight">Metric Credit Admin</span>
                    </div>
                    <nav className="flex items-center gap-6 text-sm font-medium">
                        <a href="#" className="text-white">Dashboard</a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors">Clients</a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors">Disputes</a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors">Settings</a>
                        <div className="h-8 w-8 rounded-full bg-slate-800 border border-white/10 ml-4"></div>
                    </nav>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-8">

                {/* Page Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">Agency Overview</h1>
                        <p className="text-slate-400 mt-1">Manage your automated credit repair pipeline.</p>
                    </div>
                    <button className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-indigo-500/20 flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Import Client
                    </button>
                </div>

                {/* Analytics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    <StatCard title="Active Clients" value={mockStats.totalClients.toString()} trend="+12 this week" />
                    <StatCard title="Disputes In-Flight" value={mockStats.disputesInFlight.toString()} trend="across 3 bureaus" />
                    <StatCard title="Letters Mailed (USPS)" value={mockStats.lettersMailedThisMonth.toString()} trend="$842.80 spent" />
                    <StatCard title="Automation Rate" value={mockStats.automationRate} trend="Headless Engine Online" highlight />
                </div>

                {/* Client CRM Table */}
                <div className="bg-slate-900/50 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm">
                    <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-white">Recent Clients</h2>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search clients..."
                                className="bg-slate-950 border border-white/10 rounded-lg px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all w-64"
                            />
                            <svg className="w-4 h-4 text-slate-500 absolute right-3 top-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="text-xs uppercase bg-slate-950/50 text-slate-400 font-semibold tracking-wider">
                                <tr>
                                    <th className="px-6 py-4">Client</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4">Active Disputes</th>
                                    <th className="px-6 py-4">Next Action</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {mockClients.map((client) => (
                                    <tr key={client.id} className="hover:bg-white/[0.02] transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-white group-hover:text-indigo-400 transition-colors">{client.name}</div>
                                            <div className="text-slate-500 text-xs mt-0.5">{client.id}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <StatusBadge status={client.status} />
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-indigo-500 rounded-full"
                                                        style={{ width: `${Math.min(100, (client.disputesActive / 15) * 100)}%` }}
                                                    />
                                                </div>
                                                <span className="text-slate-400 tabular-nums">{client.disputesActive}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-300">
                                            {client.nextAction}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-slate-400 hover:text-white transition-colors">
                                                View Profile
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}

// Helper Components
function StatCard({ title, value, trend, highlight = false }: { title: string, value: string, trend: string, highlight?: boolean }) {
    return (
        <div className={`p-6 rounded-2xl border transition-all ${highlight ? 'bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_30px_-5px_var(--tw-shadow-color)] shadow-indigo-500/20' : 'bg-slate-900/50 border-white/5 hover:border-white/10'}`}>
            <h3 className="text-sm font-medium text-slate-400 mb-1">{title}</h3>
            <div className={`text-3xl font-bold tracking-tight mb-1 ${highlight ? 'text-indigo-400' : 'text-white'}`}>{value}</div>
            <div className={`text-xs ${highlight ? 'text-indigo-300' : 'text-slate-500'}`}>{trend}</div>
        </div>
    );
}

function StatusBadge({ status }: { status: string }) {
    let colorClass = "";
    let label = "";

    switch (status) {
        case "ONBOARDING":
            colorClass = "bg-amber-500/10 text-amber-400 border-amber-500/20";
            label = "Onboarding";
            break;
        case "ACTIVE_DISPUTES":
            colorClass = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
            label = "Active Disputes";
            break;
        case "NEEDS_ATTENTION":
            colorClass = "bg-rose-500/10 text-rose-400 border-rose-500/20";
            label = "Needs Attention";
            break;
        default:
            colorClass = "bg-slate-500/10 text-slate-400 border-slate-500/20";
            label = status;
    }

    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClass}`}>
            {label}
        </span>
    );
}
