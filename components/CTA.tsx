export default function CTA() {
    return (
        <section className="py-32 px-6">
            <div className="container mx-auto">
                <div className="relative glass p-12 md:p-20 rounded-[3rem] overflow-hidden text-center purple-glow border-primary/20">
                    <div className="absolute top-0 left-0 w-full h-full bg-primary/10 -z-10 blur-3xl rounded-full translate-y-1/2"></div>

                    <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                        글쓰기를 혁신할 <br /> 준비가 되셨나요?
                    </h2>
                    <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto mb-12">
                        10,000명 이상의 작가와 마케터들이 이미 WriteFlow를 사용하고 있습니다.
                    </p>

                    <button className="bg-white text-primary hover:bg-white/90 px-10 py-5 rounded-full text-xl font-bold transition-all hover:scale-105 mb-6">
                        무료 체험 시작
                    </button>

                    <p className="text-muted text-sm italic">
                        신용카드 정보 필요 없음 • 7일간 무료 체험
                    </p>
                </div>
            </div>
        </section>
    );
}
