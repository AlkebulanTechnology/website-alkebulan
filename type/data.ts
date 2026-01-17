import { User } from '@supabase/supabase-js';

export type Category = {
    id: string;
    label: string;
};

export type Article = {
    id: string;
    title: string;
    content: Record<string, string>;
    image_url: string;
    category: Category;
    user: User;
};
