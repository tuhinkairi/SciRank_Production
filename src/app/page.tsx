import HeroBanner from '@/components/Hero/HeroBanner'
import FeatureBanner from '@/components/Home/FeatureBanner'
import WhySciRank from '@/components/Home/WhySciRank'
import EvaluationFrameworks from '@/components/Home/EvaluationFrameworks'
import WhoShouldUse from '@/components/Home/WhoShouldUse'
import KeyBenefits from '@/components/Home/KeyBenefits'
import OpenScience from '@/components/Home/OpenScience'
import CallToAction from '@/components/Home/CallToAction'
import React from 'react'

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <FeatureBanner />
      <WhySciRank />
      <EvaluationFrameworks />
      <WhoShouldUse />
      <KeyBenefits />
      <OpenScience />
      <CallToAction />
    </main>
  )
}

