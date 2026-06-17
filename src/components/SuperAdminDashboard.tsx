import React from "react";
import { Studio, SupportTicket, ActivityLog } from "../types";
import { Shield, Check, X, HardDrive, MessageSquare, Plus, Sliders, Users, Server, AlertTriangle } from "lucide-react";

interface SuperAdminProps {
  studios: Studio[];
  tickets: SupportTicket[];
  logs: ActivityLog[];
  onApproveStudio: (studioId: string) => void;
  onApproveStorageRequest: (studioId: string, provider: "GoogleDrive" | "OneDrive") => void;
  onGrantExtraStorage: (studioId: string, newLimitGb: number) => void;
  onResolveTicket: (ticketId: string) => void;
  onUpdateStudioProvider: (studioId: string, provider: "Platform" | "GoogleDrive" | "OneDrive") => void;
}

export default function SuperAdminDashboard({
  studios,
  tickets,
  logs,
  onApproveStudio,
  onApproveStorageRequest,
  onGrantExtraStorage,
  onResolveTicket,
}: SuperAdminProps) {
  // Compute super admin stats
  const totalStudios = studios.length;
  const approvedStudios = studios.filter((s) => s.status === "Approved").length;
  const pendingStudios = studios.filter((s) => s.status === "Pending");
  const totalStorageGb = studios.reduce((acc, s) => acc + s.packageLimitGb, 0);
  const totalStorageUsedGb = parseFloat(studios.reduce((acc, s) => acc + s.packageUsedGb, 0).toFixed(1));

  // Find all pending drive connection requests across approved studios
  const pendingDriveRequests = studios.filter(
    (s) => s.status === "Approved" && s.googleDriveRequestStatus === "Pending"
  );
  const pendingOneDriveRequests = studios.filter(
    (s) => s.status === "Approved" && s.oneDriveRequestStatus === "Pending"
  );

  return (
    <div id="super-admin-dashboard" className="space-y-8 animate-fade-in text-neutral-100">
      {/* Overview stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-neutral-400">
            <span className="text-xs font-semibold tracking-wider uppercase">Active Studios</span>
            <Users className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold">{approvedStudios}</span>
            <span className="text-sm text-neutral-500">of {totalStudios} registered</span>
          </div>
          <p className="text-xs text-neutral-400 mt-2">
            {pendingStudios.length > 0 ? (
              <span className="text-amber-400 font-medium">⚠️ {pendingStudios.length} awaiting review</span>
            ) : (
              "✓ All studio registration approved"
            )}
          </p>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-neutral-400">
            <span className="text-xs font-semibold tracking-wider uppercase">Combined Storage Limit</span>
            <Server className="w-4 h-4 text-purple-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold">{totalStorageGb} GB</span>
          </div>
          <p className="text-xs text-neutral-400 mt-2">Total storage limit allowed for all studios</p>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-neutral-400">
            <span className="text-xs font-semibold tracking-wider uppercase">Storage Space Used</span>
            <HardDrive className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold">{totalStorageUsedGb} GB</span>
            <span className="text-xs text-neutral-400">({((totalStorageUsedGb / totalStorageGb) * 100).toFixed(0)}%)</span>
          </div>
          {/* Simple custom clean progress bar */}
          <div className="w-full bg-neutral-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div 
              className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${Math.min(100, (totalStorageUsedGb / totalStorageGb) * 100)}%` }} 
            />
          </div>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between text-neutral-400">
            <span className="text-xs font-semibold tracking-wider uppercase">Pending Requests</span>
            <Shield className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl font-bold">
              {pendingStudios.length + pendingDriveRequests.length + pendingOneDriveRequests.length}
            </span>
          </div>
          <p className="text-xs text-neutral-400 mt-2">Required approvals for Drive / Studio registrations</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Side: Approvals, registrations, and Drive setup */}
        <div className="space-y-8">
          
          {/* Studio Registrations Approval Queue */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4 border-b border-neutral-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-indigo-400" /> Pending Registrations
              </h3>
              <span className="text-2xs bg-indigo-500/10 text-indigo-300 font-mono px-2 py-0.5 rounded">
                Approval Queue
              </span>
            </div>

            {pendingStudios.length === 0 ? (
              <div className="text-center py-6 text-neutral-500 text-xs">
                No new registrations. All studios approved!
              </div>
            ) : (
              <div className="space-y-4">
                {pendingStudios.map((studio) => (
                  <div key={studio.id} className="p-4 bg-neutral-950 border border-neutral-850 rounded-lg flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-sm text-white">{studio.name}</h4>
                      <p className="text-neutral-400 text-xs mt-0.5">{studio.ownerEmail}</p>
                      <div className="flex gap-2.5 mt-2 text-2xs text-neutral-500">
                        <span>Req: {studio.dateRegistered}</span>
                        <span>•</span>
                        <span>Plan: Starter Plan (50GB)</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onApproveStudio(studio.id)}
                        className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold cursor-pointer active:scale-95 transition-all"
                      >
                        Approve Studio
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Storage Connectivity Requests */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4 border-b border-neutral-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-purple-400" /> Drive Connection Requests
              </h3>
              <span className="text-2xs bg-purple-500/10 text-purple-300 font-mono px-2 py-0.5 rounded">
                Approval Needed
              </span>
            </div>

            {pendingDriveRequests.length === 0 && pendingOneDriveRequests.length === 0 ? (
              <div className="text-center py-6 text-neutral-500 text-xs">
                No pending Google Drive or OneDrive requests.
              </div>
            ) : (
              <div className="space-y-4">
                {pendingDriveRequests.map((studio) => (
                  <div key={studio.id} className="p-4 bg-neutral-950 border border-neutral-850 rounded-lg flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-sm text-white">{studio.name}</h4>
                      <p className="text-neutral-400 text-xs">Google Drive Request</p>
                      <p className="text-neutral-500 text-2xs mt-1">Connect Google Drive to save and sync photos.</p>
                    </div>
                    <button
                      onClick={() => onApproveStorageRequest(studio.id, "GoogleDrive")}
                      className="px-3.5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold cursor-pointer active:scale-95 transition-all"
                    >
                      Approve Integration
                    </button>
                  </div>
                ))}
                {pendingOneDriveRequests.map((studio) => (
                  <div key={studio.id} className="p-4 bg-neutral-950 border border-neutral-850 rounded-lg flex items-center justify-between gap-4">
                    <div>
                      <h4 className="font-bold text-sm text-white">{studio.name}</h4>
                      <p className="text-neutral-400 text-xs">OneDrive Connection Request</p>
                    </div>
                    <button
                      onClick={() => onApproveStorageRequest(studio.id, "OneDrive")}
                      className="px-3.5 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-semibold cursor-pointer active:scale-95 transition-all"
                    >
                      Approve Integration
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          
        </div>

        {/* Right Side: Manage Studios List, ticket requests */}
        <div className="space-y-8">
          
          {/* Global Studios Ledger with Quota Increasers */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
            <h3 className="text-base font-bold text-white mb-4 border-b border-neutral-800 pb-3 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-emerald-400" /> Approved Photography Studios
            </h3>

            <div className="space-y-4">
              {studios.map((studio) => (
                <div key={studio.id} className="p-4 bg-neutral-950 border border-neutral-850 rounded-lg space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-white">{studio.name}</span>
                      <p className="text-2xs text-neutral-400">{studio.ownerEmail}</p>
                    </div>
                    <span className={`text-2xs px-2 py-0.5 rounded font-medium ${
                      studio.status === "Approved" ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-400/10 text-amber-400"
                    }`}>
                      {studio.status}
                    </span>
                  </div>

                  {/* Quota bar & Controls */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-2xs text-neutral-400 font-mono">
                      <span>Usage: {studio.packageUsedGb} GB / {studio.packageLimitGb} GB</span>
                      <span>{((studio.packageUsedGb / studio.packageLimitGb) * 100).toFixed(0)}%</span>
                    </div>

                    <div className="w-full bg-neutral-900 h-2 rounded overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          (studio.packageUsedGb / studio.packageLimitGb) >= 0.9 
                            ? "bg-red-500 animate-pulse" 
                            : (studio.packageUsedGb / studio.packageLimitGb) >= 0.8 
                            ? "bg-amber-500" 
                            : "bg-indigo-500"
                        }`}
                        style={{ width: `${Math.min(100, (studio.packageUsedGb / studio.packageLimitGb) * 100)}%` }} 
                      />
                    </div>

                    {(studio.packageUsedGb / studio.packageLimitGb) >= 0.8 && (
                      <div className="flex items-center gap-1.5 text-2xs font-semibold text-amber-500">
                        <AlertTriangle className="w-3.5 h-3.5" /> Almost full! Consider increasing their storage limit.
                      </div>
                    )}
                  </div>

                  {studio.status === "Approved" && (
                    <div className="flex flex-wrap gap-2 pt-1 border-t border-neutral-900 justify-between items-center">
                      <div className="text-2xs text-neutral-400">
                        Connected Drive Status: <span className="font-semibold text-purple-400">{studio.googleDriveRequestStatus}</span>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => onGrantExtraStorage(studio.id, studio.packageLimitGb + 50)}
                          className="px-2.5 py-1 bg-neutral-800 hover:bg-neutral-700 hover:text-white rounded text-2xs text-neutral-300 cursor-pointer flex items-center gap-1 active:scale-95"
                        >
                          <Plus className="w-3 h-3 text-emerald-400" /> +50GB Quota
                        </button>
                        <button
                          onClick={() => onGrantExtraStorage(studio.id, studio.packageLimitGb + 500)}
                          className="px-2.5 py-1 bg-neutral-800 hover:bg-neutral-700 hover:text-white rounded text-2xs text-neutral-300 cursor-pointer flex items-center gap-1 active:scale-95"
                        >
                          <Plus className="w-3 h-3 text-emerald-400" /> +500GB Extra
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Support Tickets Queue */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-6">
            <h3 className="text-base font-bold text-white mb-4 border-b border-neutral-800 pb-3 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-purple-400" /> Support Tickets
            </h3>

            {tickets.length === 0 ? (
              <div className="text-center py-6 text-neutral-500 text-xs">
                No active support tickets.
              </div>
            ) : (
              <div className="space-y-4">
                {tickets.map((ticket) => (
                  <div key={ticket.id} className="p-4 bg-neutral-950 border border-neutral-850 rounded-lg space-y-2">
                    <div className="flex justify-between items-start">
                      <span className="text-2xs font-mono font-bold text-indigo-400">{ticket.studioName}</span>
                      <span className={`text-3xs font-bold px-1.5 py-0.5 rounded ${
                        ticket.status === "Open" ? "bg-red-500/10 text-red-400 animate-pulse" : "bg-neutral-850 text-neutral-500 line-through"
                      }`}>
                        {ticket.status}
                      </span>
                    </div>
                    <h5 className="text-xs font-bold text-white">{ticket.subject}</h5>
                    <p className="text-2xs text-neutral-400 leading-relaxed italic">{ticket.issue}</p>
                    
                    {ticket.status === "Open" && (
                      <div className="pt-2 flex justify-end">
                        <button
                          onClick={() => onResolveTicket(ticket.id)}
                          className="px-2.5 py-1 bg-emerald-950 hover:bg-emerald-900 text-emerald-400 border border-emerald-500/30 rounded text-xs cursor-pointer focus:outline-none transition-colors"
                        >
                          Mark as Resolved
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          
        </div>

      </div>
    </div>
  );
}
