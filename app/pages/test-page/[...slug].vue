<template>
  <div>
    <UPageHero v-bind="page?.page_hero_properties" />
  </div>
</template>

<script lang="ts" setup>
const { data: page } = await useAsyncData("test-page", () =>
  queryCollection("test_collection").first(),
);
</script>

<style></style>
