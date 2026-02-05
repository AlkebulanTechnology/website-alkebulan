const DashboardFooter = () => {
    return (
        <footer className="mt-12 mb-4 relative border-t border-zinc-200 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
                <span>© 2025 Platform Inc. v1.0.0</span>
                <div className="flex gap-4">
                    <a href="#" className="hover:text-gray-600">
                        Aide
                    </a>
                    <a href="#" className="hover:text-gray-600">
                        Confidentialité
                    </a>
                    <a href="#" className="hover:text-gray-600">
                        Conditions
                    </a>
                </div>
            </div>
        </footer>
    );
};
export default DashboardFooter;
