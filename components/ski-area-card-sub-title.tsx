import classnames from 'classnames'

interface SkiAreaCardSubTitleProps {
  title: string
}

export default function SkiAreaCardSubTitle({ title }: SkiAreaCardSubTitleProps) {
  const subHeaderClassnames = classnames({ 'text-2xl mb-3 text-orange-100': true })

  return (
    <h3 className={subHeaderClassnames}>{title}</h3>
  )
}
