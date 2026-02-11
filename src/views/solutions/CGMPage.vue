<!--
  Continuous Glucose Monitoring (CGM) Solution Page
-->

<template>
  <AppLayout>
    <SolutionTemplate
      title="Continuous Glucose Monitoring (CGM)"
      description="Real-time glucose tracking for diabetes management. Prevent hypo/hyperglycemia with 24/7 monitoring and intelligent alerts."
      :icon="icon"
      iconBg="bg-purple-100"
      iconColor="text-purple-600"
      :features="features"
      :steps="steps"
      :benefits="benefits"
    />
  </AppLayout>
</template>


<script setup>
import AppLayout from '@/layouts/AppLayout.vue'
import SolutionTemplate from '@/components/solutions/SolutionTemplate.vue'


const icon = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/></svg>'


const features = [
  {
    title: '24/7 Glucose Monitoring',
    description: 'Continuous glucose readings every few minutes, day and night.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
  },
  {
    title: 'Hypo/Hyper Alerts',
    description: 'Immediate alerts when glucose levels go too high or too low.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>'
  },
  {
    title: 'Trend Analysis',
    description: 'Visualize glucose trends and patterns to optimize treatment plans.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"/></svg>'
  },
  {
    title: 'Insulin Pump Integration',
    description: 'Integrates with compatible insulin pumps for closed-loop systems.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'
  },
  {
    title: 'A1C Estimation',
    description: 'Real-time estimated A1C based on continuous glucose data.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>'
  },
  {
    title: 'Care Team Dashboard',
    description: 'Providers can view patient glucose data and intervene remotely.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>'
  }
]


const steps = [
  {
    title: 'Prescribe CGM Device',
    description: 'Provider prescribes CGM device for qualifying diabetes patients.'
  },
  {
    title: 'Device Delivery & Training',
    description: 'Patient receives device and training on sensor insertion and use.'
  },
  {
    title: 'Continuous Monitoring',
    description: 'Sensor continuously measures interstitial glucose and syncs to app.'
  },
  {
    title: 'Real-Time Alerts',
    description: 'Patient and care team receive alerts for out-of-range readings.'
  },
  {
    title: 'Treatment Optimization',
    description: 'Provider reviews data and adjusts medications/insulin as needed.'
  }
]


const benefits = [
  {
    title: 'Reduce A1C',
    description: 'CGM users see average A1C reductions of 0.5-1.0% within 6 months.'
  },
  {
    title: 'Prevent Hypoglycemia',
    description: 'Early warnings help patients avoid dangerous low blood sugar episodes.'
  },
  {
    title: 'Better Compliance',
    description: 'Continuous feedback improves patient adherence to diabetes management.'
  },
  {
    title: 'Less Finger Sticks',
    description: 'Reduce or eliminate painful finger stick testing.'
  },
  {
    title: 'Data-Driven Decisions',
    description: 'Rich glucose data enables more precise treatment adjustments.'
  },
  {
    title: 'Peace of Mind',
    description: 'Patients and families feel safer with 24/7 monitoring and alerts.'
  }
]
</script>
