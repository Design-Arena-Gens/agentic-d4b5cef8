"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";

const navLinks = [
  { label: "解决方案", href: "#solutions" },
  { label: "产品优势", href: "#features" },
  { label: "成功案例", href: "#case-studies" },
  { label: "关于我们", href: "#about" }
];

const featureBlocks = [
  {
    icon: "⚡",
    title: "实时洞察",
    description:
      "结合 AI 与数据可视化，让业务指标、用户行为、营销投放一览无遗。",
    bullets: ["统一数据看板", "异常即刻告警", "高管实时报告"]
  },
  {
    icon: "🧠",
    title: "智能体验",
    description:
      "以多模态智能交互打造沉浸式客户旅程，实现个性化推荐与自动化服务。",
    bullets: ["AI 智能顾问", "个性化推荐引擎", "自动化工作流"]
  },
  {
    icon: "🛡️",
    title: "企业级安全",
    description:
      "多层安全机制与合规认证，保障数据、身份与业务的持续安全可信。",
    bullets: ["零信任访问控制", "全链路加密", "ISO/CSA 合规"]
  }
];

const solutionRows = [
  {
    title: "智能营销中台",
    description:
      "沉淀企业客户资产，构建营销策略模型，实现从线索捕获到转化闭环。",
    metrics: ["17% 转化率提升", "3 周上线", "8x 自动化效率"]
  },
  {
    title: "数字化运营中心",
    description:
      "打通线下线上触点，实时监控运营指标，驱动决策与团队协作。",
    metrics: ["15 个场景模板", "24/7 数据监控", "50+ 数据源接入"]
  },
  {
    title: "智能客服助手",
    description:
      "融合 NLP 与语音识别，实现全天候智能客服与知识库自学习。",
    metrics: ["95% 解决率", "60% 人工成本节省", "5min 快速训练"]
  }
];

const testimonials = [
  {
    quote:
      "NebulaVision 帮我们把复杂的业务流程智能化，团队可以聚焦真正的创新。上线后三个月，我们的会员留存率提升了 23%。",
    name: "李芸",
    role: "首席数字官",
    company: "Aether Retail"
  },
  {
    quote:
      "从数据治理到智能分析的整合方案，为我们提供了可靠的增长引擎。全新的官网体验也让品牌认知焕然一新。",
    name: "Carlos Mendes",
    role: "增长副总裁",
    company: "Nova Cloud"
  }
];

