<!--
  Value-Based Care (VBC) Solution Page
-->

<template>
  <AppLayout>
    <SolutionTemplate
      title="Value-Based Care (VBC)"
      description="Data-driven solutions to support value-based care models. Improve quality metrics, reduce costs, and achieve better patient outcomes."
      :icon="icon"
      iconBg="bg-green-100"
      iconColor="text-green-600"
      :features="features"
      :steps="steps"
      :benefits="benefits"
    />
  </AppLayout>
</template>


<script setup>
import AppLayout from '@/layouts/AppLayout.vue'
import SolutionTemplate from '@/components/solutions/SolutionTemplate.vue'


const icon = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>'


const features = [
  {
    title: 'Quality Measure Tracking',
    description: 'Track HEDIS, STARS, MIPS, and other value-based quality metrics in real-time.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>'
  },
  {
    title: 'Risk Stratification',
    description: 'Identify high-risk patients who need proactive intervention.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>'
  },
  {
    title: 'Population Health Analytics',
    description: 'Comprehensive analytics dashboard for population health management.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>'
  },
  {
    title: 'Gap Closure Workflows',
    description: 'Automated workflows to close care gaps and improve quality scores.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/></svg>'
  },
  {
    title: 'ACO/MSSP Support',
    description: 'Tools and reporting to support ACO and MSSP participation.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>'
  },
  {
    title: 'Cost Reduction Insights',
    description: 'Identify opportunities to reduce costs while maintaining or improving quality.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
  }
]


const steps = [
  {
    title: 'Baseline Assessment',
    description: 'Evaluate current quality metrics, gaps, and cost drivers.'
  },
  {
    title: 'Risk Stratify Population',
    description: 'Segment patient population by risk level and identify high-priority patients.'
  },
  {
    title: 'Implement Interventions',
    description: 'Deploy RPM, CCM, and other programs to high-risk patients.'
  },
  {
    title: 'Track Metrics',
    description: 'Monitor quality metrics, utilization, and costs in real-time.'
  },
  {
    title: 'Optimize & Report',
    description: 'Continuously optimize interventions and report outcomes to payers.'
  }
]


const benefits = [
  {
    title: 'Improve Quality Scores',
    description: 'Achieve higher HEDIS, STARS, and MIPS scores through proactive care.'
  },
  {
    title: 'Reduce Total Cost of Care',
    description: 'Lower hospitalizations, ED visits, and overall healthcare spending.'
  },
  {
    title: 'Earn Shared Savings',
    description: 'Qualify for ACO shared savings and value-based bonuses.'
  },
  {
    title: 'Better Patient Outcomes',
    description: 'Value-based models align incentives with patient health and outcomes.'
  },
  {
    title: 'Competitive Advantage',
    description: 'Stand out to payers and attract value-based contracts.'
  },
  {
    title: 'Data-Driven Decisions',
    description: 'Make strategic decisions based on comprehensive population health data.'
  }
]
</script>
