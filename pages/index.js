import dynamic from 'next/dynamic'
const AdvikAnubhav = dynamic(() => import('../components/AdvikAnubhav'), { ssr: false })
export default function Home() {
  return <AdvikAnubhav />
}