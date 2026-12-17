import RiseText from './RiseText'

type PageHeaderProps = {
  eyebrow: string
  title: string
  intro?: string
}

export default function PageHeader({ eyebrow, title, intro }: PageHeaderProps) {
  return (
    <header className="page-header">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>
          <RiseText text={title} />
        </h1>
        {intro ? <p className="lede">{intro}</p> : null}
      </div>
    </header>
  )
}
