export default function Footer() {
    return (
        <footer className="bg-white px-6 py-12 md:flex md:items-center md:justify-between lg:px-8 border-t border-gray-100">
            <div className="flex justify-center flex-col md:flex-row items-center gap-4 md:order-2">
                <div className="flex space-x-6">
                    <a href="#" className="text-sm font-medium text-gray-400 hover:text-gray-900 transition-colors">
                        Terms
                    </a>
                    <a href="#" className="text-sm font-medium text-gray-400 hover:text-gray-900 transition-colors">
                        Privacy
                    </a>
                    <a href="#" className="text-sm font-medium text-gray-400 hover:text-gray-900 transition-colors">
                        Contact
                    </a>
                </div>
            </div>
            <div className="mt-8 md:order-1 md:mt-0">
                <div className="flex flex-col items-center md:items-start">
                    <span className="text-xl font-bold text-indigo-600 mb-2">WriteFlow</span>
                    <p className="text-center text-sm leading-5 text-gray-400">
                        &copy; 2026 WriteFlow Inc. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
