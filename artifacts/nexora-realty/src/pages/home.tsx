import React, { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { 
  Menu, X, CheckCircle2, Layout, Smartphone, Calendar, 
  Users, BarChart3, MessageSquare, Megaphone, Video, 
  MapPin, Check, Building2, Building, Home as HomeIcon,
  ChevronRight, Facebook, Instagram, Phone, MousePointer2
} from "lucide-react";
import { SiWhatsapp, SiViber, SiTiktok, SiFacebook, SiInstagram } from "react-icons/si";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Features", href: "#features-grid" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Templates", href: "#templates" },
    { name: "Who It's For", href: "#who" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans">
      {/* 1. Sticky Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-background/90 backdrop-blur-md z-50 border-b border-border/40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <span className="font-serif text-2xl font-bold text-foreground">Nexora</span>
              <span className="font-serif text-2xl font-bold text-primary">RealtyOS</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 shadow-sm">
                Book a Demo
              </Button>
            </div>

            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-foreground p-2"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background border-b border-border">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-3 text-base font-medium text-foreground hover:bg-secondary rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 px-3">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full">
                  Book a Demo
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      <main className="pt-20">
        
        {/* 2. Hero Section */}
        <section className="relative pt-16 pb-24 lg:pt-32 lg:pb-40 overflow-hidden bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <FadeIn>
              <div className="flex flex-wrap justify-center gap-3 mb-8">
                {["Setup in 30 Minutes", "Built for Nepali Real Estate", "Listings, Leads & Deals in One Dashboard", "Social Media & Videos from One Entry Point"].map(badge => (
                  <span key={badge} className="px-4 py-1.5 rounded-full bg-background border border-border text-xs font-medium text-foreground/80 shadow-sm flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-primary" /> {badge}
                  </span>
                ))}
              </div>
            </FadeIn>
            
            <FadeIn delay={0.1} className="max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-serif leading-tight text-foreground mb-6">
                Not Just a Website. <br/>
                <span className="text-primary">A Complete Real-Estate Sales System.</span>
              </h1>
              <p className="text-lg md:text-xl text-foreground/70 mb-4 max-w-3xl mx-auto">
                Nexora RealtyOS helps real-estate agencies and developers manage property listings, capture buyer leads, schedule site visits, track follow-ups, manage agents, control social media content, manage property videos, and close more deals — all from one platform.
              </p>
              <p className="text-base text-foreground/60 mb-10 max-w-2xl mx-auto">
                Choose a ready-made template and go live fast, or upgrade to a custom website design built around your agency's brand.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 rounded-full shadow-md">
                  Book a Free Demo
                </Button>
                <Button variant="outline" className="text-lg px-8 py-6 rounded-full bg-transparent border-primary/20 hover:bg-primary/5">
                  Choose Your Template
                </Button>
                <Button variant="ghost" className="text-lg px-8 py-6 rounded-full hover:bg-black/5">
                  View Pricing
                </Button>
              </div>
            </FadeIn>

            {/* Dashboard Mockup */}
            <FadeIn delay={0.3} className="mt-20 mx-auto max-w-5xl">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-border/50">
                {/* Mac window header */}
                <div className="h-12 border-b border-border/50 flex items-center px-4 gap-2 bg-gray-50/50">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <div className="mx-auto text-xs font-medium text-muted-foreground bg-white px-4 py-1 rounded border border-border/50 shadow-sm">
                    agency.nexorarealty.com/dashboard
                  </div>
                </div>
                
                {/* Mockup Body */}
                <div className="flex h-[400px] md:h-[600px] bg-background">
                  {/* Sidebar */}
                  <div className="w-48 md:w-64 border-r border-border/50 p-4 hidden sm:block bg-secondary/30">
                    <div className="font-serif font-bold text-lg mb-8 px-2 text-foreground">Nexora <span className="text-primary">RealtyOS</span></div>
                    <div className="space-y-2">
                      {[
                        { icon: Layout, label: "Dashboard", active: true },
                        { icon: HomeIcon, label: "Properties" },
                        { icon: Users, label: "Buyer Leads" },
                        { icon: Calendar, label: "Site Visits" },
                        { icon: MessageSquare, label: "Follow-ups" },
                        { icon: CheckCircle2, label: "Deals" },
                        { icon: Megaphone, label: "Social Media" },
                        { icon: Video, label: "Videos" }
                      ].map((item, i) => (
                        <div key={i} className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${item.active ? 'bg-white shadow-sm text-primary' : 'text-foreground/70 hover:bg-black/5'}`}>
                          <item.icon size={18} className={item.active ? "text-primary" : "text-foreground/50"} />
                          {item.label}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Content Area */}
                  <div className="flex-1 p-6 md:p-8 overflow-hidden bg-white/50">
                    <div className="flex justify-between items-center mb-8">
                      <h3 className="font-serif text-2xl font-semibold">Overview</h3>
                      <div className="h-10 w-10 rounded-full bg-secondary border border-border flex items-center justify-center text-primary font-medium">
                        AR
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
                      {[
                        { label: "Active Listings", value: "42", color: "text-blue-600", bg: "bg-blue-50" },
                        { label: "New Leads", value: "18", color: "text-primary", bg: "bg-primary/10" },
                        { label: "Site Visits", value: "8", color: "text-amber-600", bg: "bg-amber-50" },
                        { label: "Follow-ups", value: "12", color: "text-red-600", bg: "bg-red-50" },
                      ].map((stat, i) => (
                        <div key={i} className="bg-white p-5 rounded-2xl shadow-sm border border-border/60 flex flex-col">
                          <span className="text-sm font-medium text-muted-foreground mb-2">{stat.label}</span>
                          <span className={`text-3xl font-bold font-serif ${stat.color}`}>{stat.value}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="bg-white rounded-2xl shadow-sm border border-border/60 p-6">
                      <h4 className="font-medium mb-4">Recent Leads</h4>
                      <div className="space-y-4">
                        {[
                          { name: "Ramesh Sharma", prop: "3BHK Lazimpat", source: "Website", status: "Site Visit" },
                          { name: "Sita Karki", prop: "Land in Budhanilkantha", source: "WhatsApp", status: "Follow up" },
                          { name: "Bikash Thapa", prop: "Bhaisepati Villa", source: "Facebook", status: "New" },
                        ].map((lead, i) => (
                          <div key={i} className="flex items-center justify-between pb-4 border-b border-border/40 last:border-0 last:pb-0">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-sm font-medium">
                                {lead.name.charAt(0)}
                              </div>
                              <div>
                                <div className="font-medium text-sm">{lead.name}</div>
                                <div className="text-xs text-muted-foreground">{lead.prop}</div>
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <span className="text-xs px-2 py-1 rounded bg-secondary text-foreground/70 hidden md:block">{lead.source}</span>
                              <span className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">{lead.status}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* 3. Problem Section */}
        <section id="features" className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="max-w-3xl mx-auto text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold font-serif mb-6">Real-Estate Businesses Are Losing Leads Because <span className="text-red-700/80">Everything Is Scattered</span></h2>
                <p className="text-lg text-foreground/70">
                  You are managing Facebook posts, WhatsApp messages, phone calls, property photos, site visit notes, buyer follow-ups, agent tasks, and website updates — all separately.
                </p>
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
              <FadeIn delay={0.1} className="relative">
                <div className="bg-secondary/50 rounded-3xl p-8 aspect-square relative flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-red-200 via-transparent to-transparent"></div>
                  
                  <div className="relative w-full max-w-sm aspect-square">
                    {/* Floating icons scattered */}
                    <div className="absolute top-10 left-10 p-4 bg-white rounded-2xl shadow-lg rotate-[-12deg]"><SiFacebook className="text-blue-600 text-3xl" /></div>
                    <div className="absolute top-10 right-10 p-4 bg-white rounded-2xl shadow-lg rotate-[8deg]"><SiWhatsapp className="text-green-500 text-3xl" /></div>
                    <div className="absolute bottom-20 left-4 p-4 bg-white rounded-2xl shadow-lg rotate-[15deg]"><Phone className="text-gray-700 text-3xl" /></div>
                    <div className="absolute bottom-10 right-16 p-4 bg-white rounded-2xl shadow-lg rotate-[-6deg]"><SiViber className="text-purple-600 text-3xl" /></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 bg-red-50 rounded-2xl shadow-xl z-10 border border-red-100">
                      <div className="text-center">
                        <div className="text-red-500 font-bold text-xl mb-1">Missed Leads</div>
                        <div className="text-red-400 text-sm">Where did they message from?</div>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="space-y-4">
                  {[
                    "Missed serious buyers in the mess of messages",
                    "Forgotten follow-ups when agents are busy",
                    "Delayed replies to website inquiries",
                    "Outdated property listings on your website",
                    "Confusion about which buyer asked about what",
                    "Agents not knowing who handles which lead",
                    "Hard to update website listings quickly",
                    "Social media becoming unmanageable",
                    "Lost deals due to poor tracking"
                  ].map((pain, i) => (
                    <div key={i} className="flex items-start gap-3 bg-red-50/30 p-4 rounded-xl border border-red-100/50">
                      <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-red-100 flex items-center justify-center text-red-600">
                        <X size={12} strokeWidth={3} />
                      </div>
                      <p className="text-foreground/80 font-medium">{pain}</p>
                    </div>
                  ))}
                  
                  <div className="mt-8 pt-8 border-t border-border">
                    <p className="text-xl font-serif font-semibold text-foreground italic">
                      "Your properties were never the problem. <span className="text-red-700/80">Your system was.</span>"
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* 4. Solution Section */}
        <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <FadeIn>
              <div className="text-center mb-16 max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold font-serif mb-6">Nexora RealtyOS Brings Everything Into One System</h2>
                <p className="text-primary-foreground/80 text-lg">
                  Instead of scattered messages, notebooks, and outdated pages — one clear dashboard to manage listings, leads, agents, site visits, follow-ups, social content, videos, and deals.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="flex flex-col lg:flex-row items-center justify-between gap-4 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden lg:block absolute top-1/2 left-[5%] right-[5%] h-0.5 bg-primary-foreground/20 -translate-y-1/2 z-0"></div>
                
                {[
                  { icon: Layout, label: "Website" },
                  { icon: HomeIcon, label: "Listing" },
                  { icon: Users, label: "Buyer Lead" },
                  { icon: MapPin, label: "Site Visit" },
                  { icon: MessageSquare, label: "Follow-up" },
                  { icon: CheckCircle2, label: "Deal" }
                ].map((step, i) => (
                  <div key={i} className="flex flex-col items-center gap-4 relative z-10 w-full lg:w-auto">
                    <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center shadow-lg">
                      <step.icon size={32} className="text-white" />
                    </div>
                    <span className="font-medium text-sm uppercase tracking-wider">{step.label}</span>
                    {i < 5 && (
                      <div className="lg:hidden text-white/30 my-2">
                        <ChevronRight size={24} className="rotate-90" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={0.4} className="text-center mt-20">
              <p className="text-2xl md:text-3xl font-serif font-semibold">
                One dashboard. One entry point. Complete control.
              </p>
            </FadeIn>
          </div>
        </section>

        {/* 5. Website Templates Section */}
        <section id="templates" className="py-24 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row gap-12 items-center mb-16">
              <FadeIn className="lg:w-1/2">
                <h2 className="text-3xl md:text-5xl font-bold font-serif mb-6">Choose Your Website Template and Go Live Fast</h2>
                <p className="text-lg text-foreground/70 mb-8">
                  Agencies don't need to build from scratch. Choose from professional real-estate templates.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs">1</span>
                    Choose template
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs">2</span>
                    Add agency details
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs">3</span>
                    Add property listings
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs">4</span>
                    Activate lead forms + WhatsApp
                  </div>
                  <div className="flex items-center gap-3 text-sm font-medium text-primary">
                    <span className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center text-xs">5</span>
                    Go live
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-8">
                  Basic plan includes ready-made templates. Plus/Pro plans include custom design options.
                </p>
                <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg shadow-md">
                  Choose Your Template
                </Button>
              </FadeIn>

              <FadeIn delay={0.2} className="lg:w-1/2 grid gap-6">
                {[
                  { name: "Agency Professional", type: "For Real Estate Agencies" },
                  { name: "Plot Master", type: "For Land Developers" },
                  { name: "Project Showcase", type: "For Housing Projects" }
                ].map((tpl, i) => (
                  <div key={i} className="bg-white rounded-2xl p-4 shadow-sm border border-border flex items-center gap-6 hover:shadow-md transition-shadow group cursor-pointer">
                    <div className="w-24 h-24 bg-secondary rounded-xl overflow-hidden relative">
                      {/* Abstract template representation */}
                      <div className="absolute top-0 left-0 right-0 h-4 bg-primary/20"></div>
                      <div className="absolute top-6 left-2 right-12 h-2 bg-border rounded"></div>
                      <div className="absolute top-10 left-2 right-2 h-10 bg-primary/10 rounded"></div>
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-lg">{tpl.name}</h4>
                      <p className="text-sm text-muted-foreground mb-2">{tpl.type}</p>
                      <span className="text-xs font-medium text-primary flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        Preview Template <ChevronRight size={14} />
                      </span>
                    </div>
                  </div>
                ))}
              </FadeIn>
            </div>
          </div>
        </section>

        {/* 6. Features Grid Section */}
        <section id="features-grid" className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="text-center mb-16 max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold font-serif mb-6">Everything Your Real-Estate Business Needs in One Platform</h2>
              </div>
            </FadeIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Layout, title: "Professional Website", desc: "Showcase properties, company, agents, and inquiry forms." },
                { icon: CheckCircle2, title: "Ready-Made Templates", desc: "Professional templates, setup quickly, no technical knowledge needed." },
                { icon: MousePointer2, title: "Custom Website Design", desc: "Plus/Pro plans: share design ideas or let Nexora design it." },
                { icon: HomeIcon, title: "Property Listing Mgmt", desc: "Manage houses, land, apartments, rentals, commercial projects." },
                { icon: Users, title: "Buyer Lead CRM", desc: "Capture details, property interest, source, status, budget, notes." },
                { icon: MapPin, title: "Site Visit Booking", desc: "Buyers request site visits directly from your website." },
                { icon: Calendar, title: "Follow-up Reminders", desc: "Track which buyers need contact and when to call them." },
                { icon: Users, title: "Agent Dashboard", desc: "Assign leads to agents, track who handles which buyer." },
                { icon: MessageSquare, title: "WhatsApp & Calls", desc: "Buyers contact you via call, WhatsApp, Viber, or forms." },
                { icon: Megaphone, title: "Social Media Control", desc: "Manage property promotion from a single entry point." },
                { icon: Video, title: "Video Management", desc: "Organize and promote property videos and reels easily." },
                { icon: BarChart3, title: "Lead Source Tracking", desc: "Know if a lead came from website, FB, WhatsApp, or referral." },
                { icon: Layout, title: "Dashboard Analytics", desc: "Track visitors, property views, leads, site visits, and deals." },
                { icon: Building, title: "Nepal-Specific Support", desc: "Built for local buying behavior, direct calls, and local listings." }
              ].map((feat, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="bg-secondary/30 rounded-2xl p-6 h-full border border-border/50 hover:bg-white hover:shadow-md transition-all">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                      <feat.icon size={24} />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{feat.title}</h3>
                    <p className="text-sm text-foreground/70">{feat.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Go Live Process */}
        <section id="how-it-works" className="py-24 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-bold font-serif mb-16 max-w-4xl mx-auto">Choose Your Website Template and Get Everything Set Up in 30 Minutes</h2>
            </FadeIn>

            <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative max-w-5xl mx-auto">
              <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-0.5 bg-border z-0"></div>
              
              {[
                { step: "1", title: "Choose Template" },
                { step: "2", title: "Agency Details" },
                { step: "3", title: "Add Listings" },
                { step: "4", title: "Activate Forms" },
                { step: "5", title: "Get Leads" }
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.1} className="relative z-10 flex flex-col items-center w-full md:w-1/5">
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-primary text-primary font-bold text-2xl flex items-center justify-center shadow-sm mb-4">
                    {item.step}
                  </div>
                  <h4 className="font-medium text-sm md:text-base">{item.title}</h4>
                </FadeIn>
              ))}
            </div>
            
            <FadeIn delay={0.6} className="mt-16">
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg shadow-md">
                Start Your Setup
              </Button>
              <p className="text-sm text-muted-foreground mt-4">Basic = templates, Plus/Pro = custom design</p>
            </FadeIn>
          </div>
        </section>

        {/* 8. Social Media & Video */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <FadeIn>
                <div className="bg-secondary rounded-3xl p-8 aspect-square flex flex-col justify-center relative overflow-hidden">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
                  
                  <div className="relative z-10 grid grid-cols-3 gap-4 max-w-xs mx-auto">
                    {[
                      { icon: Layout, color: "text-gray-800", bg: "bg-white" },
                      { icon: SiFacebook, color: "text-blue-600", bg: "bg-white" },
                      { icon: SiInstagram, color: "text-pink-600", bg: "bg-white" },
                      { icon: SiTiktok, color: "text-black", bg: "bg-white" },
                      { icon: SiWhatsapp, color: "text-green-500", bg: "bg-white" },
                      { icon: SiViber, color: "text-purple-600", bg: "bg-white" },
                    ].map((app, i) => (
                      <div key={i} className={`aspect-square ${app.bg} rounded-2xl shadow-sm border border-border/50 flex items-center justify-center`}>
                        <app.icon className={`text-3xl ${app.color}`} />
                      </div>
                    ))}
                    
                    <div className="col-span-3 bg-primary text-white rounded-2xl p-4 shadow-md text-center mt-2 flex items-center justify-center gap-3 font-medium">
                      <Layout size={20} /> Nexora Central Hub
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <h2 className="text-3xl md:text-5xl font-bold font-serif mb-6">Control Social Media & Property Videos from One Entry Point</h2>
                <p className="text-lg text-foreground/70 mb-8">
                  Agencies post on Facebook, Instagram, TikTok, WhatsApp, and Viber separately. Nexora centralizes it.
                </p>
                <ul className="space-y-4 mb-10">
                  <li className="flex items-center gap-3 font-medium"><Check className="text-primary" size={20}/> Upload listing once</li>
                  <li className="flex items-center gap-3 font-medium"><Check className="text-primary" size={20}/> Generate shareable links</li>
                  <li className="flex items-center gap-3 font-medium"><Check className="text-primary" size={20}/> Manage videos & organize reels</li>
                  <li className="flex items-center gap-3 font-medium"><Check className="text-primary" size={20}/> Track promotions</li>
                  <li className="flex items-center gap-3 font-medium"><Check className="text-primary" size={20}/> Connect leads back to listings</li>
                </ul>
                <div className="inline-block bg-secondary px-6 py-4 rounded-xl border border-border">
                  <p className="font-serif font-bold text-xl text-primary">"Add once. Promote everywhere. Track every lead."</p>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* 9. Who It's For */}
        <section id="who" className="py-24 bg-secondary/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold font-serif">Built for Real-Estate Businesses in Nepal</h2>
            </FadeIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Real-Estate Agencies", desc: "Manage listings, buyers, agents, follow-ups, and deals." },
                { title: "Brokers", desc: "Look professional, share listings quickly, and track buyer inquiries." },
                { title: "Land Developers", desc: "Promote plots, manage buyer interest, and schedule site visits." },
                { title: "Housing Developers", desc: "Show project details, collect inquiries, track buyers, manage site visits." },
                { title: "Rental Businesses", desc: "Manage rental listings, tenant inquiries, and follow-ups." },
              ].map((item, i) => (
                <FadeIn key={i} delay={i * 0.1} className={i === 3 ? "lg:col-span-1.5" : i === 4 ? "lg:col-span-1.5" : ""}>
                  <div className="bg-white rounded-2xl p-8 border border-border shadow-sm h-full">
                    <h3 className="text-xl font-bold font-serif mb-3 text-primary">{item.title}</h3>
                    <p className="text-foreground/70">{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Pricing */}
        <section id="pricing" className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold font-serif mb-6">Simple Pricing for Every Stage of Your Business</h2>
              <p className="text-lg text-foreground/70">Custom pricing available for large agencies requiring special workflows.</p>
            </FadeIn>

            <div className="grid md:grid-cols-3 gap-8 items-start max-w-6xl mx-auto">
              {/* Basic */}
              <FadeIn delay={0.1}>
                <div className="bg-white rounded-3xl p-8 border border-border shadow-sm">
                  <h3 className="text-2xl font-serif font-bold mb-2">Basic</h3>
                  <div className="mb-6 pb-6 border-b border-border/50">
                    <div className="text-sm text-muted-foreground mb-1">Setup Charge</div>
                    <div className="text-xl font-bold mb-4">NPR 25,000</div>
                    <div className="text-sm text-muted-foreground mb-1">Monthly Charge</div>
                    <div className="text-3xl font-bold text-primary">NPR 3,000<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
                  </div>
                  <ul className="space-y-4 mb-8 text-sm">
                    {["Ready-made templates", "~30 min setup", "Professional website", "Property listings", "Inquiry form", "WhatsApp/Viber/call buttons", "Basic lead capture", "Mobile-friendly", "Basic dashboard", "Basic setup support"].map((ft, i) => (
                      <li key={i} className="flex gap-3"><Check size={18} className="text-primary flex-shrink-0"/> {ft}</li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full rounded-full py-6 text-base">Start Basic</Button>
                </div>
              </FadeIn>

              {/* Plus */}
              <FadeIn delay={0.2}>
                <div className="bg-secondary rounded-3xl p-8 border-2 border-primary shadow-md relative transform md:-translate-y-4">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold px-4 py-1 rounded-full tracking-wider uppercase">
                    Most Popular
                  </div>
                  <h3 className="text-2xl font-serif font-bold mb-2">Plus</h3>
                  <div className="mb-6 pb-6 border-b border-border/50">
                    <div className="text-sm text-muted-foreground mb-1">Setup Charge</div>
                    <div className="text-xl font-bold mb-4">NPR 35,000</div>
                    <div className="text-sm text-muted-foreground mb-1">Monthly Charge</div>
                    <div className="text-3xl font-bold text-primary">NPR 5,000<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
                  </div>
                  <ul className="space-y-4 mb-8 text-sm">
                    <li className="font-semibold text-primary">Everything in Basic, plus:</li>
                    {["Custom website design option", "Agency can share design idea/colors", "Nexora creates custom design", "Lead CRM dashboard", "Lead status tracking", "Follow-up reminders", "Site visit management", "Agent dashboard", "Social media support", "Social media content organization", "Better analytics", "Listing promotion support"].map((ft, i) => (
                      <li key={i} className="flex gap-3"><Check size={18} className="text-primary flex-shrink-0"/> {ft}</li>
                    ))}
                  </ul>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-full py-6 text-base shadow-md">Choose Plus</Button>
                </div>
              </FadeIn>

              {/* Pro */}
              <FadeIn delay={0.3}>
                <div className="bg-white rounded-3xl p-8 border border-border shadow-sm">
                  <h3 className="text-2xl font-serif font-bold mb-2">Pro</h3>
                  <div className="mb-6 pb-6 border-b border-border/50">
                    <div className="text-sm text-muted-foreground mb-1">Setup Charge</div>
                    <div className="text-xl font-bold mb-4">NPR 40,000</div>
                    <div className="text-sm text-muted-foreground mb-1">Monthly Charge</div>
                    <div className="text-3xl font-bold text-primary">NPR 6,000<span className="text-lg text-muted-foreground font-normal">/mo</span></div>
                  </div>
                  <ul className="space-y-4 mb-8 text-sm">
                    <li className="font-semibold text-primary">Everything in Plus, plus:</li>
                    {["Professional property video creation", "Video/reel creation via reputed partner", "Advanced promotion", "Priority listing support", "Advanced dashboard", "Better lead tracking", "Campaign support", "Stronger branding", "Priority support"].map((ft, i) => (
                      <li key={i} className="flex gap-3"><Check size={18} className="text-primary flex-shrink-0"/> {ft}</li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full rounded-full py-6 text-base">Go Pro</Button>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>

        {/* 11. Comparison Section */}
        <section className="py-24 bg-secondary">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold font-serif mb-6 max-w-4xl mx-auto">
                Other Companies Build Websites.<br/>
                <span className="text-primary">We Build the System That Helps Real-Estate Businesses Sell.</span>
              </h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-white rounded-3xl shadow-lg border border-border overflow-hidden grid md:grid-cols-2">
                <div className="p-8 md:p-12 bg-red-50/30">
                  <h3 className="text-xl font-bold mb-8 text-red-900/80">Normal Website Service</h3>
                  <ul className="space-y-5">
                    {[
                      "Static website only",
                      "Limited flexibility after delivery",
                      "No lead tracking CRM",
                      "No follow-up reminder system",
                      "No agent dashboard",
                      "No site visit workflow",
                      "No social media/video control",
                      "Hard to update property listings",
                      "Listings not connected to leads/deals"
                    ].map((item, i) => (
                      <li key={i} className="flex gap-4 text-foreground/70">
                        <X size={20} className="text-red-400 flex-shrink-0 mt-0.5" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="p-8 md:p-12 bg-primary text-primary-foreground">
                  <h3 className="text-xl font-bold mb-8">Nexora RealtyOS</h3>
                  <ul className="space-y-5">
                    {[
                      "Professional real-estate website",
                      "Ready-made templates or custom design",
                      "Property listing dashboard",
                      "Buyer lead CRM included",
                      "Site visit tracking workflow",
                      "Follow-up reminders",
                      "Agent management system",
                      "Social media and video control",
                      "Listings, leads, and deals connected"
                    ].map((item, i) => (
                      <li key={i} className="flex gap-4">
                        <CheckCircle2 size={20} className="text-white flex-shrink-0 mt-0.5" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* 13. Benefits Grid */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold font-serif">What Your Agency Gets</h2>
            </FadeIn>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "More professional online presence",
                "Website ready quickly through templates",
                "Custom website option for stronger branding",
                "Better lead capture from all channels",
                "Less missed inquiries from buyers",
                "Faster follow-ups with reminders",
                "Organized property listings in one place",
                "Easier site visit tracking & scheduling",
                "Better team coordination & agent tracking",
                "Better social media and video workflow",
                "Clear view of all buyers and deals",
                "More confidence when talking to serious buyers",
                "Complete control over the full sales process"
              ].map((benefit, i) => (
                <FadeIn key={i} delay={i * 0.05}>
                  <div className="bg-secondary/40 p-4 rounded-xl flex items-start gap-3 h-full border border-border/50">
                    <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="font-medium text-sm text-foreground/80">{benefit}</span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* 14. FAQ Section */}
        <section id="faq" className="py-24 bg-secondary">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold font-serif">Frequently Asked Questions</h2>
            </FadeIn>

            <FadeIn delay={0.2}>
              <Accordion type="single" collapsible className="w-full space-y-4">
                {[
                  { q: "Is Nexora RealtyOS just a website?", a: "No. It includes a website, property listing system, lead CRM, site visit tracking, follow-up reminders, agent dashboard, and social media/video management." },
                  { q: "Can we choose our own website design?", a: "Yes. Basic includes ready-made templates. Plus and Pro include custom website design where you can share your own idea, reference website, colors, or branding style." },
                  { q: "How fast can we get started?", a: "With ready-made templates, setup can be completed in around 30 minutes after required agency details and listings are provided." },
                  { q: "Can buyers contact us through WhatsApp or Viber?", a: "Yes. Buyers can contact your agency through call, WhatsApp, Viber, and inquiry forms." },
                  { q: "Does the system help manage leads?", a: "Yes. Leads can be saved, tracked, assigned, followed up, and moved through the sales process." },
                  { q: "Do you help with social media and videos?", a: "Yes. Social media handling is included in Plus and Pro. Pro also includes professional property video/reel creation support from a reputed content creator or media partner." },
                  { q: "Is there custom pricing?", a: "Yes. Custom pricing is available for larger agencies, land developers, housing projects, and businesses that need advanced workflows." }
                ].map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="bg-white px-6 rounded-2xl border border-border shadow-sm">
                    <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline py-6">
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-foreground/70 pb-6 text-base">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </FadeIn>
          </div>
        </section>

        {/* 15. Final CTA */}
        <section className="py-32 bg-primary text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-50"></div>
          
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <FadeIn>
              <h2 className="text-4xl md:text-6xl font-bold font-serif mb-8 leading-tight">
                Ready to Turn Listings Into Leads and Leads Into Deals?
              </h2>
              <p className="text-xl text-primary-foreground/90 mb-12 max-w-2xl mx-auto">
                Nexora RealtyOS helps real-estate agencies and developers in Nepal move from scattered posts and missed calls to one organized digital sales system.
              </p>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
                <Button className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 rounded-full shadow-lg font-bold">
                  Book a Free Demo
                </Button>
                <Button variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full">
                  Call Nexora
                </Button>
                <Button variant="ghost" className="text-white hover:bg-white/10 text-lg px-8 py-6 rounded-full">
                  Choose Your Plan
                </Button>
              </div>

              <div className="inline-block px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
                <p className="font-serif font-bold text-xl md:text-2xl">
                  "Listings Dekhi Leads Samma, Leads Dekhi Deals Samma"
                </p>
              </div>
              
              <div className="mt-12 flex items-center justify-center gap-2 text-xl font-bold">
                <Phone className="text-white/80" /> +977 9863594575
              </div>
            </FadeIn>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-background py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-serif text-xl font-bold text-foreground">Nexora</span>
              <span className="font-serif text-xl font-bold text-primary">RealtyOS</span>
            </div>
            <p className="text-sm text-muted-foreground">Listings Dekhi Leads Samma, Leads Dekhi Deals Samma.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-foreground/70">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-primary transition-colors">
                {link.name}
              </a>
            ))}
          </div>
          
          <div className="text-right">
            <div className="font-bold mb-1 flex items-center gap-2 justify-end">
              <Phone size={16} className="text-primary"/> +977 9863594575
            </div>
            <div className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Nexora RealtyOS. All rights reserved.</div>
          </div>
        </div>
      </footer>
    </div>
  );
}