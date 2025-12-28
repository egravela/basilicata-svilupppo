import { FileText, Download, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatFileSize } from '@/lib/utils/format';
import { cn } from '@/lib/utils';

interface Document {
  titolo: string;
  url: string;
  filename?: string;
  filesize?: number;
}

interface DocumentListProps {
  documents: Document[];
  title?: string;
  className?: string;
}

export function DocumentList({ documents, title, className }: DocumentListProps) {
  if (!documents || documents.length === 0) return null;

  return (
    <div className={cn('', className)}>
      {title && (
        <h3 className="text-lg font-semibold text-[#003E58] mb-3">{title}</h3>
      )}
      <ul className="space-y-2">
        {documents.map((doc, index) => (
          <li key={index}>
            <a
              href={doc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 p-3 rounded-lg border border-border hover:border-[#4274BE] hover:bg-[#6EC1E4]/5 transition-colors group"
            >
              <div className="shrink-0 p-2 bg-[#6EC1E4]/10 rounded-lg text-[#4274BE] group-hover:bg-[#4274BE] group-hover:text-white transition-colors">
                <FileText className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-[#54595F] group-hover:text-[#4274BE] transition-colors truncate">
                  {doc.titolo || doc.filename || 'Documento'}
                </p>
                {doc.filesize && (
                  <p className="text-sm text-[#7A7A7A] mt-0.5">
                    {formatFileSize(doc.filesize)}
                  </p>
                )}
              </div>
              <Download className="h-4 w-4 shrink-0 text-[#7A7A7A] group-hover:text-[#4274BE] transition-colors" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface LinkListProps {
  links: { titolo: string; url: string }[];
  title?: string;
  className?: string;
}

export function LinkList({ links, title, className }: LinkListProps) {
  if (!links || links.length === 0) return null;

  return (
    <div className={cn('', className)}>
      {title && (
        <h3 className="text-lg font-semibold text-[#003E58] mb-3">{title}</h3>
      )}
      <ul className="space-y-2">
        {links.map((link, index) => (
          <li key={index}>
            <Button
              variant="outline"
              asChild
              className="w-full justify-start hover:border-[#4274BE] hover:bg-[#6EC1E4]/5"
            >
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink className="h-4 w-4 mr-2 text-[#4274BE]" />
                {link.titolo}
              </a>
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}

