const DashboardHeading = ({
    heading,
    subHeading,
    children,
}: {
    heading: string;
    subHeading: string;
    children?: React.ReactNode;
}) => {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
                <h1 className="text-xl font-semibold text-gray-900 tracking-normal">
                    {heading}
                </h1>
                <p className="text-sm text-gray-500 mt-1">{subHeading}</p>
            </div>
            {children}
        </div>
    );
};
export default DashboardHeading;
