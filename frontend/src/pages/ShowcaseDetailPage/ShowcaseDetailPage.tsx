import { useParams, Link, Navigate } from 'react-router-dom'
import { showcases } from '@/data/showcases'
import { ShowcaseDetail } from '@/components/showcase/ShowcaseDetail'
import { Icon } from '@/components/ui/Icon'

export default function ShowcaseDetailPage() {
  const { id } = useParams<{ id: string }>()
  const showcase = showcases.find(s => s.id === id)

  if (!showcase) return <Navigate to="/showcases" replace />

  return (
    <div>
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 mb-6 text-xs font-label uppercase tracking-widest" aria-label="Breadcrumb">
        <Link to="/" className="text-on-surface-variant hover:text-primary transition-colors">HOME</Link>
        <Icon name="chevron_right" size="sm" className="text-on-surface-variant/40" />
        <Link to="/showcases" className="text-on-surface-variant hover:text-primary transition-colors">CASE_STUDIES</Link>
        <Icon name="chevron_right" size="sm" className="text-on-surface-variant/40" />
        <span className="text-primary">{showcase.title}</span>
      </nav>

      <ShowcaseDetail showcase={showcase} />

      {/* Related navigation */}
      <div className="mt-12 pt-6 border-t border-primary/10">
        <Link
          to="/showcases"
          className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label text-xs uppercase tracking-widest"
        >
          <Icon name="arrow_back" size="sm" />
          BACK TO ARCHIVE
        </Link>
      </div>
    </div>
  )
}
