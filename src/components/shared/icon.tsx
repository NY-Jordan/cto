import {
  Briefcase,
  Building2,
  ClipboardCheck,
  Compass,
  Crown,
  GraduationCap,
  Handshake,
  MessageCircleQuestion,
  Scale,
  Search,
  Target,
  User,
  Users,
  Workflow,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/types/content";

const icons = {
  user: User,
  users: Users,
  crown: Crown,
  workflow: Workflow,
  compass: Compass,
  help: MessageCircleQuestion,
  search: Search,
  target: Target,
  briefcase: Briefcase,
  clipboard: ClipboardCheck,
  scale: Scale,
  graduation: GraduationCap,
  handshake: Handshake,
  building: Building2,
} satisfies Record<IconName, unknown>;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = icons[name];
  return <Component aria-hidden strokeWidth={1.5} {...props} />;
}
