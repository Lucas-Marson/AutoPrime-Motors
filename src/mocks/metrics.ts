import { mockVehicles } from './vehicles';

export interface DailyMetric {
  date: string;
  views: number;
  whatsapp_clicks: number;
  detail_opens: number;
}

export interface VehicleMetric {
  vehicle_id: string;
  views: number;
  detail_opens: number;
  whatsapp_clicks: number;
  share_clicks: number;
  photo_views: number;
  avg_time_seconds: number;
  daily: DailyMetric[];
}

export interface FunnelStep {
  label: string;
  value: number;
  icon: string;
  color: string;
}

const generateDaily = (
  baseViews: number,
  baseWa: number,
  baseDetail: number,
  days = 30
): DailyMetric[] => {
  const result: DailyMetric[] = [];
  const now = new Date(2026, 3, 11);
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const factor = 0.5 + Math.random();
    result.push({
      date: d.toISOString().split('T')[0],
      views: Math.round(baseViews * factor),
      whatsapp_clicks: Math.round(baseWa * factor),
      detail_opens: Math.round(baseDetail * factor),
    });
  }
  return result;
};

export const mockVehicleMetrics: VehicleMetric[] = mockVehicles.map((v) => ({
  vehicle_id: v.id,
  views: v.views,
  detail_opens: Math.round(v.views * 0.62),
  whatsapp_clicks: v.whatsapp_clicks,
  share_clicks: Math.round(v.whatsapp_clicks * 0.4),
  photo_views: Math.round(v.views * 1.8),
  avg_time_seconds: Math.round(90 + Math.random() * 120),
  daily: generateDaily(
    Math.round(v.views / 30),
    Math.round(v.whatsapp_clicks / 30),
    Math.round((v.views * 0.62) / 30)
  ),
}));

export const mockStoreFunnel: FunnelStep[] = [
  { label: 'Visitantes do Catálogo', value: 1238, icon: 'ri-eye-line', color: '#1D3557' },
  { label: 'Abriram Detalhes', value: 847, icon: 'ri-file-list-3-line', color: '#2A6496' },
  { label: 'Visualizaram Fotos', value: 612, icon: 'ri-image-line', color: '#E63946' },
  { label: 'Clicaram no WhatsApp', value: 364, icon: 'ri-whatsapp-line', color: '#16A34A' },
];

export const mockMonthlyTotals = {
  views: 1238,
  detail_opens: 847,
  whatsapp_clicks: 364,
  share_clicks: 148,
  conversion_rate: 29.4,
  prev_views: 998,
  prev_whatsapp: 308,
  prev_detail: 701,
};
