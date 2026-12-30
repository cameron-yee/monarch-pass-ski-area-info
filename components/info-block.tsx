import classnames from 'classnames'
import { FilterValueFn, InfoRecord } from '@/types/ski-area'
import ValuePair from './value-pair'

interface InfoBlockProps {
  infoBlock?: InfoRecord
  filterValues?: FilterValueFn[]
}

export default function InfoBlock({ infoBlock = {}, filterValues }: InfoBlockProps) {
  const infoBlockClassnames = classnames({ 'py-3 tracking-wider': true })

  return (
    <div className={infoBlockClassnames}>
      {Object.keys(infoBlock || {}).map((label) => {
        return (
          <ValuePair
            label={label}
            value={infoBlock[label]}
            key={label}
            filterValues={filterValues}
          />
        )
      })}
    </div>
  )
}
