export const PERMANENT_SLUGS = [
  'laser-cutter',
  '3d-printer',
  '3d-scanner',
  'pcb-printer',
] as const;

export type DeviceSlug = (typeof PERMANENT_SLUGS)[number];

export const SITE_CONFIG = {
  labName: 'Biomedical Design Studio',
  supervisor: 'Abreham Molla — 0986597802',
  emergencyContact: 'Fasil — 0953252619',
  generalLabRules: [
    '[TODO: confirm general lab rules from Biomedical Design Studio policy]',
  ],
  devices: [
    { slug: 'laser-cutter', name: 'BeyondLaser Laser Cutting & Engraving Machine' },
    { slug: '3d-printer', name: 'Original Prusa i3 MK3S+ 3D Printer' },
    { slug: '3d-scanner', name: 'Matter and Form 3D Scanner V2' },
    { slug: 'pcb-printer', name: 'Voltera V-One PCB Printer & SMTmax Precision Lead-Free Reflow Oven' },
  ],
} as const;
