import * as React from 'react';

interface SubHeadingProps {
    children: React.ReactNode;
}

const SubHeading: React.FC<SubHeadingProps> = ({ children }) => {
    return (
        <div className="text-center z-10 mt-4 w-full flex justify-center text-xl font-medium">
            {children}
        </div>
    );
};

export default SubHeading;
