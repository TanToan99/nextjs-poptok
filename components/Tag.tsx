import Link from 'next/link'
import { slug } from 'github-slugger'
interface Props {
  text: string
}

const Tag = ({ text }: Props) => {
  return (
    <Link
      href={`/tags/${slug(text)}`}
      className="mr-2 mt-1 rounded-full border border-blue-700 px-4 py-1 text-xs font-medium uppercase text-poptok-700 hover:bg-poptok-600 hover:text-white dark:hover:text-black"
    >
      #{text.split(' ').join('-')}
    </Link>
  )
}

export default Tag
