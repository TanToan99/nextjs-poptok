import { ReactNode } from 'react'
import { cn } from '../../lib/utils'

const BentoGrid = ({ children, className }: { children: ReactNode; className?: string }) => {
  return <div className={cn('grid w-full grid-cols-3 gap-6', className)}>{children}</div>
}

const BentoCard = ({
  name,
  className,
  Icon,
  description,
}: {
  name: string
  className?: string
  Icon: any
  description: string
}) => (
  <div
    key={name}
    className={cn(
      'group relative flex flex-col items-center rounded-xl p-6 text-center ',
      'transition-shadow duration-300 hover:shadow-lg',
      className
    )}
  >
    <Icon className="mb-4 h-10 w-10 text-blue-500" />
    <h3 className="text-lg font-semibold text-blue-600">{name}</h3>
    <p className="mt-2 text-sm text-neutral-500 dark:text-white ">{description}</p>
  </div>
)

export { BentoCard, BentoGrid }
