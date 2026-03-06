import { ScreenHeader } from '../components/ScreenHeader';
import { mockBooks, mockSubjects } from '../data/mockData';
import { BookOpen, Plus } from 'lucide-react';

export function Books() {
  const getSubjectColor = (id?: string) => mockSubjects.find(s => s.id === id)?.colorHex || '#1A1A1A';

  return (
    <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-300">
      <ScreenHeader
        title="Books"
        description="Reading list and progress tracker."
      >
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-surface rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors">
          <Plus className="w-4 h-4" /> Add Book
        </button>
      </ScreenHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mockBooks.map(book => {
          const progress = Math.round((book.currentPage / book.totalPages) * 100);

          return (
            <div key={book.id} className="machined-card group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 bg-surface border-border hover:border-primary/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-highlight/50 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />

              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center justify-center w-12 h-16 bg-highlight rounded shadow-sm border border-border group-hover:border-primary/20 transition-colors relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/10" />
                  <BookOpen className="w-6 h-6 text-secondary/50 group-hover:text-primary transition-colors" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-primary px-2 py-1 rounded bg-highlight border border-border">
                    {progress}%
                  </span>
                </div>
              </div>

              <div className="mb-6 flex-1">
                <h3 className="text-lg font-bold text-primary leading-tight mb-1 group-hover:text-accent transition-colors line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-sm font-medium text-secondary">{book.author}</p>
                {book.subjectId && (
                  <div className="mt-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: getSubjectColor(book.subjectId) }} />
                    <span className="text-xs font-medium text-secondary uppercase tracking-wider">
                      {mockSubjects.find(s => s.id === book.subjectId)?.name || 'General'}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-auto space-y-3">
                <div className="flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono font-bold text-secondary uppercase tracking-widest mb-0.5">Progress</span>
                    <span className="text-sm font-medium text-primary">
                      <span className="font-bold">{book.currentPage}</span> / {book.totalPages}
                    </span>
                  </div>
                </div>

                <div className="h-1.5 w-full bg-highlight rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-700 ease-out group-hover:bg-accent"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <button className="absolute bottom-6 right-6 w-8 h-8 rounded-full bg-primary text-surface flex items-center justify-center shadow-md opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <BookOpen className="w-4 h-4 ml-0.5" />
              </button>
            </div>
          );
        })}

        <button className="machined-card border-dashed border-2 hover:border-solid hover:bg-highlight hover:border-primary/30 flex flex-col items-center justify-center min-h-[320px] text-secondary hover:text-primary transition-all group">
          <div className="w-16 h-16 rounded-full bg-surface shadow-sm border border-border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Plus className="w-8 h-8" />
          </div>
          <span className="font-medium">Add New Book</span>
        </button>
      </div>
    </div>
  );
}
