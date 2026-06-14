import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plug, Shield, FileText, CreditCard, Megaphone, Globe,
  ChevronRight, CheckCircle, XCircle, RefreshCw
} from 'lucide-react';
import TopBar from '@/components/layout/TopBar';
import { useApp } from '@/context/AppContext';

const settingsTabs = [
  { id: 'integrations', label: 'Integrations', icon: Plug },
  { id: 'roles', label: 'User Roles & Permissions', icon: Shield },
  { id: 'templates', label: 'Message Templates', icon: FileText },
  { id: 'payments', label: 'Payment Rules', icon: CreditCard },
  { id: 'campaign', label: 'Campaign Settings', icon: Megaphone },
  { id: 'portal', label: 'Influencer Portal', icon: Globe },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('integrations');

  return (
    <div className="min-h-screen">
      <TopBar title="Settings" subtitle="الإعدادات" />

      <div className="px-8 py-6 flex gap-6">
        {/* Sidebar Tabs */}
        <div className="w-64 flex-shrink-0">
          <div className="space-y-1">
            {settingsTabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all ${
                    activeTab === tab.id
                      ? 'bg-violet-600/15 text-violet-400 border-l-[3px] border-violet-500'
                      : 'text-zinc-400 hover:bg-[#262626] hover:text-zinc-200 border-l-[3px] border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {activeTab === 'integrations' && <IntegrationsTab />}
          {activeTab === 'roles' && <RolesTab />}
          {activeTab === 'templates' && <TemplatesTab />}
          {activeTab === 'payments' && <PaymentRulesTab />}
          {activeTab === 'campaign' && <CampaignSettingsTab />}
          {activeTab === 'portal' && <PortalSettingsTab />}
        </div>
      </div>
    </div>
  );
}

function IntegrationsTab() {
  const { showToast } = useApp();
  const integrations = [
    { name: 'Airtable', connected: true, lastSync: '2h ago', description: 'Influencer data sync' },
    { name: 'Respond.io', connected: true, lastSync: 'Active', description: 'WhatsApp messaging' },
    { name: 'Stripe', connected: false, lastSync: '-', description: 'Payment processing' },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-white mb-4">Integrations</h2>
      {integrations.map((int, i) => (
        <motion.div
          key={int.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-5 bg-[#1A1A1A] border border-[#333] rounded-xl flex items-center justify-between"
        >
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-sm font-semibold text-white">{int.name}</h3>
              {int.connected ? (
                <span className="flex items-center gap-1 text-[10px] text-emerald-400">
                  <CheckCircle className="w-3 h-3" /> Connected
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[10px] text-red-400">
                  <XCircle className="w-3 h-3" /> Disconnected
                </span>
              )}
            </div>
            <p className="text-xs text-zinc-500">{int.description}</p>
            <p className="text-xs text-zinc-600 mt-0.5">Last sync: {int.lastSync}</p>
          </div>
          <div className="flex items-center gap-2">
            {int.connected && (
              <button onClick={() => showToast(`Syncing ${int.name}...`, 'info')} className="h-9 px-3 border border-[#333] text-zinc-400 text-xs rounded-lg hover:bg-[#262626] transition-colors flex items-center gap-1">
                <RefreshCw className="w-3 h-3" /> Sync
              </button>
            )}
            <button className={`h-9 px-4 text-xs font-medium rounded-lg transition-colors ${int.connected ? 'border border-red-800/50 text-red-400 hover:bg-red-600/10' : 'bg-violet-600 text-white hover:bg-violet-700'}`}>
              {int.connected ? 'Disconnect' : 'Connect'}
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function RolesTab() {
  const roles = [
    { name: 'Admin', users: 1, permissions: 'Full access to all features and settings' },
    { name: 'Operations', users: 3, permissions: 'Campaign management, influencer discovery, lists' },
    { name: 'Brand User', users: 5, permissions: 'View campaigns, limited discovery, approvals' },
    { name: 'Finance', users: 2, permissions: 'Payment management, financial reports' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">User Roles & Permissions</h2>
        <button className="h-9 px-4 bg-white text-black text-xs font-medium rounded-lg hover:bg-zinc-100 transition-colors">
          Add User
        </button>
      </div>
      {roles.map((role, i) => (
        <motion.div
          key={role.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-5 bg-[#1A1A1A] border border-[#333] rounded-xl"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-white">{role.name}</h3>
            <span className="text-xs text-zinc-500">{role.users} user{role.users > 1 ? 's' : ''}</span>
          </div>
          <p className="text-xs text-zinc-400">{role.permissions}</p>
        </motion.div>
      ))}
    </div>
  );
}

function TemplatesTab() {
  const templates = [
    { name: 'Campaign Brief Invitation', type: 'Message', lastEdited: '2 days ago' },
    { name: 'Price Negotiation', type: 'Message', lastEdited: '1 week ago' },
    { name: 'Content Approval Request', type: 'Message', lastEdited: '3 days ago' },
    { name: 'Standard Agreement', type: 'Agreement', lastEdited: '1 month ago' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Message Templates</h2>
        <button className="h-9 px-4 bg-white text-black text-xs font-medium rounded-lg hover:bg-zinc-100 transition-colors">
          New Template
        </button>
      </div>
      {templates.map((t, i) => (
        <motion.div
          key={t.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-4 bg-[#1A1A1A] border border-[#333] rounded-xl flex items-center justify-between hover:border-[#444] transition-colors cursor-pointer"
        >
          <div>
            <h3 className="text-sm font-medium text-white">{t.name}</h3>
            <p className="text-xs text-zinc-500">{t.type} &middot; Edited {t.lastEdited}</p>
          </div>
          <ChevronRight className="w-4 h-4 text-zinc-600" />
        </motion.div>
      ))}
    </div>
  );
}

function PaymentRulesTab() {
  const rules = [
    { name: '50% on Agreement', description: '50% payment released when influencer accepts agreement' },
    { name: '50% on Delivery', description: 'Remaining 50% released when content is approved' },
    { name: '7-Day Payment Window', description: 'Payments must be processed within 7 days of approval' },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-white mb-4">Payment Rules</h2>
      {rules.map((rule, i) => (
        <motion.div
          key={rule.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="p-4 bg-[#1A1A1A] border border-[#333] rounded-xl"
        >
          <h3 className="text-sm font-medium text-white mb-1">{rule.name}</h3>
          <p className="text-xs text-zinc-400">{rule.description}</p>
        </motion.div>
      ))}
    </div>
  );
}

function CampaignSettingsTab() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-white mb-4">Campaign Settings</h2>
      {[
        { label: 'Default Management Mode', value: 'You Manage' },
        { label: 'Auto-Send Briefs', value: 'Disabled' },
        { label: 'Content Review Required', value: 'Enabled' },
        { label: 'Payment Approval Workflow', value: 'Enabled' },
        { label: 'Campaign Reminder Alerts', value: '7 days before deadline' },
      ].map(setting => (
        <div key={setting.label} className="flex items-center justify-between p-4 bg-[#1A1A1A] border border-[#333] rounded-xl">
          <span className="text-sm text-zinc-300">{setting.label}</span>
          <span className="text-sm text-white font-medium">{setting.value}</span>
        </div>
      ))}
    </div>
  );
}

function PortalSettingsTab() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-white mb-4">Influencer Portal</h2>
      <div className="p-5 bg-[#1A1A1A] border border-[#333] rounded-xl">
        <p className="text-sm text-zinc-400 mb-4">
          The Influencer Portal allows influencers to view campaign briefs, submit prices, upload content, and track payment status via mobile-friendly links sent through WhatsApp.
        </p>
        <div className="space-y-3">
          {[
            { feature: 'Brief View', enabled: true },
            { feature: 'Price Submission', enabled: true },
            { feature: 'Content Upload', enabled: true },
            { feature: 'Payment Status', enabled: false },
            { feature: 'Agreement Signing', enabled: true },
          ].map(f => (
            <div key={f.feature} className="flex items-center justify-between py-2 border-b border-[#262626] last:border-0">
              <span className="text-sm text-zinc-300">{f.feature}</span>
              <span className={`text-xs ${f.enabled ? 'text-emerald-400' : 'text-zinc-600'}`}>
                {f.enabled ? 'Enabled' : 'Coming Soon'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
