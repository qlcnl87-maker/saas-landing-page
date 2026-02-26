export default function Features() {
    const features = [
        {
            title: "AI Writing Assistant",
            desc: "클릭 한 번으로 고품질 콘텐츠를 생성하고 아이디어를 확장하세요.",
            icon: (
                <svg className="text-purple-400" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /><path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" /></svg>
            )
        },
        {
            title: "Grammar",
            desc: "고급 문법 교정 엔진으로 언제나 완벽하고 전문적인 문장을 구사하세요.",
            icon: (
                <svg className="text-green-400" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
            )
        },
        {
            title: "Tone of Voice",
            desc: "브랜드 목소리에 맞춰 격식 있는 말투부터 친근한 말투까지 자유롭게 조절하세요.",
            icon: (
                <svg className="text-orange-400" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
            )
        },
        {
            title: "Multilingual",
            desc: "100개 이상의 언어로 번역하고 전 세계 고객에게 빠르게 다가가세요.",
            icon: (
                <svg className="text-blue-400" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
            )
        },
        {
            title: "Templates",
            desc: "블로그, 이메일, 소셜 미디어 등 100개 이상의 맞춤형 템플릿을 제공합니다.",
            icon: (
                <svg className="text-pink-400" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></svg>
            )
        },
        {
            title: "Collaboration",
            desc: "팀원들을 초대하여 실시간으로 함께 문서를 작성하고 편집하세요.",
            icon: (
                <svg className="text-purple-400" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
            )
        }
    ];

    return (
        <section id="features" className="py-32 px-6">
            <div className="container mx-auto">
                <div className="mb-20">
                    <span className="text-primary text-sm font-bold uppercase tracking-widest mb-4 inline-block">Features</span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        모든 글쓰기요구사항을 충족합니다
                    </h2>
                    <p className="text-muted text-lg max-w-2xl leading-relaxed">
                        WriteFlow가 제공하는 강력한 기능을 확인해보세요. 작가, 마케터, 학생 모두에게 유용합니다.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="glass p-8 rounded-2xl hover:border-primary/50 transition-all hover:-translate-y-1 group">
                            <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
                            <p className="text-muted leading-relaxed uppercase">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
