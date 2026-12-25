import { formatDate } from '@/lib/format-date';
import { TEXT_LINK_CLASS } from '@/lib/site';

type SourceLastCheckedProps = {
  sourceName: string;
  sourceUrl: string;
  lastChecked: string;
};

export function SourceLastChecked({
  sourceName,
  sourceUrl,
  lastChecked,
}: SourceLastCheckedProps) {
  return (
    <p className="text-ink-2 flex flex-wrap items-center gap-x-3 text-sm leading-relaxed break-words">
      <span>
        Source:{' '}
        <a href={sourceUrl} className={TEXT_LINK_CLASS} rel="noreferrer">
          {sourceName}
        </a>
      </span>
      {/* The dot only shows when both parts fit on one line, so it never starts a wrapped line. */}
      <span className="sm:before:mr-3 sm:before:content-['·']">
        Last checked: {formatDate(lastChecked)}
      </span>
    </p>
  );
}
