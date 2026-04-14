interface MiniBarChartProps {
  data: number[];
  color: string;
  height?: number;
}

export default function MiniBarChart({ data, color, height = 48 }: MiniBarChartProps) {
  const max = Math.max(...data, 1);
  return (
    <div className="flex items-end gap-0.5" style={{ height }}>
      {data.map((v, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm transition-all"
          style={{
            height: `${Math.max((v / max) * 100, 4)}%`,
            backgroundColor: i === data.length - 1 ? color : `${color}40`,
          }}
        />
      ))}
    </div>
  );
}
