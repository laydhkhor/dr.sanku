export type AdminMetric = {
  id: string;
  label: string;
  value: string;
  trend: "up" | "down" | "stable";
};

export const ADMIN_METRICS: AdminMetric[] = [
  {
    id: "today-appointments",
    label: "Today’s appointments",
    value: "12",
    trend: "up",
  },
  {
    id: "new-patients",
    label: "New patients this week",
    value: "18",
    trend: "stable",
  },
  {
    id: "follow-ups",
    label: "Follow‑ups due",
    value: "7",
    trend: "down",
  },
];

