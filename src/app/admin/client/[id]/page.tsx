import React from "react";

// Mock Data for a Specific Client
const clientData = {
    id: "C-1002",
    name: "Marcus Smith",
    email: "marcus.smith@example.com",
    phone: "+1 (555) 123-4567",
    status: "ACTIVE_DISPUTES",
    portalJoined: "2026-02-15",
    ssnMasked: "***-**-4921",
    address: "1423 Tech Boulevard, Suite 400, Austin, TX 78701",

    scores: {
        equifax: { current: 580, start: 540, delta: "+40" },
        experian: { current: 592, start: 550, delta: "+42" },
        transunion: { current: 575, start: 545, delta: "+30" },
    },

    activeDisputes: [
        {
            id: "D-8492-EQ",
            creditor: "Capital One Auto",
            bureau: "EQUIFAX",
            round: "Round 2: MOV",
            status: "MAILED",
            uspsTracking: "70200640000183749281",
            expectedResolution: "2026-03-22",
            strategy: "Template: 2.1 MOV Bureau"
        },
        {
            id: "D-8492-EX",
            creditor: "Midland Credit Mgmt",
            bureau: "EXPERIAN",
            round: "Round 4: Sec 623",
            status: "DELIVERED",
            uspsTracking: "70200640000183749282",
            expectedResolution: "2026-03-15",
            strategy: "Template: 4.2 623 Letter Creditor"
        }
    ]
};

export default function ClientDetailView({ params }: { params: { id: string } }) {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">

            {/* Top Navigation */}
            <header className="border-b border-white/5 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <a href="/admin" className="text-slate-400 hover:text-white transition-colors mr-2">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                        </a>
                        <div className="h-8 w-8 rounded-lg bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
                            <svg className="w-4 h-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <span className="font-semibold text-white tracking-tight">{clientData.name}</span>
                        <span className="text-slate-500 text-sm ml-2">{clientData.id}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-md transition-colors border border-white/10">
                            Edit Profile
                        </button>
                        <button className="px-3 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-md transition-colors shadow-lg shadow-indigo-500/20">
                            Force Import Report
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-8">

                {/* Profile Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

                    {/* Info Card */}
                    <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 backdrop-blur-sm lg:col-span-1">
                        <h2 className="text-lg font-semibold text-white mb-4">Consumer Details</h2>
                        <div className="space-y-4">
                            <DetailRow label="Email" value={clientData.email} />
                            <DetailRow label="Phone" value={clientData.phone} />
                            <DetailRow label="SSN" value={clientData.ssnMasked} />
                            <div className="pt-2 border-t border-white/5">
                                <p className="text-xs text-slate-500 mb-1">Mailing Address</p>
                                <p className="text-sm text-slate-300 leading-snug">{clientData.address}</p>
                            </div>
                        </div>
                    </div>

                    {/* Scores Card */}
                    <div className="bg-slate-900/50 border border-white/5 rounded-2xl p-6 backdrop-blur-sm lg:col-span-2">
                        <h2 className="text-lg font-semibold text-white mb-4">Bureau Tri-Merge Overview</h2>
                        <div className="grid grid-cols-3 gap-4 h-full">
                            <ScoreColumn bureau="Equifax" data={clientData.scores.equifax} color="emerald" />
                            <ScoreColumn bureau="Experian" data={clientData.scores.experian} color="blue" />
                            <ScoreColumn bureau="TransUnion" data={clientData.scores.transunion} color="amber" />
                        </div>
                    </div>
                </div>

                {/* Dispute Pipeline */}
                <h2 className="text-xl font-bold text-white mb-4 tracking-tight">Active Dispute Pipeline</h2>
                <div className="border border-white/5 bg-slate-900/50 rounded-2xl overflow-hidden backdrop-blur-sm">
                    <table className="w-full text-left text-sm">
                        <thead className="text-xs uppercase bg-slate-950/50 text-slate-400 font-semibold tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Creditor / Tradeline</th>
                                <th className="px-6 py-4">Bureau</th>
                                <th className="px-6 py-4">Framework Routine</th>
                                <th className="px-6 py-4">USPS Tracking</th>
                                <th className="px-6 py-4">Expected Resolution</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {clientData.activeDisputes.map((dispute) => (
                                <tr key={dispute.id} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="px-6 py-4 font-medium text-white">{dispute.creditor}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium bg-slate-800 text-slate-300`}>
                                            {dispute.bureau}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-indigo-400 font-medium">{dispute.round}</div>
                                        <div className="text-slate-500 text-xs mt-0.5 truncate w-48" title={dispute.strategy}>{dispute.strategy}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className={`w-2 h-2 rounded-full ${dispute.status === 'DELIVERED' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                                            <span className="text-slate-300 font-mono text-xs">{dispute.uspsTracking}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-300">{dispute.expectedResolution}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-slate-400 hover:text-white text-xs font-medium transition-colors border border-white/10 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700">
                                            View Docs
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {clientData.activeDisputes.length === 0 && (
                        <div className="p-8 text-center text-slate-500">No active disputes for this consumer.</div>
                    )}
                </div>
            </main >
        </div >
    );
}

// Helpers
function DetailRow({ label, value }: { label: string, value: string }) {
    return (
        <div className="flex flex-col">
            <span className="text-xs text-slate-500 mb-0.5">{label}</span>
            <span className="text-sm font-medium text-slate-200">{value}</span>
        </div>
    )
}

function ScoreColumn({ bureau, data, color }: { bureau: string, data: any, color: string }) {

    // Simple color mapping
    let textClass = "text-emerald-400";
    let bgClass = "bg-emerald-500/10";
    if (color === "blue") { textClass = "text-blue-400"; bgClass = "bg-blue-500/10"; }
    if (color === "amber") { textClass = "text-amber-400"; bgClass = "bg-amber-500/10"; }

    return (
        <div className="flex flex-col items-center justify-center p-4 border border-white/5 rounded-xl bg-slate-950/30">
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">{bureau}</span>
            <div className="flex items-end gap-2 mb-1">
                <span className="text-4xl font-bold text-white tracking-tighter">{data.current}</span>
            </div>
            <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${textClass} ${bgClass}`}>
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                {data.delta} Points
            </div>
        </div >
    )
}
