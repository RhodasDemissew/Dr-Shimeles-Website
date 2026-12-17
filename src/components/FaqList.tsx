import { useLanguage } from '../i18n/LanguageContext'

type FaqListProps = {
  limit?: number
}

export default function FaqList({ limit }: FaqListProps) {
  const { faqs } = useLanguage().t.content
  const items = limit ? faqs.slice(0, limit) : faqs

  return (
    <div className="faq-list">
      {items.map((item) => (
        <details key={item.question} className="faq-item">
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  )
}
