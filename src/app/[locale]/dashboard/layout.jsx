import StudentShell from "@/components/student/StudentShell";
import { setRequestLocale } from "next-intl/server";
import { privateMeta } from "@/lib/meta";

export const generateMetadata = ({ params }) => privateMeta(params, "Student");

export default async function DashboardLayout({ children, params }) {
  setRequestLocale((await params).locale);
  return <StudentShell>{children}</StudentShell>;
}
