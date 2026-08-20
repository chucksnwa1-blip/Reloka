import React, { useState, useEffect } from 'react';
import { 
  Database, 
  Code, 
  ShieldCheck, 
  Terminal, 
  Check, 
  Copy, 
  Play, 
  RefreshCw, 
  Server, 
  Layers 
} from 'lucide-react';

export const SystemBlueprint: React.FC = () => {
  const [schemaData, setSchemaData] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [activeEndpoint, setActiveEndpoint] = useState<string>('eligibility');
  const [apiResponse, setApiResponse] = useState<string>('Click "Execute API Route" to run live microservice call');
  const [runningApi, setRunningApi] = useState(false);

  useEffect(() => {
    fetch('/api/system/schema')
      .then(res => res.json())
      .then(data => setSchemaData(data))
      .catch(err => console.error('Schema fetch error:', err));
  }, []);

  const handleCopySql = () => {
    if (schemaData?.postgresqlSnippet) {
      navigator.clipboard.writeText(schemaData.postgresqlSnippet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleRunEndpointTest = async () => {
    setRunningApi(true);
    try {
      let url = '/api/eligibility/evaluate';
      let payload = {
        nationality: 'NGN',
        age: 29,
        highestEducation: 'MASTERS',
        proofOfFundsUSD: 23500,
        targetCountries: ['CAN', 'DEU']
      };

      if (activeEndpoint === 'documents') {
        url = '/api/documents/analyze';
        payload = {
          documentName: 'Passport Scan Audit',
          category: 'PASSPORT',
          localAmount: 35000000,
          localCurrency: 'NGN',
          targetCountry: 'DEU'
        } as any;
      } else if (activeEndpoint === 'escrow') {
        url = '/api/escrow/action';
        payload = {
          contractId: 'esc_9021',
          milestoneId: 'ms_1',
          action: 'APPROVE_MILESTONE'
        } as any;
      }

      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      setApiResponse(JSON.stringify(data, null, 2));
    } catch (err: any) {
      setApiResponse(JSON.stringify({ error: err.message }, null, 2));
    } finally {
      setRunningApi(false);
    }
  };

  return (
    <div className="space-y-8 py-6">
      {/* Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-extrabold uppercase tracking-wider">
              <Database className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>System Architecture & API Playground</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Reloka Microservice Boilerplate & Data Model
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">
              Decoupled microservice architecture with PostgreSQL relational schemas, Pinecone vector stores, and Express/Vite API routes.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/80 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <p className="font-bold text-slate-900 dark:text-white mb-1">Security Standard</p>
            <p className="text-emerald-700 dark:text-emerald-400 font-mono font-bold">GDPR & SOC2 Type II Isolation</p>
            <p className="text-[11px]">AES-256 Encryption at Rest</p>
          </div>
        </div>
      </div>

      {/* Grid: Database Schema & API Playground */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* PostgreSQL Schema Code Snippet */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Code className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Core PostgreSQL Schema Migrations</span>
            </h3>

            <button
              onClick={handleCopySql}
              className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs text-slate-700 dark:text-slate-300 font-bold flex items-center space-x-1.5 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy SQL'}</span>
            </button>
          </div>

          <pre className="bg-slate-900 dark:bg-slate-950 p-4 rounded-2xl text-xs font-mono text-blue-300 dark:text-blue-400 border border-slate-800 overflow-x-auto h-96 leading-relaxed">
            {schemaData?.postgresqlSnippet || '-- Loading PostgreSQL schema snippet...'}
          </pre>
        </div>

        {/* API Microservice Route Playground */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Terminal className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Live Microservice API Explorer</span>
            </h3>

            <button
              onClick={handleRunEndpointTest}
              disabled={runningApi}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center space-x-1.5 shadow-sm active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              {runningApi ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
              <span>Execute API Route</span>
            </button>
          </div>

          {/* Endpoint Selector Tabs */}
          <div className="flex space-x-2 text-xs">
            {[
              { id: 'eligibility', label: 'POST /api/eligibility/evaluate' },
              { id: 'documents', label: 'POST /api/documents/analyze' },
              { id: 'escrow', label: 'POST /api/escrow/action' }
            ].map(ep => (
              <button
                key={ep.id}
                onClick={() => setActiveEndpoint(ep.id)}
                className={`px-3 py-1.5 rounded-xl font-mono text-[11px] font-bold transition-all cursor-pointer ${
                  activeEndpoint === ep.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {ep.id.toUpperCase()}
              </button>
            ))}
          </div>

          <pre className="bg-slate-900 dark:bg-slate-950 p-4 rounded-2xl text-xs font-mono text-emerald-400 border border-slate-800 overflow-x-auto h-80 leading-relaxed">
            {apiResponse}
          </pre>
        </div>
      </div>
    </div>
  );
};
