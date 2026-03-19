export default function Hero() {
    return (
        <section className="relative pt-24 pb-32 overflow-hidden bg-gradient-to-br from-[#6b42ff] via-[#855eff] to-[#5130d2]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center text-white">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 mt-10">
                    AI와 함께 더 빠르게<br className="hidden md:block" /> 잘 쓰세요
                </h1>
                <p className="md:text-xl text-lg mb-10 text-indigo-100 max-w-2xl mx-auto font-light">
                    아이디어를 몇 초 만에 완성된 콘텐츠로 바꿔보세요.<br />
                    WriteFlow는 당신의 가장 강력한 창작 파트너입니다.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
                    <button className="w-full sm:w-auto px-8 py-3 bg-white text-indigo-600 font-bold rounded-md hover:bg-gray-50 transition-colors shadow-lg">
                        무료 체험 시작
                    </button>
                    <button className="w-full sm:w-auto px-8 py-3 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-md hover:bg-white/30 transition-colors border border-white/30">
                        데모 보기
                    </button>
                </div>

                <div className="relative mx-auto max-w-5xl rounded-xl shadow-2xl overflow-hidden border border-white/20 bg-white/5 backdrop-blur aspect-[16/9] flex items-center justify-center">
                    {/* Placeholder for App Screenshot */}
                    <div className="absolute inset-0 bg-[#fbf9f6] rounded-xl flex flex-col pt-8 px-8">
                        <div className="w-64 h-8 bg-gray-200 rounded mb-6"></div>
                        <div className="flex-1 w-full bg-white rounded-t-lg border border-gray-200 shadow-sm"></div>
                    </div>
                </div>
            </div>

            {/* Decorative blurred element */}
            <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-white to-transparent transform translate-y-1/2"></div>
        </section>
    );
}
