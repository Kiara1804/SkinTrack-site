<template>
  <q-page>
    <HeroSection />
    <ClinicalNeedSection />
    <TechSection />
    <WorkflowSection />
    <AudienceSection />
    <CsrSection />
    <TeamSection />
    <ContactSection />
  </q-page>
</template>

<script setup lang="ts">
import HeroSection from 'components/HeroSection.vue';
import ClinicalNeedSection from 'components/ClinicalNeedSection.vue';
import TechSection from 'components/TechSection.vue';
import WorkflowSection from 'components/WorkflowSection.vue';
import AudienceSection from 'components/AudienceSection.vue';
import CsrSection from 'components/CsrSection.vue';
import TeamSection from 'components/TeamSection.vue';
import ContactSection from 'components/ContactSection.vue';

defineOptions({ name: 'IndexPage' });
</script>
