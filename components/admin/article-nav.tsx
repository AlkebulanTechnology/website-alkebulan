export default function ArticleNav() {
    return (
        <header className="h-16 bg-white border-b border-zinc-200 flex items-center justify-between px-8 flex-shrink-0 z-20">
            <div className="flex items-center gap-4">
                <nav className="flex text-sm text-zinc-500">
                    <a
                        href="#"
                        className="hover:text-zinc-900 transition-colors"
                    >
                        Contenu
                    </a>
                    <span className="mx-2 text-zinc-300">/</span>
                    <span className="font-medium text-zinc-900">Éditeur</span>
                </nav>
                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700 text-xs font-medium border border-amber-200">
                    Brouillon
                </span>
            </div>
            <div className="flex items-center gap-3">
                <span className="text-xs text-zinc-400 mr-2">
                    Dernière sauvegarde il y a 2m
                </span>
                <button className="px-4 py-2 text-sm font-medium text-zinc-600 bg-white border border-zinc-300 rounded-md hover:bg-zinc-50 focus:ring-2 focus:ring-zinc-200 transition-all shadow-sm">
                    Prévisualiser
                </button>
                <button className="px-4 py-2 text-sm font-medium text-white bg-zinc-900 rounded-md hover:bg-zinc-800 focus:ring-2 focus:ring-zinc-900 focus:ring-offset-2 transition-all shadow-sm flex items-center gap-2">
                    Publier
                    <i
                        data-lucide="arrow-up-right"
                        className="w-4 h-4 text-zinc-400"
                    ></i>
                </button>
            </div>
        </header>
    );
}
