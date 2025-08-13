export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 py-6 mt-10">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
                <p className="text-sm">&copy; {new Date().getFullYear()} My Website. All rights reserved.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <a href="https://example.com" className="hover:text-white transition">
                        Privacy Policy
                    </a>
                    <a href="https://example.com" className="hover:text-white transition">
                        Terms of Service
                    </a>
                </div>
            </div>
        </footer>
    );
}