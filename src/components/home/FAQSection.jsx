import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What are the specific benefits of investing in BrainTree Capital\u2019s global portfolios?',
    answer: {
      blocks: [
        { type: 'paragraph', text: 'By investing in one or both of our global portfolios, you can enjoy these 7 benefits:' },
        {
          type: 'numbered',
          items: [
            { title: 'Full Control:', text: 'View your investments and track your portfolio\u2019s performance through the investment platform.' },
            { title: 'No Lock-in:', text: 'No lock-in period or exit fee. You can withdraw your money, subject to account terms and withdrawal processing time.' },
            { title: 'Easy to Use:', text: 'Invest, check and manage your portfolio through a simple digital platform.' },
            { title: 'Global Diversification:', text: 'Invest in global markets, including the US Dollar. This can help spread your investments across different markets and currencies.' },
            { title: 'No-Hassle Rebalancing:', text: 'Portfolio rebalancing is generally carried out by our team every quarter.' },
            { title: 'Regulatory Compliance:', text: 'Our investment process follows the applicable rules for investing in India and the United States.' },
            { title: 'Brokerage Account Protection:', text: 'Eligible investments held with a SIPC-member brokerage may be protected under SIPC rules, subject to their terms and limits. SIPC does not protect against losses due to market changes.' },
          ],
        },
      ],
    },
  },
  {
    question: 'Are these portfolios regulated and compliant with Indian and US laws?',
    answer: {
      blocks: [
        { type: 'paragraph', text: 'Yes. Our investment process is designed to follow the applicable rules and regulations in India and the United States.' },
        {
          type: 'numbered',
          items: [
            { title: 'India — RBI Liberalised Remittance Scheme (LRS):', text: 'The RBI\u2019s LRS allows resident Indians to send money abroad for permitted investments. The annual limit is up to US $250,000 per person, subject to RBI rules.' },
            { title: 'USA — Brokerage and Custody:', text: 'Your investments in Global stocks and ETFs are held through U.S. SIPC-member broker-dealer. These arrangements follow the relevant US rules and regulations.' },
          ],
        },
        { type: 'paragraph', text: 'Eligible securities and cash held with a qualifying SIPC-member brokerage may be protected under SIPC, Upto $500k SIPC does not cover losses caused by market movements.' },
        { type: 'paragraph', text: 'Your investments are held through the brokerage and custody arrangements applicable to your account.' },
      ],
    },
  },
  {
    question: 'How safe is the investment platform?',
    answer: {
      blocks: [
        { type: 'paragraph', text: 'The platform uses security measures designed to help protect your personal and financial information.' },
        {
          type: 'numbered',
          items: [
            { title: 'Data Encryption:', text: 'Client data is protected using 256-bit encryption.' },
            { title: 'Account Security:', text: 'Security measures are designed to help protect your account and reduce the risk of unauthorised access.' },
            { title: 'Investment Protection:', text: 'Your investments are subject to the applicable brokerage, custody and account protection arrangements.' },
            { title: 'Security Practices:', text: 'Measures are in place to help reduce security and fraud risks.' },
          ],
        },
        { type: 'paragraph', text: 'These measures are designed to help protect your information and investments. However, no system can guarantee complete protection against every security threat.' },
        { type: 'paragraph', text: 'Investments are subject to market risks, and the value of your investments may rise or fall.' },
      ],
    },
  },
  {
    question: 'What is the fee for investing through BrainTree Capital?',
    answer: {
      blocks: [
        { type: 'paragraph', text: 'The total annual fee is 2% of your Assets Under Management (AUM).' },
        { type: 'paragraph', text: 'This includes both portfolio management fees and platform fees.' },
      ],
    },
  },
  {
    question: 'What is the minimum investment size?',
    answer: {
      blocks: [
        { type: 'paragraph', text: 'The minimum investment depends on the portfolio you choose.' },
        {
          type: 'bullets',
          items: [
            'BrainTree Wealth Builder: The minimum investment starts at US $10,000.',
            'BrainTree Income Builder: The minimum investment starts at US $300,000.',
          ],
        },
      ],
    },
  },
];

function FaqAnswer({ answer }) {
  return (
    <div className="max-w-[780px] space-y-3 text-[13px] leading-[1.6] text-[#475775] sm:text-[14px]">
      {answer.blocks.map((block, blockIndex) => {
        if (block.type === 'paragraph') {
          return <p key={`paragraph-${blockIndex}`}>{block.text}</p>;
        }

        if (block.type === 'bullets') {
          return (
            <ul key={`bullets-${blockIndex}`} className="list-disc space-y-1 pl-6 marker:text-[#B88721]">
              {block.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          );
        }

        return (
          <ol key={`numbered-${blockIndex}`} className="list-decimal space-y-3 pl-6 marker:font-semibold marker:text-[#B88721]">
            {block.items.map((item) => (
              <li key={item.title}>
                <strong className="font-semibold text-navy">{item.title}</strong>
                {item.text && <> {item.text}</>}
                {item.children && (
                  <ul className="mt-2 list-disc space-y-2 pl-5 marker:text-[#B88721]">
                    {item.children.map((child) => (
                      <li key={child.title}>
                        <strong className="font-semibold text-navy">{child.title}</strong> {child.text}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        );
      })}
      {answer.highlight && (
        <p className="border-l-[3px] border-[#D9AD4B] py-1 pl-4 text-[13px] leading-[1.6] tracking-[0.01em] text-navy sm:text-[14px]">
          {answer.highlight}
        </p>
      )}
    </div>
  );
}

export default function FAQSection() {
  const [activeQuestion, setActiveQuestion] = useState(null);

  return (
    <section data-reveal className="bg-[#FFF9E9] px-4 py-12 sm:px-6 sm:py-14 xl:py-16">
      <div className="mx-auto max-w-[900px]">
        <header className="max-w-[800px]">
          <p className="text-[13px] font-semibold uppercase leading-5 tracking-[0.12em] text-[#A87919]">Frequently Asked Questions</p>
          <h2 className="brand-serif mt-3 text-[30px] font-bold leading-[1.2] !tracking-normal text-navy sm:text-[38px] md:text-[44px]">
            Questions we hear. Answered plainly.
          </h2>
        </header>
        <div className="mt-8 space-y-2 sm:mt-9">
          {faqs.map((faq, idx) => {
            const questionKey = `faq-${idx + 1}`;
            const isOpen = activeQuestion === questionKey;
            const questionId = `faq-question-${questionKey}`;
            const answerId = `faq-answer-${questionKey}`;
            return (
              <article key={questionKey} className="overflow-hidden rounded-[14px] border border-[#DCE5F1] bg-white">
                <button
                  id={questionId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  onClick={() => setActiveQuestion(isOpen ? null : questionKey)}
                  className="grid min-h-[58px] w-full grid-cols-[42px_minmax(0,1fr)_24px] items-center gap-2 px-4 py-3 text-left sm:min-h-[62px] sm:grid-cols-[48px_minmax(0,1fr)_24px] sm:px-5"
                >
                  <span className="text-[12px] font-semibold tracking-[0.04em] text-[#A87919]">{String(idx + 1).padStart(2, '0')} ·</span>
                  <span className="min-w-0 text-[13px] font-semibold leading-[1.5] text-navy sm:text-[13px]">{faq.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    size={17}
                    strokeWidth={1.8}
                    className={`justify-self-end text-navy transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                  className="grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="px-4 pb-4 pl-[58px] sm:px-5 sm:pb-5 sm:pl-[73px]">
                      <FaqAnswer answer={faq.answer} />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
