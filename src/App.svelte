<script lang="ts">
  import Hero from "./lib/Hero.svelte";
  import Layout from "./lib/layouts/Layout.svelte";
  import Clocks from "./lib/Clocks.svelte";
  import Calendar from "./lib/Calendar.svelte";
</script>


<Layout>
  {#snippet headache({
    data,
    birthDate,
    name,
    percentage,
    lifeExpectancy,
    handleToggleModal,
    resetData,
  })}
    <Hero {resetData} {name} {percentage} {data} {handleToggleModal} />
    <Clocks {data} />
    <Calendar {data} {lifeExpectancy} />
  {/snippet}
</Layout>
