export default function MainContent() {
    return (
        <div className="flex-1 overflow-auto flex flex-col lg:flex-row">
            <div className="flex-1 p-8 max-w-4xl mx-auto w-full">
                <input
                    type="text"
                    placeholder="Titre de l'article..."
                    className="w-full text-4xl font-semibold tracking-tight text-zinc-900 placeholder-zinc-300 border-none outline-none bg-transparent mb-8 focus:ring-0 p-0"
                    value="L'avenir de l'architecture serverless en 2024"
                />
            </div>
        </div>
    );
}
