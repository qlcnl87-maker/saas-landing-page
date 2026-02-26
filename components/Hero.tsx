"use client";

import Image from "next/image";

export default function Hero() {
    return (
        <section className="pt-20 pb-32 px-6 overflow-hidden">
            <div className="container mx-auto text-center flex flex-col items-center">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-8">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                    Start for free today
                </div>

                {/* Title */}
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight max-w-4xl">
                    AI와 함께 <br />
                    <span className="text-gradient">더 빠르게 더 잘 쓰세요</span>
                </h1>

                {/* Description */}
                <p className="text-muted text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
                    아이디어를 단 몇 초 만에 완성된 콘텐츠로 바꿔보세요. <br />
                    블로그 포스트, 이메일, 광고 문구까지 WriteFlow가 해결해드립니다.
                </p>

                {/* Call to Action */}
                <div className="flex flex-col sm:flex-row items-center gap-4 mb-20">
                    <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 purple-glow">
                        무료 체험 시작
                    </button>
                    <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-full text-lg font-bold transition-all flex items-center gap-2">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                        데모 보기
                    </button>
                </div>

                {/* CSS Mockup Placeholder */}
                <div className="relative w-full max-w-5xl aspect-video glass rounded-2xl overflow-hidden purple-glow border-white/5 p-4">
                    <div className="w-full h-full bg-[#0F0421] rounded-xl border border-white/5 flex flex-col overflow-hidden">
                        {/* App Header */}
                        <div className="h-10 border-b border-white/5 flex items-center px-4 gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                            </div>
                            <div className="flex-1 text-center text-[10px] text-muted font-mono opacity-50">app.writeflow.ai/new-project</div>
                        </div>
                        {/* App Content */}
                        <div className="flex-1 flex p-6 gap-6">
                            <div className="w-1/3 flex flex-col gap-4">
                                <div className="h-8 w-full bg-white/5 rounded-lg animate-pulse"></div>
                                <div className="h-4 w-3/4 bg-white/5 rounded-lg animate-pulse"></div>
                                <div className="h-4 w-2/3 bg-white/5 rounded-lg animate-pulse"></div>
                                <div className="mt-auto h-12 w-full bg-primary/20 rounded-xl border border-primary/20"></div>
                            </div>
                            <div className="flex-1 bg-white/[0.02] rounded-xl border border-white/5 p-8 flex flex-col gap-4 relative">
                                <div className="h-10 w-1/4 bg-white/10 rounded-lg"></div>
                                <div className="space-y-3">
                                    <div className="h-3 w-full bg-white/5 rounded-full"></div>
                                    <div className="h-3 w-full bg-white/5 rounded-full"></div>
                                    <div className="h-3 w-4/5 bg-white/5 rounded-full"></div>
                                    <div className="h-3 w-full bg-white/5 rounded-full"></div>
                                    <div className="h-3 w-2/3 bg-white/5 rounded-full"></div>
                                </div>
                                {/* Floating AI Bubble */}
                                <div className="absolute bottom-8 right-8 glass p-4 rounded-xl border-primary/30 flex items-center gap-3 animate-bounce shadow-2xl">
                                    <div className="w-6 h-6 bg-primary rounded-full"></div>
                                    <div className="text-xs text-white semibold">문맥에 맞는 글을 추천할까요?</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
