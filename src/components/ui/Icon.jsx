import {
  BadgeCheck, Binary, Briefcase, Code2, Database, Globe, GraduationCap, Infinity as InfinityIcon, ListChecks, Lock, MessageCircleQuestion,
  PlayCircle, Radio, RefreshCw, ShieldCheck, Sprout, Users,
} from "lucide-react";

const icons = {
  BadgeCheck, Binary, Briefcase, Code2, Database, Globe, GraduationCap, Infinity: InfinityIcon, ListChecks, Lock, MessageCircleQuestion,
  PlayCircle, Radio, RefreshCw, ShieldCheck, Sprout, Users,
};

export default function Icon({ name, ...props }) {
  const Cmp = icons[name];
  return Cmp ? <Cmp strokeWidth={1.6} aria-hidden="true" {...props} /> : null;
}
