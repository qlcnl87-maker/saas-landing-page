"use client";

import { useState } from "react";

export default function Pricing() {
    const [isAnnual, setIsAnnual] = useState(false);

    const plans = [
        {
            name: "Free",
            price: "0",
            description: "개인 사용자를 위한 기본적인 기능",
            features: ["월 5회 분석 제공", "기본 문법 교정", "이메일 지원"],
            buttonText: "시작하기",
            recommended: false
        },
        {
            name: "Pro",
            price: isAnnual ? "15" : "19",
            description: "전문 작가 및 콘텐츠 크리에이터를 위한 프리미엄 플랜입니다.",
            features: ["무제한 문서 생성", "고급 AI 문체 변환", "우선 순위 고객 지원", "모든 템플릿 사용 가능"],
            buttonText: "무료 체험 시작",
            recommended: true
        },
        {
            name: "Enterprise",
            price: "49",
            description: "팀과 기업을 위한 완벽한 솔루션",
            features: ["Pro의 모든 기능 포함", "무제한 워크스페이스", "팀원 매니징", "SSO 및 보안 기능"],
            buttonText: "문의하기",
            recommended: false
        }
    ];

    return (
        <section id="pricing" className="py-32 px-6 bg-white/[0.02]">
            <div className="container mx-auto text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">합리적인 요금제</h2>
                <p className="text-muted text-lg mb-12">당신의 성장에 맞는 요금제를 선택하세요</p>

                {/* Toggle */}
                <div className="flex items-center justify-center gap-4 mb-16">
                    <span className={`text-sm ${!isAnnual ? 'text-white' : 'text-muted'}`}>월간 결제</span>
                    <button
                        onClick={() => setIsAnnual(!isAnnual)}
                        className="w-12 h-6 rounded-full bg-white/10 relative p-1 transition-all"
                    >
                        <div className={`w-4 h-4 rounded-full bg-primary transition-all ${isAnnual ? 'translate-x-6' : 'translate-x-0'}`}></div>
                    </button>
                    <div className="flex items-center gap-2">
                        <span className={`text-sm ${isAnnual ? 'text-white' : 'text-muted'}`}>연간 결제</span>
                        <span className="bg-primary/20 text-primary text-[10px] px-2 py-0.5 rounded-full font-bold">20% 할인</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`glass p-8 rounded-3xl flex flex-col text-left transition-all ${plan.recommended ? 'border-primary ring-1 ring-primary purple-glow scale-105 z-10' : 'border-white/5 opacity-80 hover:opacity-100'}`}
                        >
                            {plan.recommended && (
                                <div className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full self-start mb-4">
                                    Recommended
                                </div>
                            )}
                            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-4xl font-bold">${plan.price}</span>
                                <span className="text-muted">/ 월</span>
                            </div>
                            <p className="text-sm text-muted mb-8 h-12 leading-relaxed">{plan.description}</p>

                            <button className={`w-full py-4 rounded-xl font-bold mb-10 transition-all ${plan.recommended ? 'bg-primary text-white hover:bg-primary/90' : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'}`}>
                                {plan.buttonText}
                            </button>

                            <ul className="space-y-4">
                                {plan.features.map((feature, fIndex) => (
                                    <li key={fIndex} className="flex items-center gap-3 text-sm text-muted">
                                        <svg className="text-primary shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
