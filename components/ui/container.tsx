const Container = ({ children }: Readonly<{ children: React.ReactNode }>) => {
    return (
        <div className="w-full max-w-full max-sm:px-4 sm:px-4 md:px-[94px] lg:px-[94px] py-12 min-h-full">
            {children}
        </div>
    );
};

export default Container;
