'use client';

import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { NomineeData } from '@/types/database';

interface PieChartProps {
  nominees: NomineeData[];
  title?: string;
}

const COLORS = [
  '#D4AF37', // 골드
  '#B8941E', // 다크 골드
  '#F4E4BC', // 라이트 골드
  '#C9A961', // 미디엄 골드
  '#E6D4A3', // 페일 골드
  '#A68B5B', // 브론즈 골드
];

export default function PieChart({ nominees, title }: PieChartProps) {
  const totalVotes = nominees.reduce((sum, n) => sum + n.vote_count, 0);
  
  const data = nominees
    .map((nominee) => ({
      name: nominee.name,
      value: nominee.vote_count,
      percentage: totalVotes > 0 ? ((nominee.vote_count / totalVotes) * 100).toFixed(1) : '0',
    }))
    .sort((a, b) => b.value - a.value);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-3 shadow-lg">
          <p className="text-white font-semibold">{payload[0].name}</p>
          <p className="text-[#D4AF37]">
            {payload[0].value.toLocaleString()}표 ({payload[0].payload.percentage}%)
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    if (percent < 0.05) return null; // 5% 미만은 레이블 숨김

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? 'start' : 'end'}
        dominantBaseline="central"
        className="text-xs font-semibold"
      >
        {name}
      </text>
    );
  };

  return (
    <div className="bg-[#1A1A1A] rounded-2xl p-6 border border-[#2A2A2A]">
      {title && (
        <h3 className="text-2xl font-bold text-white mb-6 text-center">{title}</h3>
      )}
      <ResponsiveContainer width="100%" height={400}>
        <RechartsPieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={CustomLabel}
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ color: '#FFFFFF' }}
            formatter={(value, entry: any) => (
              <span className="text-white">
                {value} ({entry.payload.percentage}%)
              </span>
            )}
          />
        </RechartsPieChart>
      </ResponsiveContainer>
      <div className="mt-4 space-y-2">
        {data.map((item, index) => (
          <div key={item.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <span className="text-gray-300">{item.name}</span>
            </div>
            <div className="text-right">
              <span className="text-[#D4AF37] font-semibold">
                {item.value.toLocaleString()}표
              </span>
              <span className="text-gray-400 ml-2">({item.percentage}%)</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


