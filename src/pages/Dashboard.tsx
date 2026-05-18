import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '@supabase/supabase-js';
import DashboardLayout from '../components/layout/DashboardLayout';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { UserPlus, ArrowUpCircle, Zap, ShieldCheck } from 'lucide-react';

const revenueData = [
  { name: 'Mon', total: 1200 },
  { name: 'Tue', total: 1800 },
  { name: 'Wed', total: 1500 },
  { name: 'Thu', total: 2400 },
  { name: 'Fri', total: 3200 },
  { name: 'Sat', total: 2800 },
  { name: 'Sun', total: 3800 },
];

const recentActivity = [
  {
    id: 1,
    action: 'New user registered',
    user: 'alice.smith@example.com',
    time: '2 mins ago',
    icon: UserPlus,
    iconColor: 'text-blue-400',
    bg: 'bg-blue-400/10'
  },
  {
    id: 2,
    action: 'Pro Subscription activated',
    user: 'bob.williams@acme.inc',
    time: '1 hour ago',
    icon: ArrowUpCircle,
    iconColor: 'text-indigo-400',
    bg: 'bg-indigo-400/10'
  },
  {
    id: 3,
    action: 'API key regenerated',
    user: 'charlie.d@startup.io',
    time: '3 hours ago',
    icon: Zap,
    iconColor: 'text-amber-400',
    bg: 'bg-amber-400/10'
  },
  {
    id: 4,
    action: 'Security settings updated',
    user: 'admin@system.local',
    time: '5 hours ago',
    icon: ShieldCheck,
    iconColor: 'text-emerald-400',
    bg: 'bg-emerald-400/10'
  }
];

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [greetingName, setGreetingName] = useState<string>('');

  useEffect(() => {
    const fetchUserAndProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);

      if (user) {
        // Try to fetch full_name from profiles
        const { data } = await supabase
          .from('profiles')
          .select('full_name')
          .eq('id', user.id)
          .single();

        if (data?.full_name) {
          setGreetingName(data.full_name);
        } else if (user.email) {
          const namePart = user.email.split('@')[0];
          setGreetingName(namePart.charAt(0).toUpperCase() + namePart.slice(1));
        }
      }
    };
    
    fetchUserAndProfile();
  }, []);

  return (
    <DashboardLayout title="Overview">
      <div className="mb-8">
        <h2 className="text-2xl font-semibold tracking-tight mb-2">
          Welcome back{greetingName ? `, ${greetingName}` : ''}
        </h2>
        <p className="text-zinc-400">Here is what's happening with your projects today.</p>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm transition-all hover:bg-zinc-900/80">
          <div className="text-zinc-400 text-sm font-medium mb-2">Total Revenue</div>
          <div className="text-3xl font-semibold">$16,700.00</div>
          <div className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
            <ArrowUpCircle size={14} /> +12.5% from last month
          </div>
        </div>
        <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm transition-all hover:bg-zinc-900/80">
          <div className="text-zinc-400 text-sm font-medium mb-2">Active Users</div>
          <div className="text-3xl font-semibold">2,345</div>
          <div className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
            <ArrowUpCircle size={14} /> +18.2% from last month
          </div>
        </div>
        <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm transition-all hover:bg-zinc-900/80">
          <div className="text-zinc-400 text-sm font-medium mb-2">API Requests</div>
          <div className="text-3xl font-semibold">1.2M</div>
          <div className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
            <ArrowUpCircle size={14} /> +5.4% from last month
          </div>
        </div>
      </div>

      {/* Main Content: Chart & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2 p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
          <div className="mb-6">
            <h3 className="text-lg font-medium text-white">Revenue Overview</h3>
            <p className="text-sm text-zinc-400">Total revenue over the last 7 days</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#333" />
                <XAxis 
                  dataKey="name" 
                  stroke="#666" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  dy={10}
                />
                <YAxis 
                  stroke="#666" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `$${value}`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#e4e4e7' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#6366f1" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="p-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
          <div className="mb-6">
            <h3 className="text-lg font-medium text-white">Recent Activity</h3>
            <p className="text-sm text-zinc-400">Latest actions in your workspace</p>
          </div>
          <div className="space-y-6">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4">
                <div className={`p-2 rounded-xl shrink-0 ${activity.bg}`}>
                  <activity.icon size={16} className={activity.iconColor} />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{activity.action}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">{activity.user}</p>
                  <p className="text-[10px] text-zinc-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