const faqs = [
  {
    question: "如何开始使用 NebulaVision？",
    answer:
      "预约 30 分钟体验，专家将根据您的行业场景快速搭建演示环境，支持全程远程协作。"
  },
  {
    question: "支持哪些系统接入？",
    answer:
      "我们已与超过 50 个主流 CRM、ERP、营销与客服系统深度集成，也提供开放 API 接口。"
  },
  {
    question: "数据安全如何保障？",
    answer:
      "平台符合 ISO 27001、CSA STAR 等国际标准，支持私有化部署与多地域容灾备份。"
  }
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/60 to-slate-950 pointer-events-none" />
      <div className="noise-bg">
        <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-lg font-semibold text-slate-950">
                N
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-300">
                  NebulaVision
                </p>
                <p className="text-xs text-slate-500">
                  点亮企业未来的智能官网引擎
                </p>
              </div>
            </div>
            <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="hidden items-center gap-3 md:flex">
              <ButtonLink href="#contact" variant="ghost">
                登录控制台
              </ButtonLink>
              <ButtonLink href="#contact" variant="primary">
                预约体验
              </ButtonLink>
            </div>
            <div className="md:hidden">
              <ButtonLink href="#contact" variant="primary" className="px-4 py-2">
                预约体验
              </ButtonLink>
            </div>
          </div>
        </header>

        <main className="mx-auto flex max-w-6xl flex-col gap-32 px-6 pb-32 pt-16 md:pt-24">
          <section className="relative grid gap-16 overflow-hidden rounded-[2.5rem] border border-white/10 bg-slate-900/40 p-10 shadow-elevation md:grid-cols-[1.1fr,0.9fr] md:p-16">
            <div className="absolute inset-0 -z-10 bg-grid-radial opacity-50" />
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col gap-10"
            >
              <div className="inline-flex max-w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-slate-300">
                <span className="h-2 w-2 rounded-full bg-brand-400" />
                新一代智能官网体验
              </div>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
                打造专属的沉浸式官网，将数据、交互与增长闭环在一个界面中。
              </h1>
              <p className="max-w-xl text-base text-slate-300 md:text-lg">
                NebulaVision 将品牌故事、智能交互与业务流程无缝融合。通过 AI
                内容生成、实时数据展示与自动化线索捕获，让官网成为企业的超级增长引擎。
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <ButtonLink href="#contact" className="px-8 py-3">
                  立即预约演示
                </ButtonLink>
                <ButtonLink
                  href="#features"
                  variant="secondary"
                  className="px-8 py-3"
                >
                  查看产品能力
                </ButtonLink>
                <p className="text-sm text-slate-400">
                  7 天内可上线 · 企业级安全保障
                </p>
              </div>
              <div className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-2xl md:grid-cols-3">
                {[
                  { value: "23%", label: "客户留存率提升" },
                  { value: "4.8", label: "上线满意度评分" },
                  { value: "15+", label: "行业成功案例" }
                ].map((stat) => (
                  <div key={stat.label} className="space-y-2">
                    <p className="text-3xl font-semibold text-white">{stat.value}</p>
                    <p className="text-xs uppercase tracking-[0.20em] text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-2xl"
            >
              <div className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                  交互预览
                </p>
                <h2 className="mt-3 text-xl font-semibold text-white">
                  智能官网控制台
                </h2>
              </div>
              <div className="space-y-3 rounded-2xl bg-slate-900/70 p-4">
                {["动态场景构建", "AI 内容生成", "实时数据演示", "线索智能评分"].map(
                  (item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                      className="flex items-center justify-between rounded-xl border border-white/5 bg-white/5 px-4 py-3 text-sm text-slate-200"
                    >
                      <span>{item}</span>
                      <span className="text-xs text-brand-200">实时运行中</span>
                    </motion.div>
                  )
                )}
              </div>
              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-brand-500/20 to-brand-300/10 p-4 text-sm text-slate-200">
                <p className="text-xs uppercase tracking-[0.25em] text-brand-200">
                  洞察速递
                </p>
                <p className="mt-2 text-slate-100">
                  今日新增 327 条高潜线索，其中 64% 来自官网智能引导。
                </p>
              </div>
            </motion.div>
          </section>

          <section id="features" className="flex flex-col gap-12">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                  赋能企业官网
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                  三大核心能力，打造让人无法忽视的体验
                </h2>
              </div>
              <p className="max-w-xl text-sm text-slate-400">
                将品牌故事、数智洞察与业务转化整合于同一页面，让访客每一次浏览都成为推动增长的机会。
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {featureBlocks.map((feature, idx) => (
                <motion.article
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="group flex flex-col gap-4 rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-2xl transition hover:-translate-y-1 hover:border-brand-400/40"
                >
                  <span className="text-3xl">{feature.icon}</span>
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm text-slate-300">{feature.description}</p>
                  <ul className="mt-2 space-y-2 text-sm text-slate-400">
                    {feature.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-300" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </section>

          <section
            id="solutions"
            className="flex flex-col gap-10 rounded-[2.5rem] border border-white/5 bg-slate-900/40 p-10 md:p-14"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                  行业解决方案
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                  针对不同场景的高性能增长引擎
                </h2>
              </div>
              <ButtonLink href="#contact" variant="secondary">
                获取专属解决方案
              </ButtonLink>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {solutionRows.map((solution, idx) => (
                <motion.div
                  key={solution.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="flex flex-col gap-6 rounded-3xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl"
                >
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {solution.title}
                    </h3>
                    <p className="mt-3 text-sm text-slate-300">{solution.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.25em] text-brand-200">
                    {solution.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-full border border-brand-200/30 px-4 py-2 text-[0.65rem] text-brand-100"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                  <ButtonLink href="#contact" variant="ghost" className="justify-start px-0">
                    查看更多 →
                  </ButtonLink>
                </motion.div>
              ))}
            </div>
          </section>

          <section id="case-studies" className="flex flex-col gap-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                  成功案例
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                  被全球创新企业信赖
                </h2>
              </div>
              <p className="max-w-lg text-sm text-slate-400">
                我们与科技、零售、金融与教育等行业领军企业合作，用智能化官网体验激活品牌势能。
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {testimonials.map((testimonial, index) => (
                <motion.figure
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="flex h-full flex-col gap-6 rounded-3xl border border-white/5 bg-gradient-to-br from-white/10 to-white/5 p-8 backdrop-blur-xl"
                >
                  <p className="text-lg text-slate-200">“{testimonial.quote}”</p>
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <div>
                      <p className="font-semibold text-white">{testimonial.name}</p>
                      <p>
                        {testimonial.role} · {testimonial.company}
                      </p>
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em]">
                      Verified
                    </span>
                  </div>
                </motion.figure>
              ))}
            </div>
          </section>

          <section
            id="about"
            className="flex flex-col gap-8 rounded-[2.5rem] border border-white/5 bg-slate-900/40 p-10 md:p-14"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                  关于
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                  我们是一支以体验驱动的产品团队
                </h2>
              </div>
              <p className="max-w-xl text-sm text-slate-400">
                由前字节跳动、Shopify、Adobe 核心成员组成，拥有跨行业数字体验交付经验。我们相信官网不仅是信息展示，更是企业与客户互动的第一现场。
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "跨学科团队",
                  copy: "设计、策略、数据科学与工程一体协作，确保体验与增长并重。"
                },
                {
                  title: "持续迭代",
                  copy: "基于用户洞察和 A/B 实验，让官网始终保持高转化与高留存。"
                },
                {
                  title: "共创模式",
                  copy: "提供策略咨询、体验设计、技术实现与运营支持的一站式服务。"
                }
              ].map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="rounded-3xl border border-white/5 bg-white/5 p-6 text-sm text-slate-300 backdrop-blur-xl"
                >
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-300">{item.copy}</p>
                </motion.div>
              ))}
            </div>
          </section>

          <section id="faq" className="flex flex-col gap-8">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
                FAQ
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
                常见问题
              </h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="rounded-3xl border border-white/5 bg-white/5 p-6 text-sm text-slate-300 backdrop-blur-xl"
                >
                  <h3 className="text-base font-semibold text-white">
                    {faq.question}
                  </h3>
                  <p className="mt-3 leading-relaxed text-slate-300">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </section>
        </main>

        <footer id="contact" className="border-t border-white/10 bg-slate-950/80">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 md:flex-row md:items-center md:justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-lg font-semibold text-slate-950">
                  N
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-300">
                    NebulaVision
                  </p>
                  <p className="text-xs text-slate-500">
                    让官网成为企业的未来引擎。
                  </p>
                </div>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                即刻预约 30 分钟体验，了解如何在 7 天内打造专属的智能化官网。
              </p>
              <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                <span>© {new Date().getFullYear()} NebulaVision Inc.</span>
                <span>浙 ICP 备 20000001 号</span>
              </div>
            </div>
            <form className="flex w-full max-w-md flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-200 backdrop-blur-xl">
              <h3 className="text-lg font-semibold text-white">预约体验</h3>
              <p className="text-xs text-slate-400">
                填写信息，我们会在 1 个工作日内与您联系，提供定制化方案。
              </p>
              <div className="grid gap-3">
                <input
                  type="text"
                  name="name"
                  placeholder="您的姓名"
                  className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-300 focus:outline-none"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="公司邮箱"
                  className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-300 focus:outline-none"
                  required
                />
                <textarea
                  name="message"
                  rows={3}
                  placeholder="您关注的场景或需求"
                  className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-brand-300 focus:outline-none"
                />
              </div>
              <ButtonLink href="#" className="justify-center">
                提交需求
              </ButtonLink>
            </form>
          </div>
        </footer>
      </div>
    </div>
  );
}
