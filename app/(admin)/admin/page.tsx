import ArticleNav from '@/components/admin/article-nav';
import MainContent from '@/components/admin/main-content';

export default function Page() {
    return (
        <main className="flex-1 md:ml-64 flex flex-col h-full overflow-hidden">
            <ArticleNav />
            <MainContent />
        </main>
    );
}
