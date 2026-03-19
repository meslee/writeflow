import { Sparkles, CheckCircle, MessageSquareText, Languages, LayoutTemplate, Users } from 'lucide-react';

const features = [
    {
        name: 'AI 글쓰기 어시스턴트',
        description: '클릭 한 번으로 고품질의 블로그 포스트, 이메일, 마케팅 문구를 생성합니다.',
        icon: Sparkles,
    },
    {
        name: '언제나 완벽한 문법',
        description: '복잡한 문장도 실시간 교정을 통해 신뢰할 수 있는 전문적인 글쓰기를 지원합니다.',
        icon: CheckCircle,
    },
    {
        name: '브랜드 목소리 최적화',
        description: '브랜드의 고유한 톤앤매너를 학습하여 모든 채널에서 일관된 목소리를 유지합니다.',
        icon: MessageSquareText,
    },
    {
        name: '글로벌 다국어 지원',
        description: '50개 이상의 언어로 자연스럽게 작성하여 전 세계 고객과 원활하게 소통하세요.',
        icon: Languages,
    },
    {
        name: '100+ 전문 템플릿',
        description: '보고서, 보도자료, 광고 카피 등 용도에 맞는 100개 이상의 검증된 템플릿을 제공합니다.',
        icon: LayoutTemplate,
    },
    {
        name: '실시간 협업 도구',
        description: '팀원들과 실시간으로 문서를 공유하고 피드백을 주고받으며 생산성을 극대화합니다.',
        icon: Users,
    },
];

export default function Features() {
    return (
        <section id="features" className="py-24 bg-white sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-sm/7 font-semibold text-indigo-600 uppercase tracking-widest">Features</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        당신의 글쓰기를 변화시킬 강력한 기능
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3">
                        {features.map((feature) => (
                            <div key={feature.name} className="flex flex-col bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-colors border border-gray-100/50 shadow-sm">
                                <dt className="flex items-center gap-x-3 text-lg font-semibold leading-7 text-gray-900">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100">
                                        <feature.icon className="h-6 w-6 text-indigo-600" aria-hidden="true" />
                                    </div>
                                    {feature.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                    <p className="flex-auto">{feature.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}
