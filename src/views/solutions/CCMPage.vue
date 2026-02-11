<!--
  Chronic Care Management (CCM) Solution Page
-->

<template>
  <AppLayout>
    <SolutionTemplate
      title="Chronic Care Management (CCM)"
      description="Comprehensive care coordination for patients with multiple chronic conditions. Reduce complications, improve quality of life, and generate sustainable revenue."
      :icon="icon"
      iconBg="bg-red-100"
      iconColor="text-red-600"
      :features="features"
      :steps="steps"
      :benefits="benefits"
    />
  </AppLayout>
</template>


<script setup>
import AppLayout from '@/layouts/AppLayout.vue'
import SolutionTemplate from '@/components/solutions/SolutionTemplate.vue'


const icon = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>'


const features = [
  {
    title: 'Comprehensive Care Plans',
    description: 'Personalized care plans addressing all chronic conditions and comorbidities.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>'
  },
  {
    title: 'Care Coordination',
    description: 'Dedicated care coordinators work with patients, families, and specialists.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>'
  },
  {
    title: 'Medication Management',
    description: 'Medication reconciliation, adherence monitoring, and refill coordination.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>'
  },
  {
    title: 'Regular Check-Ins',
    description: 'Scheduled phone/video check-ins to monitor symptoms and address concerns.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>'
  },
  {
    title: 'Medicare Reimbursement',
    description: '$100+ per patient/month with CPT codes 99490, 99491, 99439, 99487.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
  },
  {
    title: '24/7 Access',
    description: 'Patients can message care team anytime for questions or concerns.',
    icon: '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
  }
]


const steps = [
  {
    title: 'Patient Assessment',
    description: 'Identify patients with 2+ chronic conditions who qualify for CCM.'
  },
  {
    title: 'Enrollment & Consent',
    description: 'Obtain patient consent and enroll them in the program.'
  },
  {
    title: 'Create Care Plan',
    description: 'Develop comprehensive care plan addressing all conditions and goals.'
  },
  {
    title: 'Monthly Check-Ins',
    description: 'Care coordinators conduct regular check-ins (minimum 20 minutes/month).'
  },
  {
    title: 'Coordinate Care',
    description: 'Manage medications, appointments, specialists, and transitions of care.'
  }
]


const benefits = [
  {
    title: 'Generate Revenue',
    description: '$100-$150+ per patient/month through Medicare CCM billing codes.'
  },
  {
    title: 'Better Outcomes',
    description: 'Coordinated care leads to improved disease control and fewer complications.'
  },
  {
    title: 'Reduce ED Visits',
    description: 'Proactive management reduces emergency department visits and hospitalizations.'
  },
  {
    title: 'Patient Engagement',
    description: 'Regular touchpoints keep patients engaged and adherent to treatment plans.'
  },
  {
    title: 'Quality Metrics',
    description: 'Improve HEDIS, STARS, and other value-based care quality measures.'
  },
  {
    title: 'Practice Efficiency',
    description: 'Our care coordinators handle the work, freeing up your clinical staff.'
  }
]
</script>
