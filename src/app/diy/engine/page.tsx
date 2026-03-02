import React from "react";

// Mock data simulating a consumer's credit report after the Headless Engine analyzed it
const mockAnalysisResults = [
    {
        id: "TR-001",
        creditor: "Capital One Auto",
        bureau: "EQUIFAX",
        status: "Negative - Late (30-day)",
        balance: "$14,240",
        engineRecommendation: "Template: 1. Goodwill Letter / FCBA",
        automatedAction: "Send Certified Mail (USPS) demanding 30-day late removal based on FCBA guidelines.",
        confidenceScore: 88,
        selected: true
    },
    {
        id: "TR-002",
        creditor: "Midland Credit Mgmt",
        bureau: "EXPERIAN",
        status: "Collection - In Collections",
        balance: "$840",
        engineRecommendation: "Template: 1. Debt Validation Request (FDCPA)",
        automatedAction: "Send FDCPA verification demand to Collector. Halt reporting until signed contract is provided.",
        confidenceScore: 95,
        selected: true
    },
    {
        id: "TR-003",
        creditor: "Synchrony Bank / Amazon",
        bureau: "TRANSUNION",
        status: "Charged Off",
        balance: "$2,100",
        engineRecommendation: "Template: 1.2 Round 1 Metro 2 Compliance",
        automatedAction: "Send Round 1 Metro 2 dispute to TransUnion demanding strict physical documentation of the charge-off.",
        confidenceScore: 92,
        selected: true
    }
];

export default function DIYEngineWorkspace() {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-rose-500/30">

            {/* Consumer Navigation */}
            <header className="border-b border-white/5 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-rose-500 to-orange-600 flex items-center justify-center shadow-lg shadow-rose-500/20">
                            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                        </div>
                        <span className="font-semibold text-white tracking-tight">Metric DIY Engine</span>
                    </div>
                    <nav className="flex items-center gap-6 text-sm font-medium">
                        <a href="#" className="text-white">Analysis</a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors">My Report</a>
                        <a href="#" className="text-slate-400 hover:text-white transition-colors">Active Disputes</a>
                        <div className="h-8 w-8 rounded-full bg-slate-800 border border-white/10 ml-4 overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User avatar" />
                        </div>
                    </nav>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-6 py-8">

                {/* Page Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
                            Algorithms Complete
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                                Data Secured
                            </span>
                        </h1>
                        <p className="text-slate-400 mt-1">We finished scanning your Tri-Merge credit report. Here is the dispute strategy.</p>
                    </div>
                </div>

                {/* Wizard Progress */}
                <div className="mb-8">
                    <div className="flex items-center justify-between relative">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-slate-800 -z-10"></div>
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-0.5 bg-rose-500 -z-10"></div>

                        <StepItem number={1} title="Import Report" status="complete" />
                        <StepItem number={2} title="Engine Analysis" status="current" />
                        <StepItem number={3} title="Launch Mail" status="upcoming" />
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: Negative Items */}
                    <div className="lg:col-span-2 space-y-4">
                        <h2 className="text-lg font-semibold text-white mb-2">Identified Negative Tradelines</h2>

                        {mockAnalysisResults.map((item) => (
                            <div key={item.id} className="bg-slate-900/50 border border-white/5 rounded-2xl p-5 backdrop-blur-sm hover:border-white/10 transition-colors">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-lg font-bold text-white mb-1">{item.creditor}</h3>
                                        <div className="flex items-center gap-3 text-xs font-medium">
                                            <span className="text-slate-400 border border-slate-700 px-2 py-0.5 rounded">{item.bureau}</span>
                                            <span className="text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded">{item.status}</span>
                                            <span className="text-slate-500">Bal: {item.balance}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        {/* Custom Checkbox */}
                                        <div className="w-6 h-6 rounded border border-rose-500 bg-rose-500/20 flex items-center justify-center text-rose-400">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-slate-950/50 rounded-xl p-4 border border-white/5">
                                    <div className="flex items-center gap-2 mb-2">
                                        <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                        <span className="text-sm font-bold text-emerald-400 tracking-wide uppercase">AI Strategy Strategy: {item.engineRecommendation}</span>
                                    </div>
                                    <p className="text-slate-300 text-sm leading-relaxed">
                                        {item.automatedAction}
                                    </p>
                                    <div className="mt-3 flex items-center justify-between">
                                        <span className="text-xs text-slate-500 font-mono">Algorithm Confidence: {item.confidenceScore}%</span>
                                        <button className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors font-medium">View Legal Draft &rarr;</button>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>

                    {/* Right Column: Checkout / Action Panel */}
                    <div className="lg:col-span-1">
                        <div className="bg-slate-900 border border-white/5 rounded-2xl p-6 sticky top-24 shadow-2xl shadow-rose-900/10">
                            <h2 className="text-lg font-bold text-white mb-6">Execution Summary</h2>

                            <div className="space-y-4 mb-6 text-sm text-slate-300">
                                <div className="flex justify-between">
                                    <span>Negative Items Found</span>
                                    <span className="text-white font-medium">3 Items</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Dispute Tactics Applied</span>
                                    <span className="text-white font-medium">Metro 2, FCBA, FDCPA</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>USPS Certified Mail</span>
                                    <span className="text-white font-medium">3 Letters</span>
                                </div>
                                <div className="pt-4 border-t border-white/10 flex justify-between items-center">
                                    <span className="font-semibold text-white text-base">Fulfillment Total</span>
                                    <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-400">$20.85</span>
                                </div>
                                <p className="text-xs text-slate-500 text-right">($6.95 per Certified Letter)</p>
                            </div>

                            <button className="w-full py-3.5 px-4 bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_-5px_rgba(244,63,94,0.4)] flex items-center justify-center gap-2 group">
                                Launch Automated Disputes
                                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </button>

                            <p className="text-xs text-slate-400 text-center mt-4">
                                By launching, you authorize the Headless Engine to dispatch physical mail on your behalf via our PostGrid integration.
                            </p>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}

function StepItem({ number, title, status }: { number: number, title: string, status: "complete" | "current" | "upcoming" }) {
    let circleClass = "";
    let textClass = "";

    if (status === "complete") {
        circleClass = "bg-rose-500 text-white shadow-lg shadow-rose-500/20";
        textClass = "text-rose-400";
    } else if (status === "current") {
        circleClass = "bg-slate-900 border-2 border-rose-500 text-rose-500";
        textClass = "text-white font-semibold";
    } else {
        circleClass = "bg-slate-800 text-slate-500 border border-white/5";
        textClass = "text-slate-500";
    }

    return (
        <div className="flex flex-col items-center gap-2 bg-slate-950 px-2 z-10">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${circleClass}`}>
                {status === "complete" ? (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                ) : number}
            </div>
            <span className={`text-xs ${textClass}`}>{title}</span>
        </div>
    )
}
