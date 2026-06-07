import React, { useState, useEffect } from 'react';
import { 
  Users, 
  MessageSquare, 
  Image as ImageIcon, 
  LogOut, 
  Save, 
  Trash2, 
  Upload, 
  Globe, 
  FileText,
  User
} from 'lucide-react';

interface AdminDashboardProps {
  supabase: any;
}

type Tab = 'leads' | 'whatsapp_socials' | 'hero';

export default function AdminDashboard({ supabase }: AdminDashboardProps) {
  const [session, setSession] = useState<any>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Dashboard states
  const [activeTab, setActiveTab] = useState<Tab>('leads');
  const [leads, setLeads] = useState<any[]>([]);
  const [settingsDraft, setSettingsDraft] = useState<any>({
    whatsapp_number: '',
    whatsapp_message: '',
    whatsapp_avatar_url: '',
    instagram_url: '',
    facebook_url: '',
    linkedin_url: '',
    youtube_url: '',
    twitter_url: '',
    hero_bg_desktop: '',
    hero_bg_mobile: '',
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  // Authentication observer
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }: any) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: any, session: any) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  // Load data once authenticated
  useEffect(() => {
    if (session) {
      loadLeads();
      loadSettings();
    }
  }, [session]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setAuthError(error.message);
      }
    } catch (err: any) {
      setAuthError('An unexpected error occurred.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    window.location.assign('/');
  };

  const loadLeads = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('hm_truckers_leads')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) {
        setLeads(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('hm_truckers_settings')
        .select('*')
        .eq('id', 1)
        .maybeSingle();
      if (!error && data) {
        setSettingsDraft(data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (leadId: string, status: string) => {
    try {
      const { error } = await supabase
        .from('hm_truckers_leads')
        .update({ status })
        .eq('id', leadId);
      
      if (!error) {
        setLeads((prev) =>
          prev.map((l) => (l.id === leadId ? { ...l, status } : l))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!confirm('Are you sure you want to delete this lead?')) return;
    try {
      const { error } = await supabase
        .from('hm_truckers_leads')
        .delete()
        .eq('id', leadId);
      
      if (!error) {
        setLeads((prev) => prev.filter((l) => l.id !== leadId));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from('hm_truckers_settings')
        .upsert({
          id: 1,
          ...settingsDraft,
          updated_at: new Date().toISOString(),
        });

      if (error) {
        alert('Failed to save settings: ' + error.message);
      } else {
        alert('Settings successfully updated!');
      }
    } catch (err: any) {
      alert('Error saving settings: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>, 
    field: 'whatsapp_avatar_url' | 'hero_bg_desktop' | 'hero_bg_mobile'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64 = reader.result as string;
      setUploadingField(field);
      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ file: base64, filename: file.name }),
        });
        const data = await res.json();
        if (data.ok) {
          setSettingsDraft((prev: any) => ({ ...prev, [field]: data.url }));
        } else {
          alert('Upload failed: ' + data.error);
        }
      } catch (err) {
        alert('Upload failed');
      } finally {
        setUploadingField(null);
      }
    };
  };

  // Login Screen
  if (!session) {
    return (
      <div className="bg-[#050505] min-h-screen text-white flex items-center justify-center font-poppins px-4">
        <div className="w-full max-w-md bg-[#0F0F0F] border border-white/10 rounded-[30px] p-8 md:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#D50000]"></div>
          
          <div className="text-center mb-8">
            <h2 className="text-3xl font-black tracking-tight text-white mb-2 uppercase">
              HM <span className="text-[#D50000]">Truckers</span>
            </h2>
            <p className="text-[#AAAAAA] text-sm font-medium">Administrative Sign In</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                className="w-full bg-[#151515] border border-white/10 rounded-xl p-4 text-white focus:border-[#D50000] focus:ring-1 focus:ring-[#D50000] transition-all outline-none placeholder:text-white/30 text-sm"
                placeholder="admin@hmtruckers.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={authLoading}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                Password
              </label>
              <input
                type="password"
                required
                className="w-full bg-[#151515] border border-white/10 rounded-xl p-4 text-white focus:border-[#D50000] focus:ring-1 focus:ring-[#D50000] transition-all outline-none placeholder:text-white/30 text-sm"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={authLoading}
              />
            </div>

            {authError && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-200 text-xs py-3 px-4 rounded-xl">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full bg-[#D50000] hover:bg-[#FF1E1E] text-white py-4 rounded-xl font-bold text-sm transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg flex items-center justify-center cursor-pointer"
            >
              {authLoading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard Screen
  return (
    <div className="bg-[#050505] min-h-screen text-white font-poppins flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-[#090909] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between flex-shrink-0">
        <div>
          {/* Logo */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <a href="/" className="text-xl font-black uppercase tracking-tight text-white">
              HM <span className="text-[#D50000]">Truckers</span>
            </a>
            <span className="text-[10px] bg-white/5 border border-white/10 text-white/60 px-2 py-0.5 rounded-full font-semibold uppercase">
              Admin
            </span>
          </div>

          {/* Nav Items */}
          <nav className="p-4 space-y-2">
            <button
              onClick={() => setActiveTab('leads')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'leads' 
                  ? 'bg-[#D50000] text-white shadow-lg shadow-[#D50000]/10' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Leads Management</span>
            </button>

            <button
              onClick={() => setActiveTab('whatsapp_socials')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'whatsapp_socials' 
                  ? 'bg-[#D50000] text-white shadow-lg shadow-[#D50000]/10' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp & Socials</span>
            </button>

            <button
              onClick={() => setActiveTab('hero')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'hero' 
                  ? 'bg-[#D50000] text-white shadow-lg shadow-[#D50000]/10' 
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
              <span>Hero Background</span>
            </button>
          </nav>
        </div>

        {/* User / Sign Out */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-4 py-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <User className="w-4 h-4 text-white/70" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-white truncate">{session.user.email}</p>
              <p className="text-[10px] text-white/40 truncate">Administrator</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-400 hover:text-red-200 hover:bg-red-500/10 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-6 md:p-10 lg:p-12 overflow-y-auto max-w-6xl">
        {/* Tab 1: Leads */}
        {activeTab === 'leads' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-black uppercase text-white">Leads Management</h1>
                <p className="text-[#AAAAAA] text-sm mt-1">Review, track status, and dispatch incoming requests.</p>
              </div>
              <button 
                onClick={loadLeads}
                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-4 py-2 rounded-xl text-xs font-bold cursor-pointer transition-all"
              >
                Refresh Data
              </button>
            </div>

            {loading ? (
              <div className="bg-[#0F0F0F] border border-white/10 rounded-2xl p-12 text-center text-white/50">
                Loading inquiries...
              </div>
            ) : leads.length === 0 ? (
              <div className="bg-[#0F0F0F] border border-white/10 rounded-2xl p-12 text-center text-white/40">
                No leads found. Submitted inquiries will display here.
              </div>
            ) : (
              <div className="bg-[#0F0F0F] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-white/5 text-white/50 text-[11px] font-bold uppercase tracking-wider border-b border-white/10">
                        <th className="p-4 pl-6">Date</th>
                        <th className="p-4">Name</th>
                        <th className="p-4">Email</th>
                        <th className="p-4">Phone</th>
                        <th className="p-4">Inquiry / Details</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 pr-6 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm divide-y divide-white/5">
                      {leads.map((l) => (
                        <tr key={l.id} className="hover:bg-white/[0.01] transition-colors">
                          <td className="p-4 pl-6 text-white/60 text-xs whitespace-nowrap">
                            {new Date(l.created_at).toLocaleDateString(undefined, {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </td>
                          <td className="p-4 font-bold text-white whitespace-nowrap">
                            {l.first_name} {l.last_name}
                          </td>
                          <td className="p-4 text-white/80">
                            <a href={`mailto:${l.email}`} className="hover:text-[#D50000] transition-colors">
                              {l.email}
                            </a>
                          </td>
                          <td className="p-4 text-white/80 whitespace-nowrap">
                            {l.phone || 'N/A'}
                          </td>
                          <td className="p-4 text-white/60 max-w-[280px] break-words">
                            {l.message || 'N/A'}
                          </td>
                          <td className="p-4">
                            <select
                              value={l.status || 'new'}
                              onChange={(e) => handleStatusChange(l.id, e.target.value)}
                              className={`rounded-lg py-1.5 px-3 border outline-none text-xs font-semibold select-none ${
                                l.status === 'new' 
                                  ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                                  : l.status === 'contacted'
                                    ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400'
                                    : l.status === 'qualified'
                                      ? 'bg-green-500/10 border-green-500/20 text-green-400'
                                      : 'bg-white/5 border-white/10 text-white/60'
                              }`}
                            >
                              <option value="new" className="bg-[#0F0F0F]">New</option>
                              <option value="contacted" className="bg-[#0F0F0F]">Contacted</option>
                              <option value="qualified" className="bg-[#0F0F0F]">Qualified</option>
                              <option value="archived" className="bg-[#0F0F0F]">Archived</option>
                            </select>
                          </td>
                          <td className="p-4 pr-6 text-right whitespace-nowrap">
                            <button
                              onClick={() => handleDeleteLead(l.id)}
                              className="text-white/40 hover:text-red-400 p-2 rounded-lg hover:bg-white/5 transition-all cursor-pointer inline-flex items-center"
                              title="Delete Lead"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: WhatsApp & Socials */}
        {activeTab === 'whatsapp_socials' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-black uppercase text-white">WhatsApp & Social Links</h1>
              <p className="text-[#AAAAAA] text-sm mt-1">Configure widget contacts and global social profiles.</p>
            </div>

            <div className="bg-[#0F0F0F] border border-white/10 rounded-2xl p-6 md:p-8 space-y-6">
              {/* WhatsApp Widget Section */}
              <div className="border-b border-white/10 pb-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                  <MessageSquare className="w-5 h-5 text-[#25D366]" />
                  <span>WhatsApp Widget Configuration</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                      WhatsApp Number
                    </label>
                    <input
                      type="text"
                      className="w-full bg-[#151515] border border-white/10 rounded-xl p-4 text-white focus:border-[#D50000] focus:ring-1 focus:ring-[#D50000] transition-all outline-none placeholder:text-white/30 text-sm"
                      placeholder="+923076336317"
                      value={settingsDraft.whatsapp_number || ''}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, whatsapp_number: e.target.value })}
                    />
                    <p className="text-[10px] text-white/40 mt-1.5">Include country code without any spaces or brackets.</p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                      Pre-filled Chat Message
                    </label>
                    <input
                      type="text"
                      className="w-full bg-[#151515] border border-white/10 rounded-xl p-4 text-white focus:border-[#D50000] focus:ring-1 focus:ring-[#D50000] transition-all outline-none placeholder:text-white/30 text-sm"
                      placeholder="Hi, I want to learn more about your services"
                      value={settingsDraft.whatsapp_message || ''}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, whatsapp_message: e.target.value })}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                      Widget Profile Avatar Image
                    </label>
                    <div className="flex items-center gap-4">
                      {settingsDraft.whatsapp_avatar_url ? (
                        <img
                          src={settingsDraft.whatsapp_avatar_url}
                          alt="Avatar Preview"
                          className="w-16 h-16 rounded-full object-cover border border-white/10 bg-white/5"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs text-white/30">
                          No Img
                        </div>
                      )}
                      
                      <div className="relative">
                        <input
                          type="file"
                          accept="image/*"
                          id="avatar-file"
                          className="hidden"
                          onChange={(e) => handleFileChange(e, 'whatsapp_avatar_url')}
                          disabled={uploadingField !== null}
                        />
                        <label
                          htmlFor="avatar-file"
                          className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 cursor-pointer transition-all"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>{uploadingField === 'whatsapp_avatar_url' ? 'Uploading...' : 'Upload Image'}</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media Links Section */}
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
                  <Globe className="w-5 h-5 text-[#D50000]" />
                  <span>Social Media URLs</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                      Instagram URL
                    </label>
                    <input
                      type="url"
                      className="w-full bg-[#151515] border border-white/10 rounded-xl p-4 text-white focus:border-[#D50000] focus:ring-1 focus:ring-[#D50000] transition-all outline-none placeholder:text-white/30 text-sm"
                      placeholder="https://instagram.com/profile"
                      value={settingsDraft.instagram_url || ''}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, instagram_url: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                      Facebook URL
                    </label>
                    <input
                      type="url"
                      className="w-full bg-[#151515] border border-white/10 rounded-xl p-4 text-white focus:border-[#D50000] focus:ring-1 focus:ring-[#D50000] transition-all outline-none placeholder:text-white/30 text-sm"
                      placeholder="https://facebook.com/page"
                      value={settingsDraft.facebook_url || ''}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, facebook_url: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                      LinkedIn URL
                    </label>
                    <input
                      type="url"
                      className="w-full bg-[#151515] border border-white/10 rounded-xl p-4 text-white focus:border-[#D50000] focus:ring-1 focus:ring-[#D50000] transition-all outline-none placeholder:text-white/30 text-sm"
                      placeholder="https://linkedin.com/company"
                      value={settingsDraft.linkedin_url || ''}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, linkedin_url: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                      YouTube URL
                    </label>
                    <input
                      type="url"
                      className="w-full bg-[#151515] border border-white/10 rounded-xl p-4 text-white focus:border-[#D50000] focus:ring-1 focus:ring-[#D50000] transition-all outline-none placeholder:text-white/30 text-sm"
                      placeholder="https://youtube.com/channel"
                      value={settingsDraft.youtube_url || ''}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, youtube_url: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                      Twitter / X URL
                    </label>
                    <input
                      type="url"
                      className="w-full bg-[#151515] border border-white/10 rounded-xl p-4 text-white focus:border-[#D50000] focus:ring-1 focus:ring-[#D50000] transition-all outline-none placeholder:text-white/30 text-sm"
                      placeholder="https://x.com/profile"
                      value={settingsDraft.twitter_url || ''}
                      onChange={(e) => setSettingsDraft({ ...settingsDraft, twitter_url: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-white/10 flex justify-end">
                <button
                  onClick={handleSaveSettings}
                  disabled={saving}
                  className="bg-[#D50000] hover:bg-[#FF1E1E] text-white py-3 px-6 rounded-xl font-bold text-sm transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? 'Saving...' : 'Save Settings'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Hero Background */}
        {activeTab === 'hero' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-black uppercase text-white">Hero Section Background</h1>
              <p className="text-[#AAAAAA] text-sm mt-1">Upload and configure specific hero background images for Desktop and Mobile.</p>
            </div>

            <div className="bg-[#0F0F0F] border border-white/10 rounded-2xl p-6 md:p-8 space-y-8">
              {/* Desktop background */}
              <div>
                <h3 className="text-base font-bold text-white uppercase tracking-wider mb-3">Desktop Background</h3>
                <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 items-start">
                  <div>
                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                      Current Desktop URL
                    </label>
                    <input
                      type="text"
                      readOnly
                      className="w-full bg-[#151515]/50 border border-white/5 rounded-xl p-3 text-white/50 text-xs select-all outline-none"
                      value={settingsDraft.hero_bg_desktop || ''}
                    />
                    <div className="mt-4">
                      <input
                        type="file"
                        accept="image/*"
                        id="hero-desktop-file"
                        className="hidden"
                        onChange={(e) => handleFileChange(e, 'hero_bg_desktop')}
                        disabled={uploadingField !== null}
                      />
                      <label
                        htmlFor="hero-desktop-file"
                        className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
                      >
                        <Upload className="w-4 h-4" />
                        <span>{uploadingField === 'hero_bg_desktop' ? 'Uploading...' : 'Upload New Desktop Bg'}</span>
                      </label>
                    </div>
                  </div>

                  <div className="border border-white/10 bg-black/40 rounded-2xl overflow-hidden relative aspect-video flex items-center justify-center">
                    {settingsDraft.hero_bg_desktop ? (
                      <img
                        src={settingsDraft.hero_bg_desktop}
                        alt="Desktop Background Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-white/30 text-xs">No background configured</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Mobile background */}
              <div className="border-t border-white/10 pt-8">
                <h3 className="text-base font-bold text-white uppercase tracking-wider mb-3">Mobile Background</h3>
                <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 items-start">
                  <div>
                    <label className="block text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">
                      Current Mobile URL
                    </label>
                    <input
                      type="text"
                      readOnly
                      className="w-full bg-[#151515]/50 border border-white/5 rounded-xl p-3 text-white/50 text-xs select-all outline-none"
                      value={settingsDraft.hero_bg_mobile || ''}
                    />
                    <div className="mt-4">
                      <input
                        type="file"
                        accept="image/*"
                        id="hero-mobile-file"
                        className="hidden"
                        onChange={(e) => handleFileChange(e, 'hero_bg_mobile')}
                        disabled={uploadingField !== null}
                      />
                      <label
                        htmlFor="hero-mobile-file"
                        className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
                      >
                        <Upload className="w-4 h-4" />
                        <span>{uploadingField === 'hero_bg_mobile' ? 'Uploading...' : 'Upload New Mobile Bg'}</span>
                      </label>
                    </div>
                  </div>

                  <div className="border border-white/10 bg-black/40 rounded-2xl overflow-hidden relative max-w-[240px] aspect-[9/16] mx-auto flex items-center justify-center">
                    {settingsDraft.hero_bg_mobile ? (
                      <img
                        src={settingsDraft.hero_bg_mobile}
                        alt="Mobile Background Preview"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-white/30 text-xs">No background configured</div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-white/10 flex justify-end">
                <button
                  onClick={handleSaveSettings}
                  disabled={saving}
                  className="bg-[#D50000] hover:bg-[#FF1E1E] text-white py-3 px-6 rounded-xl font-bold text-sm transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>{saving ? 'Saving...' : 'Save Settings'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
