export type FeedStatus = 'nominal' | 'critical';

export type FeedPost = {
  id: string;
  name: string;
  role: string;
  time: string;
  message: string;
  status: FeedStatus;
  icon: 'medkit' | 'flask' | 'person-circle' | 'hardware-chip' | 'heart';
};

export const FEED_POSTS: FeedPost[] = [
  {
    id: '1',
    name: 'Dr. Jane Balan',
    role: 'Attending Pediatrician',
    time: '10m ago',
    message:
      'Patient Room 402 blood metrics showing standard resting rates. Stable condition matapos ibigay ang morning maintenance medication.',
    status: 'nominal',
    icon: 'person-circle',
  },
  {
    id: '2',
    name: 'Dr. Calvin Placio',
    role: 'Ward Telemetry Automated System',
    time: '1h ago',
    message:
      'Warning: Critical variance threshold surpassed on ward telemetry bands. Emergency response team notified for Room 205.',
    status: 'critical',
    icon: 'hardware-chip',
  },
  {
    id: '3',
    name: 'Dr. Oliver Hernandez',
    role: 'Automated Pathology Report',
    time: '2h ago',
    message:
      'Lab Results Available: CBC and Electrolyte panel completed for Patient ID: #9941. All levels within safe operational limits.',
    status: 'nominal',
    icon: 'flask',
  },
  {
    id: '4',
    name: 'Dr. Celeste Maranan',
    role: 'ICU Charge Nurse',
    time: '3h ago',
    message: 'End of shift turnover: ICU Bed 3 ventilator settings adjusted per Dr. Santos order. SpO2 stable at 98%.',
    status: 'nominal',
    icon: 'medkit',
  },
  {
    id: '5',
    name: 'Dr. Harrol Evangelista',
    role: 'Bio-Telemetry Node',
    time: '5h ago',
    message:
      'ALERT: Brief ventricular tachycardia detected on Patient Room 101. Incident lasted 4 seconds. Manual review requested.',
    status: 'critical',
    icon: 'hardware-chip',
  },
  {
    id: '6',
    name: 'Dr. Doms Javier',
    role: 'Chief of Cardiology',
    time: '6h ago',
    message:
      'Scheduled rounds completed for Wing B. Proceeding with elective procedures. Please route urgent charts to the on-call resident.',
    status: 'nominal',
    icon: 'heart',
  },
];
