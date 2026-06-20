export interface OpenLibraryBook { 
    key: string; 
    title: string; 
    
    // optional properties
    author_name?: string[]; 
    cover_i?: number;
    first_publish_year?: number;
    edition_count?: number;
}

export interface Book {
    id: string;
    title: string;
    author: string;
    status: 'To Read' | 'Reading' | 'Finished';
    timestamp: number;
    first_publish_year?: number; 
    edition_count?: number; 

    // optional properties
    coverId?: string; 
    rating?: number;
}

export interface Props { 
    book: Book; 
    onUpdate: (id: string, status: Book['status'], rating?: number) => void; 
    onRemove: (id: string) => void;
}