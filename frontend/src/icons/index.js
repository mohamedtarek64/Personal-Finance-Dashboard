import {
  ArrowTrendingUpIcon,
  ArrowsRightLeftIcon,
  BellAlertIcon,
  BellIcon,
  BriefcaseIcon,
  ChartBarIcon,
  CheckCircleIcon,
  ClipboardDocumentListIcon,
  Cog6ToothIcon,
  CurrencyDollarIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  FlagIcon,
  LightBulbIcon,
  MoonIcon,
  LockClosedIcon,
  PresentationChartBarIcon,
  SparklesIcon,
  Squares2X2Icon,
  SunIcon,
  TrophyIcon,
} from '@heroicons/vue/24/outline/index.js';

const fallbackIcon = Squares2X2Icon;

const registry = {
  bell: BellIcon,
  'bell-alert': BellAlertIcon,
  sun: SunIcon,
  dashboard: Squares2X2Icon,
  budgets: ClipboardDocumentListIcon,
  transactions: ArrowsRightLeftIcon,
  goals: FlagIcon,
  reports: PresentationChartBarIcon,
  settings: Cog6ToothIcon,
  'light-bulb': LightBulbIcon,
  'currency-dollar': CurrencyDollarIcon,
  trophy: TrophyIcon,
  'document-text': DocumentTextIcon,
  sparkles: SparklesIcon,
  'check-circle': CheckCircleIcon,
  'arrow-trending-up': ArrowTrendingUpIcon,
  'lock-closed': LockClosedIcon,
  moon: MoonIcon,
  briefcase: BriefcaseIcon,
  'exclamation-triangle': ExclamationTriangleIcon,
  'chart-bar': ChartBarIcon,
};

export function getIcon(name) {
  return registry[name] ?? fallbackIcon;
}

export function availableIcons() {
  return Object.keys(registry);
}
