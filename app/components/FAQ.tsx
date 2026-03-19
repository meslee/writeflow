'use client';

import { useState } from 'react';
import { Plus, X } from 'lucide-react';

const faqs = [
    {
        id: 1,
        question: "무료 체험은 어떻게 진행되나요?",
        answer: "회원 가입 즉시 Pro 플랜의 모든 기능을 14일 동안 무료로 사용해 보실 수 있습니다. 체험 기간이 종료되어도 별도의 결제 정보가 없다면 자동으로 유료 전환되지 않습니다."
    },
    {
        id: 2,
        question: "언제든지 해지가 가능한가요?",
        answer: "네, 원하실 때 언제든지 서비스를 해지할 수 있습니다. 당월 결제된 금액에 대해서는 사용한 일수만큼 차감 후 환불이 가능합니다."
    },
    {
        id: 3,
        question: "내 데이터는 안전하게 보호되나요?",
        answer: "모든 데이터는 최고 수준의 보안 시스템으로 암호화되어 관리됩니다. 당사는 ISO 27001 등 국제 데이터 보안 표준을 준수하고 있습니다."
    },
    {
        id: 4,
        question: "환불 정책은 어떻게 되나요?",
        answer: "결제 후 7일 이내에는 100% 환불이 가능하며, 7일 이후에는 사용한 일할 기준으로 계산되어 부분 환불처리 됩니다."
    },
    {
        id: 5,
        question: "어떤 결제 수단을 지원하나요?",
        answer: "국내외 주요 신용카드 및 체크카드를 모두 지원하며, 카카오페이, 네이버페이, Toss 간편결제도 가능합니다."
    }
];

export default function FAQ() {
    const [openId, setOpenId] = useState<number | null>(1);

    const toggleFaq = (id: number) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section id="faq" className="py-24 bg-white sm:py-32">
            <div className="mx-auto max-w-3xl px-6 lg:px-8">
                <div className="text-center">
                    <h2 className="text-sm/7 font-semibold text-indigo-600 uppercase tracking-widest">FAQ</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        자주 묻는 질문
                    </p>
                </div>
                <div className="mt-16 space-y-4">
                    {faqs.map((faq) => (
                        <div key={faq.id} className="border border-gray-200 bg-gray-50 rounded-lg">
                            <button
                                className="flex w-full items-center justify-between px-6 py-5 text-left text-gray-900"
                                onClick={() => toggleFaq(faq.id)}
                            >
                                <span className="text-base font-semibold text-gray-900">{faq.question}</span>
                                <span className="ml-6 flex h-7 items-center text-gray-400">
                                    {openId === faq.id ? (
                                        <X className="h-5 w-5" aria-hidden="true" />
                                    ) : (
                                        <Plus className="h-5 w-5" aria-hidden="true" />
                                    )}
                                </span>
                            </button>
                            {openId === faq.id && (
                                <div className="px-6 pb-5 text-gray-600">
                                    <p className="text-sm leading-relaxed">{faq.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
