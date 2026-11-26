import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  getStoredEnquiries,
  updateEnquiryStatus,
  resetToDemoData,
  deleteEnquiry
} from '../utils/storage';
import { REEL_CATEGORIES } from '../data';
import {
  LayoutDashboard,
  MessageSquare,
  RefreshCw,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  UserCheck,
  ShieldAlert,
  Calendar,
  MapPin,
  ExternalLink,
  Trash2,
  AlertTriangle
} from 'lucide-react';

export default function DashboardPage({ navigateTo }) {
  const [enquiries, setEnquiries] = useState([]);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeReelTab, setActiveReelTab] = useState('cars');
  const [showResetModal, setShowResetModal] = useState(false);
  const [feedbackNotice, setFeedbackNotice] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const data = getStoredEnquiries();
    setEnquiries(data);
  };

  const handleStatusChange = (id, newStatus) => {
    const updated = updateEnquiryStatus(id, newStatus);
    setEnquiries(updated);
    showNotice(`Status updated to "${newStatus}"`);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this enquiry record?')) {
      const updated = deleteEnquiry(id);
      setEnquiries(updated);
      showNotice('Enquiry deleted');
    }
  };

  const handleConfirmReset = () => {
    const reset = resetToDemoData();
    setEnquiries(reset);
    setShowResetModal(false);
    showNotice('Demo data restored successfully');
  };

  const showNotice = (msg) => {
    setFeedbackNotice(msg);
    setTimeout(() => setFeedbackNotice(null), 3000);
  };

  // Metrics
  const totalCount = enquiries.length;
  const newCount = enquiries.filter((e) => e.status === 'New').length;
  const contactedCount = enquiries.filter((e) => e.status === 'Contacted').length;
  const bookedCount = enquiries.filter((e) => e.status === 'Booked').length;
  const lostCount = enquiries.filter((e) => e.status === 'Lost').length;

  const filteredEnquiries = enquiries.filter((item) => {
    if (categoryFilter !== 'All') {
      const matchesCategory =
        (categoryFilter === 'Cars' && item.service.toLowerCase().includes('car')) ||
        (categoryFilter === 'Events' && item.service.toLowerCase().includes('event')) ||
        (categoryFilter === 'Business' && (item.service.toLowerCase().includes('business') || item.service.toLowerCase().includes('brand')));
      if (!matchesCategory) return false;
    }

    if (statusFilter !== 'All' && item.status !== statusFilter) {
      return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchLoc = item.location.toLowerCase().includes(q);
      const matchPhone = item.phone.toLowerCase().includes(q);
      const matchNotes = (item.notes || '').toLowerCase().includes(q);
      if (!matchName && !matchLoc && !matchPhone && !matchNotes) return false;
    }

    return true;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'New':
        return 'bg-amber-light text-amber-hover border-amber-border';
      case 'Contacted':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Booked':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Lost':
        return 'bg-neutral-100 text-neutral-600 border-neutral-300';
      default:
        return 'bg-neutral-100 text-neutral-600 border-neutral-300';
    }
  };

  const openWhatsAppReply = (enquiry) => {
    const clientPhone = (enquiry.phone || '').replace(/[^0-9]/g, '');
    const cleanNumber = clientPhone.startsWith('91') ? clientPhone : `91${clientPhone}`;
    const replyText = `Hi ${enquiry.name}! Thank you for reaching out to Loveshoot regarding your "${enquiry.service}" shoot on ${enquiry.date} at ${enquiry.location}. I'm reviewing your details now and would love to confirm your slot.`;
    const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(replyText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const activeReels = REEL_CATEGORIES.find((c) => c.id === activeReelTab) || REEL_CATEGORIES[0];

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      <Navbar currentRoute="dashboard" navigateTo={navigateTo} />

      <main className="flex-1 max-w-[1600px] w-full mx-auto px-6 sm:px-10 lg:px-16 py-10 sm:py-16">
        {/* Top Header & Demo Disclaimer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-border mb-10">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="bg-ink text-white text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                Owner View (Demo)
              </span>
              <span className="text-sm text-ink-subtle font-medium">Loveshoot Lead Management</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-ink mt-3">
              Shoot Enquiries &amp; Pipeline
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowResetModal(true)}
              className="inline-flex items-center gap-2 bg-white hover:bg-neutral-50 text-ink border border-border px-4 py-2.5 rounded-md text-xs sm:text-sm font-bold shadow-subtle transition-colors"
              title="Reset enquiries back to default sample records"
            >
              <RefreshCw className="w-4 h-4 text-ink-muted" />
              <span>Reset Demo Data</span>
            </button>

            <button
              onClick={() => navigateTo('home')}
              className="inline-flex items-center gap-2 bg-ink hover:bg-black text-white px-5 py-2.5 rounded-md text-xs sm:text-sm font-bold shadow-card transition-colors"
            >
              <span>View Live Website</span>
              <ExternalLink className="w-4 h-4 text-amber" />
            </button>
          </div>
        </div>

        {/* Visible Demo-Only Notice Box */}
        <div className="mb-10 p-6 rounded-lg bg-white border border-border shadow-subtle flex items-start gap-4">
          <ShieldAlert className="w-6 h-6 text-amber shrink-0 mt-0.5" />
          <div className="text-sm text-ink-muted space-y-1.5 leading-relaxed">
            <p className="font-bold text-ink text-base">
              Demonstration &amp; Prototyping Mode Only
            </p>
            <p>
              This owner view runs purely client-side using browser <code className="font-mono text-ink bg-neutral-100 px-1.5 py-0.5 rounded font-bold">localStorage</code>. It does not authenticate users, encrypt sensitive data, or connect to an external server. Status edits and new booking submissions persist automatically across browser reloads on this machine.
            </p>
          </div>
        </div>

        {/* Real-time Notice banner */}
        {feedbackNotice && (
          <div className="mb-8 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold rounded-lg flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{feedbackNotice}</span>
          </div>
        )}

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white border border-border rounded-lg p-6 sm:p-7 shadow-subtle">
            <div className="flex items-center justify-between text-sm text-ink-muted font-medium">
              <span>Total Enquiries</span>
              <LayoutDashboard className="w-5 h-5 text-ink-subtle" />
            </div>
            <div className="text-3xl sm:text-5xl font-black text-ink mt-3">
              {totalCount}
            </div>
            <span className="text-xs text-ink-subtle mt-1.5 block font-medium">All recorded leads</span>
          </div>

          <div className="bg-white border border-border rounded-lg p-6 sm:p-7 shadow-subtle">
            <div className="flex items-center justify-between text-sm text-amber-hover font-bold">
              <span>New Leads</span>
              <Clock className="w-5 h-5 text-amber" />
            </div>
            <div className="text-3xl sm:text-5xl font-black text-ink mt-3">
              {newCount}
            </div>
            <span className="text-xs text-ink-subtle mt-1.5 block font-medium">Awaiting response</span>
          </div>

          <div className="bg-white border border-border rounded-lg p-6 sm:p-7 shadow-subtle">
            <div className="flex items-center justify-between text-sm text-blue-700 font-bold">
              <span>Contacted</span>
              <MessageSquare className="w-5 h-5 text-blue-600" />
            </div>
            <div className="text-3xl sm:text-5xl font-black text-ink mt-3">
              {contactedCount}
            </div>
            <span className="text-xs text-ink-subtle mt-1.5 block font-medium">In conversation</span>
          </div>

          <div className="bg-white border border-border rounded-lg p-6 sm:p-7 shadow-subtle">
            <div className="flex items-center justify-between text-sm text-emerald-700 font-bold">
              <span>Booked Shoots</span>
              <UserCheck className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="text-3xl sm:text-5xl font-black text-ink mt-3">
              {bookedCount}
            </div>
            <span className="text-xs text-ink-subtle mt-1.5 block font-medium">
              Confirmed ({lostCount} archived as lost)
            </span>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white border border-border rounded-lg p-6 shadow-subtle mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6">
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <span className="text-xs sm:text-sm font-bold text-ink-muted uppercase mr-2 flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-amber" />
              <span>Category:</span>
            </span>
            {['All', 'Cars', 'Events', 'Business'].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  categoryFilter === cat
                    ? 'bg-ink text-white shadow-subtle'
                    : 'bg-canvas text-ink-muted hover:text-ink border border-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Status & Search */}
          <div className="flex items-center gap-4 flex-1 md:max-w-lg justify-end">
            <div className="relative w-full max-w-sm">
              <Search className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search name, phone, location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-canvas border border-border rounded-md text-sm text-ink focus:outline-none focus:border-ink"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-subtle hover:text-ink text-sm font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3.5 py-2.5 bg-canvas border border-border rounded-md text-xs sm:text-sm font-semibold text-ink focus:outline-none focus:border-ink shrink-0"
            >
              <option value="All">All Statuses</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Booked">Booked</option>
              <option value="Lost">Lost</option>
            </select>
          </div>
        </div>

        {/* Enquiries List Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-4 text-sm text-ink-muted font-medium">
            <span>
              Showing <strong className="text-ink font-bold">{filteredEnquiries.length}</strong> of {totalCount} records
            </span>
            {(categoryFilter !== 'All' || statusFilter !== 'All' || searchQuery) && (
              <button
                onClick={() => {
                  setCategoryFilter('All');
                  setStatusFilter('All');
                  setSearchQuery('');
                }}
                className="text-amber-hover font-bold hover:underline"
              >
                Clear Filters
              </button>
            )}
          </div>

          {filteredEnquiries.length === 0 ? (
            <div className="bg-white border border-border rounded-lg p-16 text-center shadow-subtle">
              <LayoutDashboard className="w-12 h-12 text-ink-subtle mx-auto mb-4" />
              <h3 className="text-base font-bold text-ink">No matching enquiries found</h3>
              <p className="text-sm text-ink-muted mt-2 max-w-sm mx-auto">
                Try clearing your search query or switching categories.
              </p>
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden md:block bg-white border border-border rounded-lg shadow-subtle overflow-hidden">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-canvas/80 border-b border-border text-ink-muted font-bold uppercase tracking-wider text-xs">
                      <th className="py-4 px-6">Client</th>
                      <th className="py-4 px-6">Vertical</th>
                      <th className="py-4 px-6">Date &amp; Location</th>
                      <th className="py-4 px-6">Budget</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/80">
                    {filteredEnquiries.map((enq) => (
                      <tr key={enq.id} className="hover:bg-neutral-50/70 transition-colors">
                        <td className="py-5 px-6">
                          <div className="font-bold text-ink text-base">{enq.name}</div>
                          <div className="text-xs sm:text-sm text-ink-muted mt-0.5 font-mono">
                            +{enq.phone}
                          </div>
                          {enq.notes && (
                            <div className="text-xs text-ink-subtle mt-1.5 max-w-md line-clamp-1 italic">
                              "{enq.notes}"
                            </div>
                          )}
                        </td>

                        <td className="py-5 px-6 font-semibold text-ink">
                          {enq.service}
                        </td>

                        <td className="py-5 px-6">
                          <div className="flex items-center gap-1.5 text-ink font-semibold">
                            <Calendar className="w-4 h-4 text-amber" />
                            <span>{enq.date}</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-ink-muted mt-1">
                            <MapPin className="w-3.5 h-3.5 text-ink-subtle" />
                            <span className="truncate max-w-[200px]">{enq.location}</span>
                          </div>
                        </td>

                        <td className="py-5 px-6 text-ink font-bold">
                          {enq.budget}
                        </td>

                        <td className="py-5 px-6">
                          <select
                            value={enq.status}
                            onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                            className={`px-3 py-1.5 rounded-md text-xs font-bold border cursor-pointer focus:outline-none ${getStatusBadge(
                              enq.status
                            )}`}
                          >
                            <option value="New">New</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Booked">Booked</option>
                            <option value="Lost">Lost</option>
                          </select>
                        </td>

                        <td className="py-5 px-6 text-right">
                          <div className="flex items-center justify-end gap-3">
                            <button
                              onClick={() => openWhatsAppReply(enq)}
                              className="inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-md text-xs font-bold transition-colors"
                              title="Send prefilled WhatsApp reply to client"
                            >
                              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                              <span>WhatsApp</span>
                            </button>

                            <button
                              onClick={() => handleDelete(enq.id)}
                              className="p-1.5 text-ink-subtle hover:text-red-600 rounded-md transition-colors"
                              title="Delete enquiry"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Card View */}
              <div className="block md:hidden space-y-4">
                {filteredEnquiries.map((enq) => (
                  <div
                    key={enq.id}
                    className="bg-white border border-border rounded-lg p-5 shadow-subtle space-y-4"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-ink text-base">{enq.name}</h4>
                        <span className="text-xs text-ink-muted font-mono">+{enq.phone}</span>
                      </div>
                      <select
                        value={enq.status}
                        onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                        className={`px-3 py-1.5 rounded-md text-xs font-bold border ${getStatusBadge(
                          enq.status
                        )}`}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Booked">Booked</option>
                        <option value="Lost">Lost</option>
                      </select>
                    </div>

                    <div className="text-sm space-y-1.5 text-ink-muted pt-2 border-t border-border/80">
                      <div>
                        <strong className="text-ink">Service:</strong> {enq.service}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-amber" />
                        <span>{enq.date}</span>
                        <span className="text-border-dark">•</span>
                        <MapPin className="w-4 h-4 text-ink-subtle" />
                        <span className="truncate">{enq.location}</span>
                      </div>
                      <div>
                        <strong className="text-ink">Budget:</strong> {enq.budget}
                      </div>
                      {enq.notes && (
                        <div className="text-xs text-ink-subtle italic bg-canvas p-3 rounded-md border border-border/70 mt-2">
                          "{enq.notes}"
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-border flex items-center justify-between">
                      <button
                        onClick={() => handleDelete(enq.id)}
                        className="text-xs text-red-600 hover:text-red-800 flex items-center gap-1 font-semibold"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>

                      <button
                        onClick={() => openWhatsAppReply(enq)}
                        className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-2 rounded-md text-xs font-bold"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Reply on WhatsApp</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Reels by Category Section */}
        <div className="pt-10 border-t border-border">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-3 border-b border-border gap-2">
            <div>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber">Portfolio Assets</span>
              <h2 className="text-2xl font-black text-ink">Reels by Category Preview</h2>
            </div>
            <p className="text-xs sm:text-sm text-ink-muted">
              Synced with <code className="text-ink font-mono bg-white px-1.5 py-0.5 rounded font-bold">src/data.js</code>
            </p>
          </div>

          <div className="flex items-center gap-3 mb-8">
            {REEL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveReelTab(cat.id)}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-colors ${
                  activeReelTab === cat.id
                    ? 'bg-ink text-white shadow-subtle'
                    : 'bg-white text-ink-muted border border-border hover:text-ink'
                }`}
              >
                {cat.label} ({cat.reels.length})
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {activeReels.reels.map((reel) => (
              <div key={reel.id} className="bg-white border border-border rounded-lg overflow-hidden shadow-subtle p-4">
                <div className="aspect-[9/12] w-full bg-neutral-900 rounded-md overflow-hidden relative mb-3">
                  <img
                    src={reel.thumbnail}
                    alt={reel.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded font-mono">
                    {reel.duration}
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded">
                    {reel.views} views
                  </div>
                </div>
                <h4 className="text-sm font-bold text-ink truncate">{reel.title}</h4>
                <p className="text-xs text-ink-muted truncate mt-0.5">{reel.client}</p>
                <div className="mt-3 pt-2.5 border-t border-border flex items-center justify-between">
                  <span className="text-xs text-ink-subtle font-medium">{reel.date}</span>
                  <a
                    href={reel.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-ink hover:text-amber flex items-center gap-1"
                  >
                    <span>Inspect</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Reset Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
          <div className="bg-white rounded-lg max-w-md w-full border border-border shadow-card p-8">
            <div className="flex items-center gap-3.5 mb-5">
              <div className="w-12 h-12 rounded-full bg-amber-light border border-amber-border flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6 text-amber" />
              </div>
              <div>
                <h3 className="text-base font-bold text-ink">Reset Demo Data?</h3>
                <p className="text-xs text-ink-muted mt-0.5">
                  This will reload the initial 7 sample enquiries.
                </p>
              </div>
            </div>

            <p className="text-sm text-ink-muted mb-8 leading-relaxed">
              Any custom enquiries you created during this session will be replaced by the default demo records.
            </p>

            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setShowResetModal(false)}
                className="px-4 py-2.5 text-xs sm:text-sm font-bold text-ink-muted border border-border rounded-md hover:text-ink transition-colors bg-white"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmReset}
                className="px-5 py-2.5 text-xs sm:text-sm font-bold bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors shadow-subtle"
              >
                Yes, Reset Data
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
