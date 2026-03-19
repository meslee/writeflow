'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';

const tiers = [
    {
        name: 'Free',
        id: 'tier-free',
        href: '#',
        priceMonthly: '$0',
        description: '가벼운 글쓰기를 위한 기본 기능',
        features: ['월 5개 문서 생성', '기본 문법 교정', '이메일 지원'],
        mostPopular: false,
    },
    {
        name: 'Pro',
        id: 'tier-pro',
        href: '#',
        priceMonthly: '$19',
        description: '전문적인 작가와 크리에이터를 위한 완벽한 도구',
        features: [
            '무제한 문서 생성',
            '고급 AI 모델 지원',
            '우선순위 지원',
            'API 접근 권한',
        ],
        mostPopular: true,
    },
    {
        name: 'Enterprise',
        id: 'tier-enterprise',
        href: '#',
        priceMonthly: '$49',
        description: '대규모 팀을 위한 강력한 커스텀 기능과 보안',
        features: [
            'Pro의 모든 기능 포함',
            '맞춤형 AI 학습',
            '전담 매니저 배정',
            'SSO 및 보안 기능',
        ],
        mostPopular: false,
    },
];

function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(' ');
}

export default function Pricing() {
    const [annual, setAnnual] = useState(false);

    return (
        <section id="pricing" className="py-24 bg-gray-50 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    <h2 className="text-sm/7 font-semibold text-indigo-600 uppercase tracking-widest">Pricing</h2>
                    <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                        합리적인 플랜으로 시작하세요
                    </p>
                </div>
                <div className="mt-10 flex justify-center items-center gap-x-4">
                    <span className={classNames(annual ? 'text-gray-500' : 'text-gray-900', 'text-sm font-semibold')}>Monthly</span>
                    <button
                        type="button"
                        className="group relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent bg-indigo-600 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2"
                        role="switch"
                        aria-checked={annual}
                        onClick={() => setAnnual(!annual)}
                    >
                        <span
                            aria-hidden="true"
                            className={classNames(
                                annual ? 'translate-x-5' : 'translate-x-0',
                                'pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out'
                            )}
                        />
                    </button>
                    <span className={classNames(!annual ? 'text-gray-500' : 'text-gray-900', 'text-sm font-semibold')}>
                        Yearly <span className="text-indigo-600 ml-1">(20% OFF)</span>
                    </span>
                </div>
                <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-x-8">
                    {tiers.map((tier) => (
                        <div
                            key={tier.id}
                            className={classNames(
                                tier.mostPopular ? 'ring-2 ring-indigo-600 scale-105 z-10' : 'ring-1 ring-gray-200',
                                'rounded-3xl p-8 xl:p-10 bg-white shadow-sm relative'
                            )}
                        >
                            {tier.mostPopular ? (
                                <div className="absolute -top-4 inset-x-0 flex justify-center">
                                    <p className="rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold uppercase leading-5 text-white tracking-widest">
                                        Most Popular
                                    </p>
                                </div>
                            ) : null}
                            <div className="flex items-center justify-between gap-x-4">
                                <h3
                                    id={tier.id}
                                    className={classNames(
                                        tier.mostPopular ? 'text-indigo-600' : 'text-gray-900',
                                        'text-lg font-semibold leading-8 text-left'
                                    )}
                                >
                                    {tier.name}
                                </h3>
                            </div>
                            <p className="mt-6 flex items-baseline gap-x-1 text-left">
                                <span className="text-4xl font-bold tracking-tight text-gray-900">{tier.priceMonthly}</span>
                                <span className="text-sm font-semibold leading-6 text-gray-600">/month</span>
                            </p>
                            <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-600 text-left">
                                {tier.features.map((feature) => (
                                    <li key={feature} className="flex gap-x-3">
                                        <Check className="h-6 w-5 flex-none text-green-500" aria-hidden="true" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <a
                                href={tier.href}
                                aria-describedby={tier.id}
                                className={classNames(
                                    tier.mostPopular
                                        ? 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-500'
                                        : 'text-indigo-600 ring-1 ring-inset ring-indigo-200 hover:ring-indigo-300 bg-white',
                                    'mt-8 block rounded-md py-2.5 px-3 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'
                                )}
                            >
                                {tier.mostPopular ? 'Pro 시작하기' : tier.name === 'Enterprise' ? '문의하기' : '시작하기'}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
