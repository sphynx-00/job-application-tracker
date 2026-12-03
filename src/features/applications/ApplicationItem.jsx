import Badge from "../../components/ui/Badge";
import ListItem from "../../components/ui/ListItem";
import { statuses } from "../../lib/status";
import CompanyLogo from "./CompanyLogo";

export default function ApplicationItem({ title, company, appliedAgo, salary, status, actions }) {
  const badge = statuses[status];

  return (
    <ListItem
      leading={<CompanyLogo name={company} />}
      title={title}
      subtitle={company}
      actions={actions}
      meta={
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {badge && <Badge tone={badge.tone}>{badge.label}</Badge>}
          {appliedAgo}
          {/* In a narrow card (under 15.5rem wide) the salary sits on its own line here, so the text keeps its room */}
          {salary && (
            <span className="w-full font-medium text-gray-900 dark:text-gray-100 @min-[15.5rem]:hidden">{salary}</span>
          )}
        </span>
      }
      trailing={
        salary && (
          <span className="hidden self-end whitespace-nowrap text-sm @min-[15.5rem]:block lg:text-base">{salary}</span>
        )
      }
    />
  );
}