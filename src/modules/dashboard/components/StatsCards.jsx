import React from "react";
import { 
  Users, 
  GraduationCap, 
  School, 
  IndianRupee, 
  TrendingUp, 
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

// Import Data Contexts
import { useStudents } from "../../../store/StudentContext";
import { useTeachers } from "../../../store/TeacherContext";
import { useClasses } from "../../../store/ClassContext";
import { useFees } from "../../../store/FeeContext";

const StatsCards = () => {
  // 1. Pull Real Data
  const { students } = useStudents();
  const { teachers } = useTeachers();
  const { classes } = useClasses();
  const { getAllInvoices } = useFees();

  // 2. Calculate Metrics
  const totalStudents = students?.length || 0;
  const totalTeachers = teachers?.length || 0;
  const totalClasses = classes?.length || 0;
  
  // Calculate Revenue (Paid Invoices)
  const invoices = getAllInvoices ? getAllInvoices() : [];
  const totalRevenue = invoices
    .filter(inv => inv.status === 'Paid')
    .reduce((sum, inv) => sum + Number(inv.amount), 0);

  // Helper for Money
  const formatMoney = (amount) => 
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* 1. Students Card */}
      <StatCard 
        title="Total Students"
        value={totalStudents}
        trend="+12%"
        trendUp={true}
        icon={GraduationCap}
        color="indigo"
        description="Active learners"
      />

      {/* 2. Teachers Card */}
      <StatCard 
        title="Total Teachers"
        value={totalTeachers}
        trend="+4%"
        trendUp={true}
        icon={Users}
        color="violet"
        description="Faculty members"
      />

      {/* 3. Classes Card */}
      <StatCard 
        title="Total Classes"
        value={totalClasses}
        trend="0%"
        trendUp={true}
        icon={School}
        color="rose"
        description="Active sections"
      />

      {/* 4. Revenue Card */}
      <StatCard 
        title="Total Revenue"
        value={formatMoney(totalRevenue)}
        trend="+24%"
        trendUp={true}
        icon={IndianRupee}
        color="emerald"
        description="Fees collected"
      />
    </div>
  );
};

// --- Sub-Component: The Card Design ---
const StatCard = ({ title, value, trend, trendUp, icon: Icon, color, description }) => {
  
  // Color Maps for Dynamic Styling
  const colorMap = {
    indigo: "bg-indigo-50 text-indigo-600 ring-indigo-100",
    violet: "bg-violet-50 text-violet-600 ring-violet-100",
    rose:   "bg-rose-50 text-rose-600 ring-rose-100",
    emerald:"bg-emerald-50 text-emerald-600 ring-emerald-100",
  };

  const trendColor = trendUp ? "text-emerald-600 bg-emerald-50" : "text-rose-600 bg-rose-50";
  const TrendIcon = trendUp ? ArrowUpRight : ArrowDownRight;

  return (
    <div className="group bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/60 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
      
      {/* Top Row: Icon & Trend */}
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ring-1 inset-ring ${colorMap[color]} transition-transform group-hover:scale-110 duration-300`}>
          <Icon size={24} strokeWidth={2.5} />
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold ${trendColor}`}>
          <TrendIcon size={14} />
          {trend}
        </div>
      </div>

      {/* Middle: Number */}
      <div>
        <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          {value}
        </h3>
        <p className="text-sm font-medium text-slate-500 mt-1">
          {title}
        </p>
      </div>

      {/* Bottom: Description (Optional) */}
      <div className="mt-4 pt-4 border-t border-slate-50 flex items-center gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${colorMap[color].split(' ')[1]}`}></div>
        <span className="text-xs text-slate-400 font-medium">{description}</span>
      </div>

      {/* Decorative Background Blur */}
      <div className={`absolute -right-6 -bottom-6 w-24 h-24 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500 ${colorMap[color].split(' ')[0].replace('50', '500')}`}></div>
    </div>
  );
};

export default StatsCards;