export default function CTA() {
    return (
        <section className="bg-gradient-to-br from-[#8a4fff] to-[#6032e6] relative overflow-hidden">
            <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-6">
                        글쓰기의 혁명을 시작할 준비가 되셨나요?
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-indigo-100 mb-10">
                        전 세계 10,000명 이상의 작가, 마케터, 비즈니스 리더와 함께하세요.
                    </p>
                    <div className="mt-10 flex flex-col items-center justify-center gap-y-4 gap-x-6">
                        <a
                            href="#"
                            className="rounded-md bg-white px-8 py-3.5 text-sm font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50 transition-colors"
                        >
                            지금 무료로 체험하기
                        </a>
                        <p className="text-sm text-indigo-200">신용카드 정보가 필요하지 않습니다.</p>
                    </div>
                </div>
            </div>
            <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
        </section>
    );
}
