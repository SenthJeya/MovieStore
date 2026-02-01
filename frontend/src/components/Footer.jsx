import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-primary py-8 border-t border-white/5">
            <div className="text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} MovieStore. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
