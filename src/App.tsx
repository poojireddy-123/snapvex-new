import React, { useState, useEffect } from "react";
import { 
  Role, 
  Lead, 
  LeadStatus, 
  Studio, 
  Event, 
  MediaFile, 
  TeamMember, 
  Quotation, 
  Payment, 
  ActivityLog, 
  FolderType,
  SupportTicket
} from "./types";
import { 
  mockTeam, 
  mockStudios, 
  mockLeads, 
  mockEvents, 
  mockMediaFiles, 
  mockQuotations, 
  mockPayments, 
  mockActivityLogs,
  mockSupportTickets
} from "./mockData";
import LandingPage from "./components/LandingPage";
import SuperAdminDashboard from "./components/SuperAdminDashboard";
import StudioAdminDashboard from "./components/StudioAdminDashboard";
import ClientGallery from "./components/ClientGallery";
import MediaBrowser from "./components/MediaBrowser";
import { 
  Camera, 
  Users, 
  Database, 
  Sparkles, 
  MessageSquare, 
  LogOut, 
  Bell, 
  RefreshCw, 
  Lock,
  ChevronRight,
  Shield,
  Briefcase,
  Upload,
  Download,
  AlertTriangle,
  FolderOpen,
  Mail,
  Sliders
} from "lucide-react";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUserEmail, setCurrentUserEmail] = useState("");
  const [currentRole, setCurrentRole] = useState<Role>(Role.STUDIO_ADMIN); // Starting view representation
  const [activeStudioId, setActiveStudioId] = useState<string>("studio-royal");

  // Load from LocalStorage or seed defaults
  const [studios, setStudios] = useState<Studio[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [tickets, setTickets] = useState<SupportTicket[]>([]);
  const [team, setTeam] = useState<TeamMember[]>(mockTeam);

  // States for notifications list and loading scans
  const [notifications, setNotifications] = useState<string[]>([
    "Welcome to SnapveX enterprise setup!",
    "Google Drive API Sync initialized successfully for 'Royal Wedding Stories'"
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  // State for secure client portal preview mode
  const [clientContextEventId, setClientContextEventId] = useState<string | null>(null);

  // Verification dialog flows
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [tempRegisterName, setTempRegisterName] = useState("");
  const [verifiedEmail, setVerifiedEmail] = useState("");
  const [emailSending, setEmailSending] = useState(false);
  const [isLiveSent, setIsLiveSent] = useState(false);
  const [emailErrorReason, setEmailErrorReason] = useState<string | null>(null);
  const [otpVerifying, setOtpVerifying] = useState(false);

  // Check URL parameters for direct secure client link access simulation
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const clientEvent = params.get("active_client_event");
    if (clientEvent) {
      setClientContextEventId(clientEvent);
      setCurrentRole(Role.CLIENT);
      setIsLoggedIn(true);
    }
  }, []);

  // Initialize
  useEffect(() => {
    const localStudios = localStorage.getItem("snapvex_studios");
    if (localStudios) {
      setStudios(JSON.parse(localStudios));
      setLeads(JSON.parse(localStorage.getItem("snapvex_leads") || "[]"));
      setEvents(JSON.parse(localStorage.getItem("snapvex_events") || "[]"));
      setMediaFiles(JSON.parse(localStorage.getItem("snapvex_media") || "[]"));
      setQuotations(JSON.parse(localStorage.getItem("snapvex_quotes") || "[]"));
      setPayments(JSON.parse(localStorage.getItem("snapvex_payments") || "[]"));
      setLogs(JSON.parse(localStorage.getItem("snapvex_logs") || "[]"));
      setTickets(JSON.parse(localStorage.getItem("snapvex_tickets") || "[]"));
      setTeam(JSON.parse(localStorage.getItem("snapvex_team") || JSON.stringify(mockTeam)));
    } else {
      // Seed data
      setStudios(mockStudios);
      setLeads(mockLeads);
      setEvents(mockEvents);
      setMediaFiles(mockMediaFiles);
      setQuotations(mockQuotations);
      setPayments(mockPayments);
      setLogs(mockActivityLogs);
      setTickets(mockSupportTickets);
      setTeam(mockTeam);
      
      localStorage.setItem("snapvex_studios", JSON.stringify(mockStudios));
      localStorage.setItem("snapvex_leads", JSON.stringify(mockLeads));
      localStorage.setItem("snapvex_events", JSON.stringify(mockEvents));
      localStorage.setItem("snapvex_media", JSON.stringify(mockMediaFiles));
      localStorage.setItem("snapvex_quotes", JSON.stringify(mockQuotations));
      localStorage.setItem("snapvex_payments", JSON.stringify(mockPayments));
      localStorage.setItem("snapvex_logs", JSON.stringify(mockActivityLogs));
      localStorage.setItem("snapvex_tickets", JSON.stringify(mockSupportTickets));
      localStorage.setItem("snapvex_team", JSON.stringify(mockTeam));
    }
  }, []);

  // Save changes helper
  const handlePersist = (
    updatedStudios: Studio[],
    updatedLeads: Lead[],
    updatedEvents: Event[],
    updatedMedia: MediaFile[],
    updatedQuotes: Quotation[],
    updatedPayments: Payment[],
    updatedLogs: ActivityLog[],
    updatedTickets?: SupportTicket[]
  ) => {
    setStudios(updatedStudios);
    setLeads(updatedLeads);
    setEvents(updatedEvents);
    setMediaFiles(updatedMedia);
    setQuotations(updatedQuotes);
    setPayments(updatedPayments);
    setLogs(updatedLogs);
    if (updatedTickets) setTickets(updatedTickets);

    localStorage.setItem("snapvex_studios", JSON.stringify(updatedStudios));
    localStorage.setItem("snapvex_leads", JSON.stringify(updatedLeads));
    localStorage.setItem("snapvex_events", JSON.stringify(updatedEvents));
    localStorage.setItem("snapvex_media", JSON.stringify(updatedMedia));
    localStorage.setItem("snapvex_quotes", JSON.stringify(updatedQuotes));
    localStorage.setItem("snapvex_payments", JSON.stringify(updatedPayments));
    localStorage.setItem("snapvex_logs", JSON.stringify(updatedLogs));
    if (updatedTickets) localStorage.setItem("snapvex_tickets", JSON.stringify(updatedTickets));
  };

  // Add Log Entry
  const addLog = (role: string, user: string, action: string, details: string) => {
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
      role,
      userEmail: user || currentUserEmail || "anonymous@studio.com",
      action,
      details
    };
    const nextLogs = [newLog, ...logs];
    return nextLogs;
  };

  // 1. Super Admin Handlers
  const handleApproveStudio = (studioId: string) => {
    const updated = studios.map(s => s.id === studioId ? { ...s, status: "Approved" as const } : s);
    const updatedLogs = addLog("Super Admin", "poojithareddypoojitha475@gmail.com", "Studio Approval", `Approved registered studio instance: ${studioId}`);
    setNotifications([...notifications, `Studio application Approved: ${studioId}`]);
    handlePersist(updated, leads, events, mediaFiles, quotations, payments, updatedLogs, tickets);
  };

  const handleApproveStorageRequest = (studioId: string, provider: "GoogleDrive" | "OneDrive") => {
    const updated = studios.map(s => {
      if (s.id === studioId) {
        return {
          ...s,
          googleDriveRequestStatus: provider === "GoogleDrive" ? ("Approved" as const) : s.googleDriveRequestStatus,
          oneDriveRequestStatus: provider === "OneDrive" ? ("Approved" as const) : s.oneDriveRequestStatus,
          activeStorageProvider: provider
        };
      }
      return s;
    });
    const updatedLogs = addLog("Super Admin", "poojithareddypoojitha475@gmail.com", "Storage API Certified", `Approved ${provider} integration request for Studio: ${studioId}`);
    setNotifications([...notifications, `${provider} integration certified for ${studioId}`]);
    handlePersist(updated, leads, events, mediaFiles, quotations, payments, updatedLogs, tickets);
  };

  const handleGrantExtraStorage = (studioId: string, newLimitGb: number) => {
    const updated = studios.map(s => s.id === studioId ? { ...s, packageLimitGb: newLimitGb } : s);
    const updatedLogs = addLog("Super Admin", "poojithareddypoojitha475@gmail.com", "Storage Quota Lifted", `Granted custom storage extension to ${newLimitGb}GB for ${studioId}`);
    setNotifications([...notifications, `Extra storage granted: ${studioId} limit is now ${newLimitGb}GB`]);
    handlePersist(updated, leads, events, mediaFiles, quotations, payments, updatedLogs, tickets);
  };

  const handleResolveTicket = (ticketId: string) => {
    const nextTickets = tickets.map(t => t.id === ticketId ? { ...t, status: "Resolved" as const } : t);
    const updatedLogs = addLog("Super Admin", "poojithareddypoojitha475@gmail.com", "Ticket Resolved", `Resolved help ticket ID: ${ticketId}`);
    handlePersist(studios, leads, events, mediaFiles, quotations, payments, updatedLogs, nextTickets);
  };

  // 2. Studio Admin / Manager Handlers
  const handleAddLead = (newLead: Omit<Lead, "id" | "dateCreated">) => {
    const lead: Lead = {
      ...newLead,
      id: `lead-${Date.now()}`,
      dateCreated: new Date().toISOString().split("T")[0]
    };
    const nextLeads = [lead, ...leads];
    const updatedLogs = addLog("Studio Admin", currentUserEmail, "Created Lead", `Lead captured for ${newLead.clientName} via channel source: ${newLead.source}`);
    setNotifications([`New lead captured: ${newLead.clientName}`, ...notifications]);
    handlePersist(studios, nextLeads, events, mediaFiles, quotations, payments, updatedLogs, tickets);
  };

  const handleUpdateLeadStatus = (leadId: string, newStatus: LeadStatus) => {
    const nextLeads = leads.map(l => l.id === leadId ? { ...l, status: newStatus } : l);
    const leadNode = leads.find(l => l.id === leadId);
    const updatedLogs = addLog("Studio Admin", currentUserEmail, "Lead Moved", `Updated status to ${newStatus} for customer: ${leadNode?.clientName}`);
    
    // Automatically generate billing ledger record if moved to BOOKED
    let nextPayments = [...payments];
    if (newStatus === LeadStatus.BOOKED && leadNode) {
      const alreadyExists = payments.some(p => p.clientName === leadNode.clientName);
      if (!alreadyExists) {
        const dummyPay: Payment = {
          id: `pay-${Date.now()}`,
          eventId: "event-unborn",
          clientName: leadNode.clientName,
          totalAmount: leadNode.budget || 100000,
          advancePaid: 0,
          pendingAmount: leadNode.budget || 100000,
          dueDate: new Date(Date.now() + 15*24*60*60*1000).toISOString().split("T")[0],
          status: "Pending"
        };
        nextPayments = [dummyPay, ...nextPayments];
      }
    }

    handlePersist(studios, nextLeads, events, mediaFiles, quotations, nextPayments, updatedLogs, tickets);
  };

  const handleDeleteLead = (leadId: string) => {
    const nextLeads = leads.filter(l => l.id !== leadId);
    const updatedLogs = addLog("Studio Admin", currentUserEmail, "Lead Removed", `Deleted lead registry ID: ${leadId}`);
    handlePersist(studios, nextLeads, events, mediaFiles, quotations, payments, updatedLogs, tickets);
  };

  const handleAddEvent = (newEvent: Omit<Event, "id" | "status" | "studioId">) => {
    const evt: Event = {
      ...newEvent,
      id: `evt-${Date.now()}`,
      status: "RAW Upload", // Default starting phase
      studioId: activeStudioId
    };
    const nextEvents = [evt, ...events];
    const updatedLogs = addLog("Studio Admin", currentUserEmail, "Created Event", `Created event shoot '${evt.name}'. Auto folders initiated in Drive sync pool.`);
    setNotifications([`Event scheduled: ${evt.name}. Dual storage folders built automatically.`, ...notifications]);
    
    // Auto incremental space calculation simulation (creating folder paths simulates using a tiny metadata block)
    const activeStudio = studios.find(s => s.id === activeStudioId);
    let nextStudios = [...studios];
    if (activeStudio) {
      nextStudios = studios.map(s => s.id === activeStudioId ? { ...s, packageUsedGb: parseFloat((s.packageUsedGb + 1.2).toFixed(1)) } : s);
    }

    handlePersist(nextStudios, leads, nextEvents, mediaFiles, quotations, payments, updatedLogs, tickets);
  };

  const handleDeleteEvent = (eventId: string) => {
    const nextEvts = events.filter(e => e.id !== eventId);
    const updatedLogs = addLog("Studio Admin", currentUserEmail, "Deleted Event", `Deleted active event tracker ID: ${eventId}`);
    handlePersist(studios, leads, nextEvts, mediaFiles, quotations, payments, updatedLogs, tickets);
  };

  const handleUpdateEventStatus = (eventId: string, newStatus: Event["status"]) => {
    const nextEvts = events.map(e => e.id === eventId ? { ...e, status: newStatus } : e);
    const eventNameStr = events.find(e => e.id === eventId)?.name || "Shoot";
    const updatedLogs = addLog("Studio Admin", currentUserEmail, "Event Status Changed", `Updated status to ${newStatus} for event: ${eventNameStr}`);
    setNotifications([`Event '${eventNameStr}' updated state to: ${newStatus}`, ...notifications]);
    handlePersist(studios, leads, nextEvts, mediaFiles, quotations, payments, updatedLogs, tickets);
  };

  const handleAddQuotation = (newQuote: Omit<Quotation, "id" | "dateCreated">) => {
    const quote: Quotation = {
      ...newQuote,
      id: `quote-${Date.now()}`,
      dateCreated: new Date().toISOString().split("T")[0]
    };
    const nextQuotes = [quote, ...quotations];
    const updatedLogs = addLog("Studio Admin", currentUserEmail, "Generated Proposal", `Sent customized invoice proposal quotation for client: ${newQuote.clientName}`);
    handlePersist(studios, leads, events, mediaFiles, nextQuotes, payments, updatedLogs, tickets);
  };

  const handleUpdateQuoteStatus = (quoteId: string, status: Quotation["status"]) => {
    const nextQuotes = quotations.map(q => q.id === quoteId ? { ...q, status } : q);
    const updatedLogs = addLog("Studio Admin", currentUserEmail, "Proposal Accepted", `Invoice proposal ID #${quoteId} marked as client ${status}`);
    handlePersist(studios, leads, events, mediaFiles, nextQuotes, payments, updatedLogs, tickets);
  };

  const handleAddPayment = (newPay: Omit<Payment, "id">) => {
    const pay: Payment = {
      ...newPay,
      id: `pay-${Date.now()}`
    };
    const nextPayments = [pay, ...payments];
    const updatedLogs = addLog("Studio Admin", currentUserEmail, "Recorded Payment", `Recorded invoice ledger bill milestone for client: ${newPay.clientName}`);
    handlePersist(studios, leads, events, mediaFiles, quotations, nextPayments, updatedLogs, tickets);
  };

  const handleUpdatePayment = (payId: string, advancePaid: number, status: Payment["status"]) => {
    const nextPayments = payments.map(p => {
      if (p.id === payId) {
        return {
          ...p,
          advancePaid,
          pendingAmount: Math.max(0, p.totalAmount - advancePaid),
          status
        };
      }
      return p;
    });
    const payObj = payments.find(p => p.id === payId);
    const updatedLogs = addLog("Studio Admin", currentUserEmail, "Cleared billing invoice dues", `Outstanding payment of ₹${payObj?.pendingAmount} cleared by client: ${payObj?.clientName}`);
    setNotifications([`Payment Cleared: ₹${payObj?.totalAmount} paid fully.`, ...notifications]);
    handlePersist(studios, leads, events, mediaFiles, quotations, nextPayments, updatedLogs, tickets);
  };

  // 3. Photographer, Editor & Asset Upload Handlers
  const handleUploadFile = (eventId: string, folderType: FolderType, name: string, sizeMb: number) => {
    const activeStudio = studios.find(s => s.id === activeStudioId);
    if (activeStudio && activeStudio.packageUsedGb + (sizeMb / 1000) > activeStudio.packageLimitGb) {
      alert("Error Blocked: Upload failed. Studio limit reached. Upgrade storage limit on Super Admin control desk.");
      return;
    }

    const newFile: MediaFile = {
      id: `media-custom-${Date.now()}`,
      eventId,
      folderType,
      name,
      url: folderType.includes("Videos") 
        ? "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=600&auto=format&fit=crop"
        : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
      sizeMb,
      uploadedBy: currentRole === Role.PHOTOGRAPHER ? "Photographer Rahul" : currentRole === Role.EDITOR ? "Post Editor Deepak" : "Studio Partner",
      uploadedAt: new Date().toISOString().replace("T", " ").substring(0, 16),
      score: 0.85 + (Math.random() * 0.15),
      aiTags: ["Candid", "EventShot", folderType.split(" ")[0]],
      isBlurry: false
    };

    const nextMedia = [newFile, ...mediaFiles];
    const eventObj = events.find(e => e.id === eventId);
    const updatedLogs = addLog(currentRole, currentUserEmail, "File Uploaded to Drive", `Uploaded file '${name}' to Drive path /${eventObj?.name}/${folderType}`);
    
    // Simulate updating active space quota
    const nextStudios = studios.map(s => {
      if (s.id === activeStudioId) {
        return {
          ...s,
          packageUsedGb: parseFloat((s.packageUsedGb + (sizeMb / 1000)).toFixed(1))
        };
      }
      return s;
    });

    setNotifications([`File live: '${name}' synchronized dynamically.`, ...notifications]);
    handlePersist(nextStudios, leads, events, nextMedia, quotations, payments, updatedLogs, tickets);
  };

  const handleRequestStorageConnect = (provider: "GoogleDrive" | "OneDrive") => {
    const updated = studios.map(s => {
      if (s.id === activeStudioId) {
        return {
          ...s,
          googleDriveRequestStatus: provider === "GoogleDrive" ? ("Pending" as const) : s.googleDriveRequestStatus,
          oneDriveRequestStatus: provider === "OneDrive" ? ("Pending" as const) : s.oneDriveRequestStatus
        };
      }
      return s;
    });
    const updatedLogs = addLog("Studio Admin", currentUserEmail, "Storage requested", `Sent credentials connectivity request code for provider: ${provider}`);
    setNotifications([...notifications, `Sent pending verification approval query for ${provider}`]);
    handlePersist(updated, leads, events, mediaFiles, quotations, payments, updatedLogs, tickets);
  };

  const handleSelectStorageProvider = (provider: Studio["activeStorageProvider"]) => {
    const updated = studios.map(s => s.id === activeStudioId ? { ...s, activeStorageProvider: provider } : s);
    const updatedLogs = addLog("Studio Admin", currentUserEmail, "Swapped dynamic drive pointer", `Mapped files synchronization path pointers to ${provider} Drive API endpoints`);
    setNotifications([`Storage location toggled to drive target: ${provider}`, ...notifications]);
    handlePersist(updated, leads, events, mediaFiles, quotations, payments, updatedLogs, tickets);
  };

  // 4. Client Portal Handlers
  const handleToggleFavorite = (fileId: string) => {
    const nextMedia = mediaFiles.map((m) => {
      if (m.id === fileId) {
        const targetFav = !m.isFavorite;
        return { ...m, isFavorite: targetFav };
      }
      return m;
    });
    const fileObj = mediaFiles.find(m => m.id === fileId);
    const updatedLogs = addLog("Client", "client@portal.com", "Favorite toggled", `Client toggled favorite value on file: ${fileObj?.name}`);
    handlePersist(studios, leads, events, nextMedia, quotations, payments, updatedLogs, tickets);
  };

  const handleApproveAlbum = (eventId: string, isApproved: boolean, notes: string) => {
    const currentEvent = events.find(e => e.id === eventId);
    let nextEvents = [...events];
    if (currentEvent) {
      nextEvents = events.map(e => e.id === eventId ? { ...e, status: isApproved ? ("Delivered" as const) : ("Editing" as const) } : e);
    }
    const updatedLogs = addLog("Client", "client@portal.com", isApproved ? "Approve Album Digital Mock" : "Requested Modifications", `Client submitted album comments: ${notes || "No extra requirements registered"}`);
    setNotifications([`Client submitted album: ${isApproved ? 'Approved' : 'Needs Modifications'}`, ...notifications]);
    handlePersist(studios, leads, nextEvents, mediaFiles, quotations, payments, updatedLogs, tickets);
  };

  // AI Center Trigger Scan Simulation
  const handleTriggerAIScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      
      // Inject AI labels and scan records
      const updatedMedia = mediaFiles.map((m, idx) => {
        if (!m.aiTags || m.aiTags.length === 0) {
          const categoriesPool = ["Sunset", "Bride", "Laughter", "Mandap", "Stage", "Holding Hands"];
          return {
            ...m,
            aiTags: [categoriesPool[idx % categoriesPool.length], "Couple", "SnapveX-NeuNet"],
            isBlurry: idx % 4 === 0, // mock some blurry flags
            score: parseFloat((0.85 + (Math.random() * 0.14)).toFixed(2))
          };
        }
        return m;
      });

      const updatedLogs = addLog("AI Assistant", "NeuNet-Processor-Service", "Finished full directory scan", "Completed face indexing tags and out-of-focus flag audits on drive directories.");
      setNotifications(["Neural Analyzer sequence completed successfully.", ...notifications]);
      handlePersist(studios, leads, events, updatedMedia, quotations, payments, updatedLogs, tickets);
    }, 2500);
  };

  const handleUpdateTeam = (nextTeam: TeamMember[]) => {
    setTeam(nextTeam);
    localStorage.setItem("snapvex_team", JSON.stringify(nextTeam));
    const updatedLogs = addLog(currentRole, currentUserEmail, "Team Updated", `Staff roster modified. Current count: ${nextTeam.length}`);
    setLogs(updatedLogs);
  };

  const handleBulkDeleteFiles = (fileIds: string[]) => {
    const nextMedia = mediaFiles.filter((m) => !fileIds.includes(m.id));
    const deletedFiles = mediaFiles.filter((m) => fileIds.includes(m.id));
    const sizeSaved = deletedFiles.reduce((acc, f) => acc + f.sizeMb, 0);
    const nextStudios = studios.map(s => {
      if (s.id === activeStudioId) {
        return {
          ...s,
          packageUsedGb: Math.max(0, parseFloat((s.packageUsedGb - (sizeSaved / 1000)).toFixed(2)))
        };
      }
      return s;
    });
    const updatedLogs = addLog(currentRole, currentUserEmail, "Bulk File Deletion", `Bulk deleted ${fileIds.length} files from storage`);
    setNotifications([`Bulk deleted ${fileIds.length} files. Saved ${(sizeSaved / 1000).toFixed(3)} GB.`, ...notifications]);
    handlePersist(nextStudios, leads, events, nextMedia, quotations, payments, updatedLogs, tickets);
  };

  const handleBulkMoveFiles = (fileIds: string[], targetFolder: FolderType) => {
    const nextMedia = mediaFiles.map((m) => {
      if (fileIds.includes(m.id)) {
        return { ...m, folderType: targetFolder };
      }
      return m;
    });
    const updatedLogs = addLog(currentRole, currentUserEmail, "Bulk File Migration", `Migrated ${fileIds.length} files to folder path: ${targetFolder}`);
    setNotifications([`Bulk relocated ${fileIds.length} files to folder ${targetFolder}.`, ...notifications]);
    handlePersist(studios, leads, events, nextMedia, quotations, payments, updatedLogs, tickets);
  };

  // Quick Switch logins helper from Evaluator panel
  const handleQuickLogin = (email: string, roleName: string) => {
    setCurrentUserEmail(email);
    setCurrentRole(roleName as Role);
    setIsLoggedIn(true);
    
    // Auto preset active studio to the custom one owned by the user, or first matching, or defaults
    const ownedStudio = studios.find(s => s.ownerEmail.toLowerCase() === email.trim().toLowerCase());
    if (ownedStudio) {
      setActiveStudioId(ownedStudio.id);
    } else if (email === "admin@vintagereels.in") {
      setActiveStudioId("studio-vintage");
    } else {
      setActiveStudioId("studio-royal");
    }

    if (roleName === Role.CLIENT) {
      setClientContextEventId("event-prewed"); // preset pre-wedding event for evaluation
    }
  };

  const handleEmailOTPRegistration = async (emailInput: string, isRegistering: boolean, prefName?: string) => {
    const normalizedEmail = emailInput.trim().toLowerCase();
    setVerifiedEmail(normalizedEmail);
    if (isRegistering && prefName) {
      setTempRegisterName(prefName);
    }
    setOtpCode(""); // Reset input
    setEmailSending(true);
    setIsLiveSent(false);
    setEmailErrorReason(null);
    setOtpSent(true);

    try {
      const response = await fetch("/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: normalizedEmail }),
      });
      const data = await response.json();
      setEmailSending(false);
      if (data.success) {
        setIsLiveSent(true);
      } else {
        setIsLiveSent(false);
        if (data.reason) {
          setEmailErrorReason(data.reason);
        } else {
          setEmailErrorReason(data.error || "Failed to trigger OTP delivery. Try again.");
        }
      }
    } catch (error: any) {
      setEmailSending(false);
      setIsLiveSent(false);
      setEmailErrorReason(error?.message || "Endpoint connection failed");
    }
  };

  const handleVerifyOTPCode = async () => {
    if (!otpCode || otpCode.length < 4) {
      alert("Please enter a valid OTP code.");
      return;
    }

    setOtpVerifying(true);
    try {
      const response = await fetch("/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: verifiedEmail, otp: otpCode }),
      });
      const data = await response.json();
      setOtpVerifying(false);

      if (!data.success) {
        alert(data.error || "Incorrect or expired OTP code.");
        return;
      }

      // Code verified successfully on the server side!
      setIsLoggedIn(true);
      setOtpSent(false);

      if (tempRegisterName) {
        // Create pending studio
        const newStudio: Studio = {
          id: `studio-${Date.now()}`,
          name: tempRegisterName,
          ownerEmail: verifiedEmail,
          status: "Pending",
          dateRegistered: new Date().toISOString().split("T")[0],
          packageLimitGb: 50,
          packageUsedGb: 0,
          googleDriveRequestStatus: "None",
          oneDriveRequestStatus: "None",
          activeStorageProvider: "Platform"
        };

        const nextStudios = [...studios, newStudio];
        const updatedLogs = addLog("Owner", verifiedEmail, "Register Tenant Initiated", `Submitted registration for studio name: ${tempRegisterName}. Status currently awaiting super admin review.`);
        handlePersist(nextStudios, leads, events, mediaFiles, quotations, payments, updatedLogs, tickets);
        
        setCurrentRole(Role.STUDIO_ADMIN);
        setActiveStudioId(newStudio.id);
        alert(`Success: Studio application filed with Owner credentials verified. Super Admin poojithareddypoojitha475@gmail.com holds authority to approve.`);
      } else {
        const normalizedEmail = verifiedEmail.trim().toLowerCase();
        if (normalizedEmail === "poojithareddypoojitha475@gmail.com") {
          setCurrentRole(Role.SUPER_ADMIN);
          const matchedStudio = studios.find(s => s.ownerEmail.toLowerCase() === normalizedEmail);
          if (matchedStudio) {
            setActiveStudioId(matchedStudio.id);
          }
          const updatedLogs = addLog("Super Admin", verifiedEmail, "Super Admin Auth", "Super Administrator entered the console panel.");
          setLogs(updatedLogs);
        } else {
          // Find existing studio by owner email
          const matchedStudio = studios.find(s => s.ownerEmail.toLowerCase() === normalizedEmail);
          if (matchedStudio) {
            setCurrentRole(Role.STUDIO_ADMIN);
            setActiveStudioId(matchedStudio.id);
            const updatedLogs = addLog("Studio Owner", verifiedEmail, "Portal Login", `Studio owner logged in for: ${matchedStudio.name}`);
            setLogs(updatedLogs);
          } else {
            // Dynamic sandbox companion auto-creation for custom emails
            const customName = `${verifiedEmail.split("@")[0].toUpperCase()}'s Studio`;
            const newStudio: Studio = {
              id: `studio-${Date.now()}`,
              name: customName,
              ownerEmail: verifiedEmail,
              status: "Approved", // Auto-approved for sandbox testing convenience!
              dateRegistered: new Date().toISOString().split("T")[0],
              packageLimitGb: 100,
              packageUsedGb: 0,
              googleDriveRequestStatus: "None",
              oneDriveRequestStatus: "None",
              activeStorageProvider: "Platform"
            };
            const nextStudios = [...studios, newStudio];
            setCurrentRole(Role.STUDIO_ADMIN);
            setActiveStudioId(newStudio.id);
            const updatedLogs = addLog("Studio Owner", verifiedEmail, "Auto Provisioned Studio", `Implicitly approved dynamic studio profile: ${customName}`);
            handlePersist(nextStudios, leads, events, mediaFiles, quotations, payments, updatedLogs, tickets);
          }
        }
      }
    } catch (err: any) {
      setOtpVerifying(false);
      alert("Verification connection failed: " + (err?.message || err));
    }
  };

  // Find active studio object details
  const activeStudioObject = studios.find(s => s.id === activeStudioId) || studios[0] || mockStudios[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-600 selection:text-white">
      
      {/* Main Workspace router switcher */}
      {!isLoggedIn ? (
        <LandingPage 
          onEnterApp={(email, isReg, pref) => {
            if (isReg && pref) {
              handleEmailOTPRegistration(email, true, pref);
            } else {
              handleEmailOTPRegistration(email, false);
            }
          }}
          onQuickLogin={handleQuickLogin}
        />
      ) : (
        /* Workspace dashboard header and shell layout */
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 relative z-10">
          
          {/* Main workspace navigation bar - Premium glass-panel */}
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-violet-600 flex items-center justify-center font-bold shadow-md shadow-cyan-400/20">
                <Camera className="w-5.5 h-5.5 text-white" />
              </div>
              <div>
                <span className="font-extrabold text-white text-base lg:text-lg tracking-wider select-none uppercase font-display">
                  Snapve<span className="text-cyan-400">X</span> Studio Platform
                </span>
                <span className="text-slate-400 text-[10px] font-bold block uppercase tracking-widest font-mono">
                  Enterprise Dashboard & CRM Engine
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold flex-wrap">
              
              {/* Active Studio Selector dropdown */}
              <div className="flex items-center gap-1.5 p-1 bg-white/[0.03] border border-white/10 rounded-xl">
                <span className="text-[10px] font-mono text-slate-400 uppercase px-2 select-none">Active Instance:</span>
                <select 
                  value={activeStudioId}
                  onChange={(e) => setActiveStudioId(e.target.value)}
                  className="bg-slate-950/80 border border-white/10 rounded-lg px-2.5 py-1 text-xs text-cyan-300 focus:outline-none focus:border-cyan-400 font-mono font-bold cursor-pointer"
                >
                  {studios.map(s => (
                    <option key={s.id} value={s.id} className="bg-slate-950 text-slate-100">
                      {s.name} ({s.status})
                    </option>
                  ))}
                </select>
              </div>

              {/* Notifications Box bell switcher */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2.5 border border-white/10 hover:bg-white/5 hover:text-white rounded-xl cursor-pointer text-slate-350 relative select-none shadow-2xs backdrop-blur-md"
                  title="Studio Notifications"
                >
                  <Bell className="w-4 h-4" />
                  <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2.5 w-72 bg-slate-950/95 backdrop-blur-2xl border border-white/15 rounded-2xl p-4.5 z-45 shadow-2xl space-y-3.5 text-xs leading-relaxed">
                    <span className="text-[10px] font-extrabold text-white tracking-widest uppercase block border-b border-white/10 pb-2 font-mono">Recent Notifications</span>
                    <div className="space-y-2 max-h-52 overflow-y-auto pr-1 text-slate-300 font-mono">
                      {notifications.map((notifText, index) => (
                        <div key={index} className="p-2 bg-white/5 border border-white/5 rounded-xl hover:bg-cyan-500/10 hover:text-cyan-300 transition-colors">
                          • {notifText}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Status capsule depending on role */}
              <div className="px-3 py-1.5 bg-white/[0.03] border border-white/10 rounded-xl text-slate-300 flex items-center gap-2 shadow-2xs backdrop-blur-md">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 inline-block animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.7)]" />
                <span>Vetted as: <strong className="text-cyan-400 uppercase font-bold font-mono tracking-widest">{currentRole}</strong></span>
              </div>

              {activeStudioObject && activeStudioObject.status === "Pending" && (
                <div className="px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-300 rounded-xl text-[10px] font-bold flex items-center gap-1.5 shadow-2xs backdrop-blur-md font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                  Pending Review Action
                </div>
              )}

              {/* Leave workspace button */}
              <button
                onClick={() => {
                  setIsLoggedIn(false);
                  setCurrentRole(Role.STUDIO_ADMIN);
                }}
                className="p-2.5 border border-white/10 hover:bg-white/5 rounded-xl text-slate-300 hover:text-white cursor-pointer active:scale-95 transition-all shadow-2xs backdrop-blur-md"
                title="Log Out of Instance"
              >
                <LogOut className="w-4 h-4" />
              </button>

            </div>
          </header>

          {/* MAIN INTERNAL SCREEN SELECTOR ROUTER */}
          <main className="min-h-[70vh] relative z-10">
            {activeStudioObject && activeStudioObject.status === "Pending" && currentRole !== Role.SUPER_ADMIN ? (
              <div className="relative bg-slate-950/45 backdrop-blur-2xl border border-white/15 rounded-3xl p-8 py-16 text-center max-w-lg mx-auto space-y-6 shadow-2xl overflow-hidden glass-panel-glow">
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-400 rounded-full" />
                
                <Lock className="w-12 h-12 text-cyan-400 mx-auto animate-bounce glow-text-cyan" />
                <div>
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider font-display">Your Registration is Pending Approval</h3>
                  <p className="text-xs text-slate-300 max-w-md mx-auto mt-2 leading-relaxed font-light">
                    Your registration request has been submitted. A platform administrator will review and activate your account shortly.
                  </p>
                </div>

                <div className="p-5 bg-white/[0.02] border border-white/10 rounded-2xl text-xs text-left text-slate-300 leading-normal space-y-2 font-mono">
                  <span className="font-bold text-cyan-300 block uppercase tracking-widest text-[10px] pb-1 border-b border-white/5">Studio Registration Progress:</span>
                  <div className="flex justify-between"><span>• Owner Email Verification:</span> <span className="text-emerald-400 font-bold">Completed</span></div>
                  <div className="flex justify-between"><span>• Starter Plan Selection:</span> <span className="text-emerald-400 font-bold">Approved</span></div>
                  <div className="flex justify-between"><span>• Administrator Review:</span> <span className="text-amber-400 font-bold animate-pulse">Pending Review</span></div>
                </div>

                {/* Simulation button assist */}
                <div className="space-y-3 pt-2">
                  <button
                    onClick={() => {
                      if (activeStudioObject) {
                        handleApproveStudio(activeStudioObject.id);
                        alert(`✨ SYSTEM OVERRIDE: Registration Request APPROVED! Active studio: "${activeStudioObject.name}" is now fully active in sandbox state.`);
                      }
                    }}
                    className="w-full py-3.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-widest rounded-xl hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all cursor-pointer flex items-center justify-center gap-2 font-mono"
                  >
                    🚀 Instant Approve & Enter dashboard →
                  </button>
                  
                  <div className="text-neutral-500 text-[10px] uppercase tracking-widest font-mono">Or</div>

                  <button
                    onClick={() => handleQuickLogin("poojithareddypoojitha475@gmail.com", Role.SUPER_ADMIN)}
                    className="w-full py-2.5 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-slate-300 hover:text-white font-bold text-2xs uppercase tracking-widest rounded-xl cursor-pointer transition-all font-mono"
                  >
                    💡 Switch to Super Admin to view and approve
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* 1. SUPER ADMIN WORKSPACE */}
                {currentRole === Role.SUPER_ADMIN && (
                  <SuperAdminDashboard
                    studios={studios}
                    tickets={tickets}
                    logs={logs}
                    onApproveStudio={handleApproveStudio}
                    onApproveStorageRequest={handleApproveStorageRequest}
                    onGrantExtraStorage={handleGrantExtraStorage}
                    onResolveTicket={handleResolveTicket}
                    onUpdateStudioProvider={handleSelectStorageProvider}
                  />
                )}

                {/* 2. STUDIO ADMIN & MANAGERS WORKSPACE */}
                {(currentRole === Role.STUDIO_ADMIN || currentRole === Role.MANAGER) && (
                  <StudioAdminDashboard
                    currentRole={currentRole}
                    studio={activeStudioObject}
                    leads={leads}
                    events={events}
                    mediaFiles={mediaFiles}
                    payments={payments}
                    quotations={quotations}
                    team={team}
                    onAddLead={handleAddLead}
                    onUpdateLeadStatus={handleUpdateLeadStatus}
                    onDeleteLead={handleDeleteLead}
                    onAddEvent={handleAddEvent}
                    onDeleteEvent={handleDeleteEvent}
                    onUpdateEventStatus={handleUpdateEventStatus}
                    onAddQuotation={handleAddQuotation}
                    onUpdateQuoteStatus={handleUpdateQuoteStatus}
                    onAddPayment={handleAddPayment}
                    onUpdatePayment={handleUpdatePayment}
                    onUploadFile={handleUploadFile}
                    onRequestStorageConnect={handleRequestStorageConnect}
                    onSelectStorageProvider={handleSelectStorageProvider}
                    onTriggerAIScan={handleTriggerAIScan}
                    isScanning={isScanning}
                    onUpdateTeam={handleUpdateTeam}
                    onBulkDeleteFiles={handleBulkDeleteFiles}
                    onBulkMoveFiles={handleBulkMoveFiles}
                    onLogout={() => {
                      setIsLoggedIn(false);
                      setCurrentRole(Role.STUDIO_ADMIN);
                    }}
                  />
                )}

                {/* 3. STAFF / PHOTOGRAPHER PORTAL */}
                {currentRole === Role.PHOTOGRAPHER && (
                  <div className="space-y-6 animate-fade-in">
                    <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-base font-extrabold text-slate-950 font-sans tracking-tight">Photographer Hub</h2>
                        <p className="text-xs text-slate-800 mt-1 font-semibold">
                          View assigned events and upload RAW photos or videos. Uploaded assets are processed directly into folders through secure APIs.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setIsLoggedIn(false);
                          setCurrentRole(Role.STUDIO_ADMIN);
                        }}
                        className="px-5 py-3.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all hover:scale-102 active:scale-95 cursor-pointer shrink-0 shadow-3xs"
                        title="Log Out of Instance"
                      >
                        <LogOut className="w-4 h-4 text-rose-600" />
                        <span>Log Out</span>
                      </button>
                    </div>

                    <MediaBrowser
                      currentRole={currentRole}
                      studio={activeStudioObject}
                      activeEvent={events[0]} // pre-assign Udaipur weddings for convenience
                      events={events}
                      mediaFiles={mediaFiles}
                      onUploadFile={handleUploadFile}
                      onRequestStorageConnect={handleRequestStorageConnect}
                      onSelectStorageProvider={handleSelectStorageProvider}
                      onSelectEvent={() => {}}
                      onBulkDeleteFiles={handleBulkDeleteFiles}
                      onBulkMoveFiles={handleBulkMoveFiles}
                    />
                  </div>
                )}

                {/* 4. POST PRODUCTION EDITOR PORTAL */}
                {currentRole === Role.EDITOR && (
                  <div className="space-y-6 animate-fade-in">
                    <div className="bg-white border border-slate-200 p-6 rounded-3xl shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className="text-base font-extrabold text-slate-950 font-sans tracking-tight">Post Production Editor Hub</h2>
                        <p className="text-xs text-slate-800 mt-1 font-semibold">
                          Locate RAW directories, review blurry focal indicators automatically annotated by Neural indexing, and transfer edited final photographs.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setIsLoggedIn(false);
                          setCurrentRole(Role.STUDIO_ADMIN);
                        }}
                        className="px-5 py-3.5 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all hover:scale-102 active:scale-95 cursor-pointer shrink-0 shadow-3xs"
                        title="Log Out of Instance"
                      >
                        <LogOut className="w-4 h-4 text-rose-600" />
                        <span>Log Out</span>
                      </button>
                    </div>

                    <MediaBrowser
                      currentRole={currentRole}
                      studio={activeStudioObject}
                      activeEvent={events[0]}
                      events={events}
                      mediaFiles={mediaFiles}
                      onUploadFile={handleUploadFile}
                      onRequestStorageConnect={handleRequestStorageConnect}
                      onSelectStorageProvider={handleSelectStorageProvider}
                      onSelectEvent={() => {}}
                      onBulkDeleteFiles={handleBulkDeleteFiles}
                      onBulkMoveFiles={handleBulkMoveFiles}
                    />
                  </div>
                )}

                {/* 5. CLIENT GALLERY WORKSPACE */}
                {currentRole === Role.CLIENT && (
                  <ClientGallery
                    event={events.find(e => e.id === (clientContextEventId || "event-prewed")) || events[2]}
                    mediaFiles={mediaFiles}
                    onToggleFavorite={handleToggleFavorite}
                    onApproveAlbum={handleApproveAlbum}
                  />
                )}
              </>
            )}
          </main>

          {/* Studio Activity Audit History */}
          <footer className="pt-10 border-t border-slate-200 text-slate-500 space-y-4">
            <div className="flex justify-between items-center text-xs font-bold tracking-tight text-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="uppercase text-3xs font-extrabold tracking-wider text-slate-700 font-mono">SnapveX Action Log</span>
              </div>
              <span className="text-3xs font-mono font-bold bg-slate-100 border border-slate-200 text-slate-650 px-2.5 py-1 rounded-lg">
                Activity Status: Sync Active
              </span>
            </div>

            {/* Clean Activity Audit Logs list */}
            <div className="bg-slate-950 border border-slate-900 p-4 rounded-3xl font-mono text-[11px] text-slate-300 h-36 overflow-y-auto space-y-2.5 shadow-inner custom-scrollbar">
              {logs.map((log) => (
                <div key={log.id} className="flex flex-col md:flex-row md:items-center justify-start hover:bg-slate-900/60 p-1.5 rounded-xl transition-colors border-b border-slate-900 last:border-0 gap-2 md:gap-3">
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-slate-500 font-mono text-[10px] bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                      {log.timestamp}
                    </span>
                    <span className={`text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded border ${
                      log.role.includes("Super") 
                        ? "bg-rose-500/10 text-rose-400 border-rose-500/20" 
                        : "bg-indigo-500/10 text-indigo-300 border-indigo-500/20"
                    }`}>
                      {log.role}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1">
                    <span className="text-slate-100 font-bold">
                      {log.action}
                    </span>
                    <span className="text-slate-400 font-light hidden md:inline">—</span>
                    <span className="text-slate-400 font-light">
                      {log.details}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </footer>

          {/* Floating Glass Sandbox Control Deck / Quick Role and Studio Switcher */}
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4 pointer-events-auto">
            <div className="bg-slate-950/75 backdrop-blur-3xl border border-white/15 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-[0_20px_50px_rgba(6,182,212,0.3)] hover:border-white/25 transition-all">
              
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shadow-inner">
                  <Sliders className="w-4 h-4 text-cyan-400 animate-pulse" />
                </div>
                <div>
                  <span className="text-[10px] font-black tracking-widest text-cyan-300 uppercase block font-mono">
                    Snapvex Sandbox Companion
                  </span>
                  <span className="text-[9px] text-slate-400 font-mono">
                    Real-Time Role & Studio Simulator
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Role Toggler */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-mono text-slate-400 uppercase select-none">Simulate Role:</span>
                  <div className="flex bg-white/5 border border-white/10 rounded-lg p-0.5">
                    {[Role.SUPER_ADMIN, Role.STUDIO_ADMIN, Role.MANAGER, Role.CLIENT].map((roleOption) => (
                      <button
                        key={roleOption}
                        onClick={() => {
                          setCurrentRole(roleOption as Role);
                          // Auto configure some nice settings
                          if (roleOption === Role.CLIENT) {
                            setClientContextEventId("event-prewed");
                          }
                          setNotifications([`Sandbox switched simulator context to ${roleOption}`, ...notifications]);
                        }}
                        className={`px-2.5 py-1 text-[9px] font-mono font-bold uppercase rounded-md transition-all cursor-pointer ${
                          currentRole === roleOption 
                            ? "bg-cyan-400 text-slate-950 font-black shadow-md shadow-cyan-400/20" 
                            : "text-slate-400 hover:text-white"
                        }`}
                        title={`Switch view to ${roleOption}`}
                      >
                        {roleOption === Role.SUPER_ADMIN ? "S-Admin" : roleOption === Role.STUDIO_ADMIN ? "Owner" : roleOption === Role.MANAGER ? "Manager" : "Client"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      )}

      {/* Outgoing Email Dispatcher Toast */}
      {otpSent && (
        <div className="fixed top-24 right-4 z-[60] max-w-sm w-full bg-slate-900 text-white rounded-3xl p-5 shadow-2xl border border-slate-800 animate-fade-in divide-y divide-slate-800 space-y-3">
          <div className="flex items-center gap-3">
            <span className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
              emailSending 
                ? "bg-amber-500/10 text-amber-400 border-amber-500/20" 
                : isLiveSent 
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                : "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
            }`}>
              <Mail className="w-5 h-5" />
            </span>
            <div>
              <span className="text-[10px] font-black text-indigo-400 uppercase tracking-widest font-mono">Mail Service Status</span>
              <p className="text-4xs text-slate-400 block font-mono">
                {emailSending ? "Transmitting Code..." : isLiveSent ? "Live SMTP / Resend Dispatched" : "In-App Sandbox SMTP"}
              </p>
            </div>
          </div>
          <div className="pt-3 space-y-1.5 text-xs text-slate-300">
            {emailSending ? (
              <p className="text-2xs font-light leading-relaxed animate-pulse">
                Delivering highly secure authorization codes to your mailbox. Please hang tight...
              </p>
            ) : isLiveSent ? (
              <div className="space-y-2">
                <p className="text-2xs font-light leading-relaxed text-slate-300">
                  🎉 SnapveX successfully dispatched a real secure login OTP to your inbox. Please check:
                </p>
                <div className="p-2.5 bg-emerald-950/50 rounded-xl border border-emerald-500/20 font-mono text-center text-emerald-300 font-bold select-all">
                  {verifiedEmail}
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-2xs font-light leading-relaxed text-slate-400">
                  Secure OTP dispatched. Register a <code className="bg-slate-950 px-1 py-0.5 rounded text-indigo-300 font-bold">RESEND_API_KEY</code> in Secrets to test real email delivery.
                </p>
                <div className="p-2 bg-slate-950 rounded-xl border border-slate-800/80 font-mono text-center text-slate-300 select-all font-bold">
                  {verifiedEmail}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Dynamic Email / OTP Login verification simulator modal */}
      {otpSent && (
        <div className="fixed inset-0 bg-slate-950/85 backdrop-blur-xl flex items-center justify-center p-4 z-50">
          <div className="relative bg-slate-950/45 backdrop-blur-2xl border border-white/15 shadow-[0_35px_60px_-15px_rgba(3,0,15,0.7)] max-w-sm w-full rounded-2xl p-8 space-y-5 text-center overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-full" />
            
            <div className={`w-14 h-14 rounded-xl border flex items-center justify-center mx-auto shadow-md ${
              emailSending 
                ? "bg-amber-500/10 text-amber-400 border-amber-500/20" 
                : isLiveSent 
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                : "bg-cyan-500/10 text-cyan-350 border-cyan-500/20"
            }`}>
              <Shield className="w-7 h-7 text-cyan-450" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-display uppercase tracking-wider">Enter Verification Code</h3>
              <p className="text-slate-300 text-xs mt-2 leading-relaxed font-light">
                {emailSending 
                  ? "Verifying routes and dispatching secure keys..."
                  : <span>Credentials verified. Enter the OTP code dispatched to <span className="font-bold text-cyan-300">{verifiedEmail}</span> to connect.</span>
                }
              </p>
            </div>

            {/* Simulated loading state or secure info hides actual code */}
            {emailSending ? (
              <div className="p-5 bg-amber-500/5 border border-amber-500/15 rounded-xl space-y-2.5">
                <div className="w-5 h-5 border-2 border-amber-400/40 border-t-amber-400 rounded-full animate-spin mx-auto"></div>
                <span className="text-[10px] text-amber-400 uppercase font-black tracking-widest block font-mono font-bold">Sending secure OTP...</span>
              </div>
            ) : isLiveSent ? (
              <div className="p-4 bg-emerald-500/5 border border-emerald-500/15 rounded-xl space-y-2">
                <span className="text-[10px] text-emerald-400 uppercase font-black tracking-widest block font-mono font-bold">📬 SECURE EMAIL DISPATCHED</span>
                <span className="text-2xs text-slate-350 block leading-relaxed font-light">
                  Copy the code from your email inbox at <span className="font-semibold text-slate-200">{verifiedEmail}</span>.
                </span>
              </div>
            ) : (
              <div className="p-1 text-left">
                <div className="p-4 bg-white/[0.02] border border-white/10 rounded-xl space-y-2 text-left">
                  <span className="text-[9px] text-slate-400 uppercase font-black tracking-widest block font-mono">Sandbox Connection Status</span>
                  <p className="text-[11px] text-slate-300 font-light leading-relaxed">
                    OTP was dispatched. Register a <code className="bg-white/10 px-1.5 py-0.5 rounded text-cyan-300 font-bold font-mono">RESEND_API_KEY</code> or SMTP settings in Secrets to transmit real emails.
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-1.5 pt-1">
              <input
                type="text"
                maxLength={6}
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                placeholder="000 000"
                className="w-full bg-black/45 border border-white/10 rounded-xl py-3.5 text-center text-xl text-white focus:outline-none placeholder:text-slate-700 font-black tracking-[0.2em] focus:ring-1 focus:ring-cyan-400 transition-all font-mono"
              />
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setOtpSent(false)}
                 className="flex-1 py-3 border border-white/10 hover:bg-white/5 text-slate-300 hover:text-white font-bold text-xs uppercase tracking-widest rounded-xl cursor-pointer transition-colors font-mono"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleVerifyOTPCode}
                className="flex-1 py-3 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-white font-bold text-xs uppercase tracking-widest rounded-xl cursor-pointer shadow-lg active:scale-95 transition-all text-center flex items-center justify-center gap-1.5 font-mono"
              >
                {otpVerifying ? (
                  <>
                    <div className="w-3.5 h-3.5 mx-auto border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  </>
                ) : (
                  "Log In"
                )}
              </button>
            </div>

            {/* Resend button helper */}
            <div className="pt-2 text-center text-xs">
              <p className="text-slate-400 font-light text-[11px] font-mono">
                Did not receive code / token expired?
              </p>
              <button
                type="button"
                onClick={() => handleEmailOTPRegistration(verifiedEmail, tempRegisterName ? true : false, tempRegisterName)}
                className="mt-1 text-xs text-cyan-400 hover:text-cyan-300 underline font-semibold focus:outline-none cursor-pointer font-mono"
              >
                {emailSending ? "Sending code..." : "➡️ Request New OTP Code"}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
