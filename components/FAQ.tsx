"use client";

import { useState } from "react";

export default function FAQ() {
    const faqs = [
        {
            q: "무료 체험 기간은 얼마나 되나요?",
            a: "기본적으로 모든 신규 가입자에게 7일간의 Pro 플랜 무료 체험 기간을 제공합니다. 기간 종료 후에는 자동으로 Free 플랜으로 전환됩니다."
        },
        {
            q: "언제든지 구독을 취소할 수 있나요?",
            a: "네, 설정 페이지에서 언제든지 구독 취소를 신청하실 수 있습니다. 취소 시 이미 결제된 남은 기간 동안은 계속 서비스를 이용하실 수 있습니다."
        },
        {
            q: "내 데이터는 안전하게 보관되나요?",
            a: "WriteFlow는 업계 표준인 256비트 AES 암호화를 사용하여 모든 데이터를 안전하게 보호합니다. 귀하의 데이터는 AI 모델 학습에 사용되지 않습니다."
        },
        {
            q: "단체 할인도 제공하나요?",
            a: "5인 이상의 팀이나 교육 기관을 위한 특별 할인을 제공하고 있습니다. 별도로 문의해주시면 상세히 안내해 드리겠습니다."
        },
        {
            q: "결제 수단은 무엇이 있나요?",
            a: "국내외 모든 주요 신용카드와 간편결제(카카오페이, 네이버페이)를 지원합니다."
        }
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-32 px-6">
            <div className="container mx-auto max-w-3xl">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">자주 묻는 질문</h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="glass rounded-2xl overflow-hidden border-white/5">
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full p-6 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
                            >
                                <span className="font-semibold">{faq.q}</span>
                                <svg
                                    className={`text-muted transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                                    width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                >
                                    <polyline points="6 9 12 15 18 9" />
                                </svg>
                            </button>

                            <div className={`overflow-hidden transition-all duration-300 ${openIndex === index ? 'max-h-40' : 'max-h-0'}`}>
                                <p className="p-6 pt-0 text-muted leading-relaxed">
                                    {faq.a}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
