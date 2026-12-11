import {
  ArrowRightLeft,
  CreditCard,
  Download,
  GitBranch,
  Plus,
  UserSearch,
  Users,
} from 'lucide-react';

export function PaymentsIcon({ className }: { className?: string }) {
  return <CreditCard className={className} aria-hidden="true" />;
}

export function ConversionPathIcon({ className }: { className?: string }) {
  return <ArrowRightLeft className={className} aria-hidden="true" />;
}

export { Download, GitBranch, Plus, UserSearch, Users };
