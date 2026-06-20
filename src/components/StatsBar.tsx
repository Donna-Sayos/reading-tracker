// types/Interface
import { Book } from '../types';

export default function StatsBar({ books }: { books: Book[] }) {
    const toRead = books.filter(b => b.status === 'To Read').length;
    const reading = books.filter(b => b.status === 'Reading').length;
    const finished = books.filter(b => b.status === 'Finished').length;
    
    const finishedBooks = books.filter(b => b.status === 'Finished' && b.rating);
    const avgRating = finishedBooks.length 
        ? (finishedBooks.reduce((acc, b) => acc + (b.rating || 0), 0) / finishedBooks.length).toFixed(1) 
        : 0;

    return (
        <div className="bg-white dark:bg-dark-3 p-4 rounded-xl shadow-sm mb-6 flex gap-6 text-sm border border-light-2 dark:border-dark-4">
            <p>To Read: <strong>{toRead}</strong></p>
            <p>Reading: <strong>{reading}</strong></p>
            <p>Finished: <strong>{finished}</strong></p>
            <p>Avg Rating: <strong>{avgRating}</strong></p>
        </div>
    );
}