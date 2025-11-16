<script lang="ts">
    import type { TimeLeft, TimePercentage } from "../utils";
    import { getTimePercentage } from "../utils";

    interface Props {
        data: TimeLeft;
    }

    let { data }: Props = $props();
    let snapshot = $derived<TimePercentage>(getTimePercentage());
</script>

<section id="clocks">
    <p><i>Time remaining in different units.</i></p>
    <div class="clocks-grid">
        {#each Object.keys(data) as clock, clockIndex}
            <div class="card clock-card">
                <div class="circle" style:rotate="{snapshot[clock as keyof TimePercentage]}deg">
                    <div class="ticker {clock}"></div>
                </div>
                <div>
                    <h5>{data[clock as keyof TimeLeft]}</h5>
                    <p>{clock}</p>
                </div>
            </div>
        {/each}
    </div>
</section>
