import React from 'react';

// Mock Server Fetch
async function fetchConsumerDisputes() {
    return [
        { id: "1", bureau: "EQUIFAX", status: "DELIVERED", tradeline: "Capital One Auto", dateMailed: "2026-02-15", expectedResolution: "2026-03-17" },
        { id: "2", bureau: "EXPERIAN", status: "MAILED", tradeline: "Portfolio Recovery", dateMailed: "2026-02-28", expectedResolution: "2026-03-30" },
        { id: "3", bureau: "TRANSUNION", status: "PENDING_WEBHOOK", tradeline: "Synchrony Financial", dateMailed: "N/A", expectedResolution: "N/A" }
    ];
}

export default async function ConsumerDashboard() {
    const disputes = await fetchConsumerDisputes();

    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans p-8">
            <div className="max-w-6xl mx-auto space-y-8">

                <header className="flex justify-between items-center border-b border-neutral-800 pb-6">
                    <div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-white mb-1">Investigation Dashboard</h1>
                        <p className="text-neutral-400 text-sm">Real-time asynchronous tracking for your outstanding FCRA disputes.</p>
                    </div>
                    <div className="flex space-x-4">
                        <div className="px-4 py-2 bg-neutral-800 rounded-lg shadow-inner">
                            <span className="text-xs text-neutral-500 uppercase tracking-wider block">Active Disputes</span>
                            <span className="text-xl font-bold text-emerald-400">{disputes.length}</span>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {disputes.map((d, i) => (
                        <div key={i} className="bg-neutral-900 border border-neutral-800 rounded-xl p-6 hover:shadow-2xl hover:border-emerald-500/30 transition-all duration-300 relative overflow-hidden group">

                            {/* Status Indicator Bar */}
                            <div className={`absolute top-0 left-0 w-1 h-full ${d.status === 'DELIVERED' ? 'bg-emerald-500' : d.status === 'MAILED' ? 'bg-amber-500' : 'bg-neutral-600'}`} />

                            <div className="pl-4">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="font-semibold text-lg text-white">{d.tradeline}</h3>
                                    <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full border ${d.status === 'DELIVERED' ? 'bg-emerald-950/50 text-emerald-400 border-emerald-900' : 'bg-amber-950/50 text-amber-400 border-amber-900'}`}>
                                        {d.status}
                                    </span>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-neutral-500">Bureau</span>
                                        <span className="font-medium text-neutral-300">{d.bureau}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-neutral-500">USPS Status</span>
                                        <span className="font-medium text-neutral-300">{d.status === 'DELIVERED' ? 'Signed & Delivered' : 'In Transit'}</span>
                                    </div>
                                    <div className="pt-4 mt-4 border-t border-neutral-800 flex items-center justify-between text-sm">
                                        <span className="text-neutral-500">Resolution Expected By</span>
                                        <span className="font-mono text-emerald-400 font-medium">{d.expectedResolution}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 bg-neutral-900 border border-neutral-800 rounded-xl p-8 pt-6">
                    <h3 className="text-sm font-semibold text-white mb-2 tracking-wide uppercase">Compliance Notice - CROA & FCRA</h3>
                    <p className="text-xs text-neutral-500 leading-relaxed">
                        In accordance with the Credit Repair Organizations Act (CROA), you are not billed until the respective services have been "fully performed" (physically mailed and formally received by the Credit Bureau).
                        Under the Fair Credit Reporting Act (15 U.S.C. 1681i), the credit bureau has exactly 30 days from the "Delivered" timestamp to conclude this factual investigation.
                    </p>
                </div>
            </div>
        </div>
    );
}
