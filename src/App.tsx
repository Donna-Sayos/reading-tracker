import { useState, useEffect } from 'react';
import { FiBook, FiSun, FiMoon, FiSearch } from 'react-icons/fi';

// Components
import BookCard from './components/BookCard';
import StatsBar from './components/StatsBar'; 

// types/Interface
import { Book, OpenLibraryBook } from './types';

export default function App() {
    const [isDarkMode, setIsDarkMode] = useState<boolean>(() => localStorage.getItem('theme') === 'dark');
    const [books, setBooks] = useState<Book[]>(() => JSON.parse(localStorage.getItem('library') || '[]'));
    const [results, setResults] = useState<OpenLibraryBook[]>([]);
    const [query, setQuery] = useState<string>('');
    const [filter, setFilter] = useState<string>('All');
    const [sort, setSort] = useState<string>('Newest');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null); 

    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDarkMode);
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    }, [isDarkMode]);

    useEffect(() => { 
        localStorage.setItem('library', JSON.stringify(books)); 
    }, [books]);

    const searchBooks = async () => {
        if (!query) return;
        setIsLoading(true);
        setError(null); // reset error state
        try {
            const res = await fetch(`https://openlibrary.org/search.json?q=${query}&limit=5`);
            
            if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
            
            const data = await res.json();
            setResults(data.docs || []);
        } catch (err) {
            console.error("Failed to fetch books:", err);
            setError("Failed to search books. Please try again."); // set error state
            setResults([]);
        } finally {
            setIsLoading(false);
        }
    };

    const addBooks = (b: OpenLibraryBook) => {
        if (!books.find(el => el.id === b.key)) {
            setBooks([...books, { 
                id: b.key, 
                title: b.title, 
                author: b.author_name?.[0] || 'Unknown', 
                status: 'To Read', 
                timestamp: Date.now(), 
                coverId: b.cover_i ? b.cover_i.toString() : undefined,
                first_publish_year: b.first_publish_year,
                edition_count: b.edition_count
            }]);
            setResults([]); setQuery('');
        }
    };

    const displayed = books.filter(b => filter === 'All' ? true : b.status === filter).sort((a, b) => {
        switch (sort) {
            case 'A-Z': return a.title.localeCompare(b.title);
            case 'Z-A': return b.title.localeCompare(a.title);
            case 'Oldest': return a.timestamp - b.timestamp;
            default: return b.timestamp - a.timestamp; // Newest
        }
    });

    return (
        <div className="min-h-screen bg-light-1 dark:bg-dark-1 text-dark-1 dark:text-white p-6 transition-colors duration-300">
            <header className="max-w-4xl mx-auto mb-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold flex items-center gap-3"><FiBook /> Reading Tracker</h1>
                    <button type="button" onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 bg-light-2 dark:bg-dark-2 hover:bg-light-3 dark:hover:bg-dark-3 rounded transition" aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}>
                        {isDarkMode ? <FiSun /> : <FiMoon />}
                    </button>
                </div>
                
                {/* Search Section */}
                <div className="flex gap-2 mb-6">
                    <input className="border border-light-3 p-2 rounded flex-grow dark:bg-dark-3 dark:border-dark-4" placeholder="Search books..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search library" />
                    <button 
                        type="button" 
                        onClick={searchBooks} 
                        disabled={isLoading} 
                        className="bg-light-5 dark:bg-dark-5 
                                hover:bg-light-4 dark:hover:bg-dark-4 
                                disabled:hover:bg-light-5 dark:disabled:hover:bg-dark-5 
                                disabled:cursor-not-allowed
                                px-4 py-2 rounded transition disabled:opacity-50" 
                        aria-label="Search"
                    >
                        {isLoading ? "..." : <FiSearch />}
                    </button>
                    <select onChange={(e) => setFilter(e.target.value)} className="border border-light-3 p-2 rounded dark:bg-dark-3 hover:bg-light-2 dark:hover:bg-dark-2 transition cursor-pointer" aria-label="Filter books by status">
                        <option value="All">All</option><option value="To Read">To Read</option><option value="Reading">Reading</option><option value="Finished">Finished</option>
                    </select>
                    <select onChange={(e) => setSort(e.target.value)} className="border border-light-3 p-2 rounded dark:bg-dark-3 hover:bg-light-2 dark:hover:bg-dark-2 transition cursor-pointer" aria-label="Sort books by order">
                        <option value="Newest">Newest</option><option value="Oldest">Oldest</option><option value="A-Z">A-Z</option><option value="Z-A">Z-A</option>
                    </select>
                </div>

                {/* Error message */}
                {error && <p className="text-red-500 mb-4">{error}</p>}

                <div className="grid grid-cols-1 gap-2 mb-8">
                    {results.map(b => (
                        <div key={b.key} className="flex justify-between p-2 bg-white dark:bg-dark-2 rounded text-sm shadow-sm">
                            {b.title} <button type="button" onClick={() => addBooks(b)} className="text-sky-600 dark:text-sky-400 font-bold hover:underline" aria-label={`Add ${b.title} to your library`}>Add</button>
                        </div>
                    ))}
                </div>
            </header>

            <StatsBar books={books} />

            {/* Book Card Lists */}
            {books.length === 0 ? (
                <p className="text-center text-light-3 dark:text-light-4">Your library is empty. Search for books to get started!</p>
            ) : (
                <main className="max-w-4xl mx-auto space-y-8">
                    {['To Read', 'Reading', 'Finished'].map((status) => {
                        const statusBooks = displayed.filter(b => b.status === status);
                        if (statusBooks.length === 0) return null;

                        return (
                            <section key={status}>
                                <h2 className="text-xl font-bold mb-4 text-light-3 dark:text-light-4 uppercase tracking-wider">
                                    {status === 'To Read' ? 'Plan to Read' : 
                                     status === 'Reading' ? 'Currently Reading' : 'Finished Books'}
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {statusBooks.map(b => (
                                        <BookCard 
                                            key={b.id} 
                                            book={b} 
                                            onUpdate={(id, s, r) => setBooks(books.map(x => x.id === id ? {...x, status: s, rating: r} : x))} 
                                            onRemove={(id) => setBooks(books.filter(x => x.id !== id))} 
                                        />
                                    ))}
                                </div>
                            </section>
                        );
                    })}
                </main>
            )}
        </div>
    );
}