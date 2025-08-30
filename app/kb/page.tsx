import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function KBPage() {
  const articles = await prisma.knowledgeArticle.findMany({ orderBy: { createdAt: 'desc' } })
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Base de conocimiento</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {articles.map(a => (
          <article key={a.id} className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/70 p-4 shadow-sm">
            <h2 className="font-medium text-slate-900 dark:text-slate-100">{a.title}</h2>
            <p className="text-sm text-gray-600 dark:text-slate-300 mt-1 whitespace-pre-wrap">{a.content}</p>
            {a.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {a.tags.map(t => (
                  <span key={t} className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-700">#{t}</span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}

