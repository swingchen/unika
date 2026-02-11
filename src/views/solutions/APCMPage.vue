<!--
  Advanced Primary Care Management (APCM) Solution Page
-->

<template>
  <AppLayout>
    <SolutionTemplate
      title="Advanced Primary Care Management (APCM)"
      description="Comprehensive primary care management for complex patient populations. Enhance care team coordination, address social determinants of health, and deliver holistic care."
      :icon="icon"
      iconBg="bg-orange-100"
      iconColor="text-orange-600"
      :features="features"
      :steps="steps"
      :benefits="benefits"
    />
  </AppLayout>
</template>


<script setup>
import AppLayout from '@/layouts/AppLayout.vue'
import SolutionTemplate from '@/components/solutions/SolutionTemplate.vue'


const icon = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>'


const features = [
  {
    title: 'Complex Care Coordination',
    description: 'Dedicated care teams for patients with multiple complex conditions.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>'
  },
  {
    title: 'Social Determinants Support',
    description: 'Address social barriers to health including housing, food insecurity, and transportation.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>'
  },
  {
    title: 'Behavioral Health Integration',
    description: 'Integrated mental health and substance abuse support.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>'
  },
  {
    title: 'Specialist Coordination',
    description: 'Coordinate care across multiple specialists and facilities.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>'
  },
  {
    title: 'Transition Care Management',
    description: 'Support patients during transitions between care settings.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>'
  },
  {
    title: 'Community Resource Linkage',
    description: 'Connect patients to community resources and support programs.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>'
  }
]


const steps = [
  {
    title: 'Comprehensive Assessment',
    description: 'Holistic assessment of medical, behavioral, and social needs.'
  },
  {
    title: 'Care Team Formation',
    description: 'Assemble dedicated care team including physician, nurse, social worker, and specialists.'
  },
  {
    title: 'Care Plan Development',
    description: 'Create comprehensive care plan addressing all aspects of patient health.'
  },
  {
    title: 'Ongoing Coordination',
    description: 'Regular care team meetings and continuous communication with patient and family.'
  },
  {
    title: 'Outcome Measurement',
    description: 'Track clinical outcomes, quality of life, and utilization metrics.'
  }
]


const benefits = [
  {
    title: 'Holistic Care',
    description: 'Address medical, behavioral, and social needs in an integrated approach.'
  },
  {
    title: 'Reduce Utilization',
    description: 'Proactive management reduces ER visits and hospital admissions.'
  },
  {
    title: 'Improve Quality of Life',
    description: 'Comprehensive support improves patient function and well-being.'
  },
  {
    title: 'Enhanced Reimbursement',
    description: 'Medicare reimbursement for complex care management services.'
  },
  {
    title: 'Better Care Transitions',
    description: 'Smooth transitions between hospital, home, and other care settings.'
  },
  {
    title: 'Equity & Access',
    description: 'Address health disparities and improve access to comprehensive care.'
  }
]
</script>
