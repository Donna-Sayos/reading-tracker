import { FiTrash2, FiArrowRight, FiStar } from 'react-icons/fi';

// types/Interface
import { Props } from '../types';

export default function BookCard({ book, onUpdate, onRemove }: Props) {
    return (
        <article className="p-4 bg-white dark:bg-dark-3 border-l-4 border-l-light-4 dark:border-l-dark-5 rounded-r-xl border border-light-2 dark:border-dark-4 flex gap-4 transition hover:shadow-xl">
            <div className="w-20 bg-light-2 dark:bg-dark-4 flex items-center justify-center text-xs text-light-3 dark:text-light-4 shrink-0 overflow-hidden">
                {book.coverId ? <img src={`https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`} alt={`Cover for ${book.title}`} /> : "No Cover"}
            </div>
            
            <div className="flex flex-col flex-grow">
                <h3 className="font-bold text-dark-1 dark:text-light-1">{book.title}</h3>
                <p className="text-sm text-light-3 dark:text-light-4 mb-1">{book.author}</p>
                
                <div className="flex gap-3 text-[10px] text-light-3 dark:text-light-5 uppercase tracking-wide mb-2">
                    {book.first_publish_year && <span>Published: {book.first_publish_year}</span>}
                    {book.edition_count && <span>Editions: {book.edition_count}</span>}
                </div>

                {book.status === 'Finished' && (
                    <div className="flex gap-1 mb-3">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button key={star} type="button" onClick={() => onUpdate(book.id, 'Finished', star)} aria-label={`Rate ${star} stars`}>
                                <FiStar className={star <= (book.rating || 0) ? "fill-yellow-400 text-yellow-400" : "text-light-3"} />
                            </button>
                        ))}
                    </div>
                )}
                
                <div className="flex gap-2 mt-auto">
                    {book.status !== 'Finished' && (
                        <button type="button" onClick={() => onUpdate(book.id, book.status === 'To Read' ? 'Reading' : 'Finished')} className="text-xs bg-light-5 dark:bg-dark-5 hover:bg-light-4 dark:hover:bg-dark-4 text-white px-3 py-1 rounded-full transition">
                            {book.status === 'To Read' ? 'Start' : 'Finish'} <FiArrowRight className="inline"/>
                        </button>
                    )}
                    <button type="button" aria-label={`Delete ${book.title}`} onClick={() => onRemove(book.id)} className="text-light-3 hover:text-red-500 transition ml-auto"><FiTrash2 /></button>
                </div>
            </div>
        </article>
    );
}